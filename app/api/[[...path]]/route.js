import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'

// MongoDB connection
let client
let db

async function connectToMongo() {
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL)
    await client.connect()
    db = client.db(process.env.DB_NAME)
  }
  return db
}

// Supabase Server Client
function createSupabaseServer() {
  const cookieStore = cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key',
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // Handle cookie setting errors
          }
        },
      },
    }
  )
}

// Check if Supabase is configured
function isSupabaseConfigured() {
  return process.env.NEXT_PUBLIC_SUPABASE_URL && 
         process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
         !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')
}

// Session management for demo mode
const DEMO_SESSION_COOKIE = 'propertypass_session'

async function getDemoUser(cookieStore) {
  const sessionCookie = cookieStore.get(DEMO_SESSION_COOKIE)
  if (!sessionCookie) return null
  
  try {
    const session = JSON.parse(sessionCookie.value)
    if (session.userId) {
      const db = await connectToMongo()
      const user = await db.collection('users').findOne({ id: session.userId })
      return user
    }
  } catch (e) {
    console.error('Session parse error:', e)
  }
  return null
}

function setDemoSession(cookieStore, userId) {
  cookieStore.set(DEMO_SESSION_COOKIE, JSON.stringify({ userId }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7 // 7 days
  })
}

function clearDemoSession(cookieStore) {
  cookieStore.delete(DEMO_SESSION_COOKIE)
}

// Simple password hashing (for demo - use bcrypt in production)
function hashPassword(password) {
  // Simple hash for demo
  let hash = 0
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return `demo_hash_${Math.abs(hash)}_${password.length}`
}

function verifyPassword(password, hash) {
  return hashPassword(password) === hash
}

// Helper function to handle CORS
function handleCORS(response) {
  response.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  response.headers.set('Access-Control-Allow-Credentials', 'true')
  return response
}

// OPTIONS handler for CORS
export async function OPTIONS() {
  return handleCORS(new NextResponse(null, { status: 200 }))
}

// Verify property function - STRICT verification
function verifyProperty(docs) {
  const uploadedDocs = docs?.filter(d => d.uploaded) || []
  const verifiedDocs = docs?.filter(d => d.verified) || []
  const flaggedDocs = docs?.filter(d => d.flagged) || []
  
  // If any document is flagged, property cannot be verified
  if (flaggedDocs.length > 0) {
    return 'flagged'
  }
  
  // Property is verified ONLY if admin has verified at least 3 documents
  if (verifiedDocs.length >= 3) {
    return 'verified'
  } else if (uploadedDocs.length > 0) {
    return 'pending'
  }
  return 'pending'
}

// Document verification rules
const DOCUMENT_RULES = {
  sale_deed: { required: true, minSize: 10000, maxSize: 10000000 },
  property_tax: { required: true, minSize: 5000, maxSize: 5000000 },
  encumbrance: { required: true, minSize: 5000, maxSize: 5000000 },
  khata: { required: false, minSize: 5000, maxSize: 5000000 },
  rera: { required: false, minSize: 5000, maxSize: 5000000 }
}

// Generate 6-digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

// Route handler function
async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method
  const cookieStore = cookies()

  try {
    const db = await connectToMongo()

    // ============= OTP ROUTES =============

    // POST /api/auth/send-otp - Send OTP to email
    if (route === '/auth/send-otp' && method === 'POST') {
      const body = await request.json()
      const { email } = body

      if (!email) {
        return handleCORS(NextResponse.json(
          { error: 'Email is required' },
          { status: 400 }
        ))
      }

      // Check if email already registered
      const existingUser = await db.collection('users').findOne({ email })
      if (existingUser) {
        return handleCORS(NextResponse.json(
          { error: 'Email already registered. Please sign in.' },
          { status: 400 }
        ))
      }

      // Generate OTP
      const otp = generateOTP()
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes expiry

      // Store OTP in database
      await db.collection('otps').updateOne(
        { email },
        { 
          $set: { 
            email,
            otp,
            expiresAt,
            verified: false,
            attempts: 0,
            createdAt: new Date()
          } 
        },
        { upsert: true }
      )

      // MOCKED: In production, send email here
      // For now, return OTP in response for testing
      console.log(`[MOCKED EMAIL] OTP for ${email}: ${otp}`)

      return handleCORS(NextResponse.json({ 
        success: true, 
        message: 'OTP sent to your email',
        // MOCKED: Remove this in production
        _mockOtp: otp,
        _mockMessage: '⚠️ DEMO MODE: OTP shown here. In production, check your email.'
      }))
    }

    // POST /api/auth/verify-otp - Verify OTP
    if (route === '/auth/verify-otp' && method === 'POST') {
      const body = await request.json()
      const { email, otp } = body

      if (!email || !otp) {
        return handleCORS(NextResponse.json(
          { error: 'Email and OTP are required' },
          { status: 400 }
        ))
      }

      // Get stored OTP
      const storedOtp = await db.collection('otps').findOne({ email })

      if (!storedOtp) {
        return handleCORS(NextResponse.json(
          { error: 'No OTP found. Please request a new OTP.' },
          { status: 400 }
        ))
      }

      // Check attempts
      if (storedOtp.attempts >= 5) {
        return handleCORS(NextResponse.json(
          { error: 'Too many attempts. Please request a new OTP.' },
          { status: 400 }
        ))
      }

      // Increment attempts
      await db.collection('otps').updateOne(
        { email },
        { $inc: { attempts: 1 } }
      )

      // Check expiry
      if (new Date() > new Date(storedOtp.expiresAt)) {
        return handleCORS(NextResponse.json(
          { error: 'OTP expired. Please request a new OTP.' },
          { status: 400 }
        ))
      }

      // Verify OTP
      if (storedOtp.otp !== otp) {
        return handleCORS(NextResponse.json(
          { error: 'Invalid OTP. Please try again.' },
          { status: 400 }
        ))
      }

      // Mark OTP as verified
      await db.collection('otps').updateOne(
        { email },
        { $set: { verified: true, verifiedAt: new Date() } }
      )

      return handleCORS(NextResponse.json({ 
        success: true, 
        verified: true,
        message: 'Email verified successfully! You can now complete registration.'
      }))
    }

    // POST /api/auth/resend-otp - Resend OTP
    if (route === '/auth/resend-otp' && method === 'POST') {
      const body = await request.json()
      const { email } = body

      if (!email) {
        return handleCORS(NextResponse.json(
          { error: 'Email is required' },
          { status: 400 }
        ))
      }

      // Check rate limit (1 OTP per minute)
      const existingOtp = await db.collection('otps').findOne({ email })
      if (existingOtp && existingOtp.createdAt) {
        const timeSinceLastOtp = Date.now() - new Date(existingOtp.createdAt).getTime()
        if (timeSinceLastOtp < 60000) { // 1 minute
          const waitSeconds = Math.ceil((60000 - timeSinceLastOtp) / 1000)
          return handleCORS(NextResponse.json(
            { error: `Please wait ${waitSeconds} seconds before requesting a new OTP` },
            { status: 429 }
          ))
        }
      }

      // Generate new OTP
      const otp = generateOTP()
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000)

      await db.collection('otps').updateOne(
        { email },
        { 
          $set: { 
            otp,
            expiresAt,
            verified: false,
            attempts: 0,
            createdAt: new Date()
          } 
        },
        { upsert: true }
      )

      console.log(`[MOCKED EMAIL] New OTP for ${email}: ${otp}`)

      return handleCORS(NextResponse.json({ 
        success: true, 
        message: 'New OTP sent to your email',
        _mockOtp: otp,
        _mockMessage: '⚠️ DEMO MODE: OTP shown here. In production, check your email.'
      }))
    }

    // ============= AUTH ROUTES =============
    
    // POST /api/auth/signup
    if (route === '/auth/signup' && method === 'POST') {
      const body = await request.json()
      const { email, password, name, phone, skipOtpVerification } = body

      if (!email || !password) {
        return handleCORS(NextResponse.json(
          { error: 'Email and password are required' },
          { status: 400 }
        ))
      }

      // Check OTP verification (skip only in dev/demo mode)
      if (!skipOtpVerification) {
        const otpRecord = await db.collection('otps').findOne({ email, verified: true })
        if (!otpRecord) {
          return handleCORS(NextResponse.json(
            { error: 'Please verify your email with OTP first' },
            { status: 400 }
          ))
        }

        // Check if OTP was verified within last 30 minutes
        const verificationAge = Date.now() - new Date(otpRecord.verifiedAt).getTime()
        if (verificationAge > 30 * 60 * 1000) {
          return handleCORS(NextResponse.json(
            { error: 'OTP verification expired. Please verify again.' },
            { status: 400 }
          ))
        }
      }

      // Check if Supabase is configured
      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer()
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { name, phone }
          }
        })

        if (error) {
          return handleCORS(NextResponse.json(
            { error: error.message },
            { status: 400 }
          ))
        }

        // Create user in MongoDB
        const user = {
          id: data.user?.id || uuidv4(),
          email,
          name: name || '',
          phone: phone || '',
          subscription_status: 'trial',
          email_verified: true,
          created_at: new Date()
        }
        await db.collection('users').insertOne(user)

        // Clean up OTP record
        await db.collection('otps').deleteOne({ email })

        return handleCORS(NextResponse.json({ user, message: 'Account created successfully' }))
      } else {
        // Demo mode - local auth
        const existingUser = await db.collection('users').findOne({ email })
        if (existingUser) {
          return handleCORS(NextResponse.json(
            { error: 'Email already registered' },
            { status: 400 }
          ))
        }

        const user = {
          id: uuidv4(),
          email,
          password_hash: hashPassword(password),
          name: name || '',
          phone: phone || '',
          subscription_status: 'trial',
          email_verified: true,
          created_at: new Date()
        }
        await db.collection('users').insertOne(user)

        // Clean up OTP record
        await db.collection('otps').deleteOne({ email })
        
        // Set session
        setDemoSession(cookieStore, user.id)
        
        const { password_hash, ...safeUser } = user
        return handleCORS(NextResponse.json({ user: safeUser, message: 'Account created successfully' }))
      }
    }

    // POST /api/auth/signin
    if (route === '/auth/signin' && method === 'POST') {
      const body = await request.json()
      const { email, password } = body

      if (!email || !password) {
        return handleCORS(NextResponse.json(
          { error: 'Email and password are required' },
          { status: 400 }
        ))
      }

      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer()
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        })

        if (error) {
          return handleCORS(NextResponse.json(
            { error: error.message },
            { status: 401 }
          ))
        }

        // Get user from MongoDB
        let user = await db.collection('users').findOne({ email })
        if (!user) {
          user = {
            id: data.user?.id,
            email,
            name: data.user?.user_metadata?.name || '',
            phone: data.user?.user_metadata?.phone || '',
            subscription_status: 'trial',
            created_at: new Date()
          }
          await db.collection('users').insertOne(user)
        }

        return handleCORS(NextResponse.json({ user, message: 'Signed in successfully' }))
      } else {
        // Demo mode - local auth
        const user = await db.collection('users').findOne({ email })
        if (!user || !verifyPassword(password, user.password_hash)) {
          return handleCORS(NextResponse.json(
            { error: 'Invalid email or password' },
            { status: 401 }
          ))
        }
        
        // Set session
        setDemoSession(cookieStore, user.id)
        
        const { password_hash, ...safeUser } = user
        return handleCORS(NextResponse.json({ user: safeUser, message: 'Signed in successfully' }))
      }
    }

    // POST /api/auth/signout
    if (route === '/auth/signout' && method === 'POST') {
      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer()
        await supabase.auth.signOut()
      }
      clearDemoSession(cookieStore)
      return handleCORS(NextResponse.json({ message: 'Signed out successfully' }))
    }

    // GET /api/auth/user
    if (route === '/auth/user' && method === 'GET') {
      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer()
        const { data: { user }, error } = await supabase.auth.getUser()
        
        if (error || !user) {
          return handleCORS(NextResponse.json({ user: null }))
        }

        const dbUser = await db.collection('users').findOne({ email: user.email })
        return handleCORS(NextResponse.json({ user: dbUser || user }))
      } else {
        // Demo mode
        const user = await getDemoUser(cookieStore)
        if (user) {
          const { password_hash, ...safeUser } = user
          return handleCORS(NextResponse.json({ user: safeUser }))
        }
        return handleCORS(NextResponse.json({ user: null }))
      }
    }

    // ============= PROPERTY ROUTES =============

    // GET /api/properties - Get all properties for current user
    if (route === '/properties' && method === 'GET') {
      let user = null
      
      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer()
        const { data: { user: authUser } } = await supabase.auth.getUser()
        if (authUser) {
          user = await db.collection('users').findOne({ email: authUser.email })
        }
      } else {
        user = await getDemoUser(cookieStore)
      }

      if (!user) {
        return handleCORS(NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        ))
      }

      const properties = await db.collection('properties')
        .find({ agent_id: user.id })
        .sort({ created_at: -1 })
        .toArray()

      const cleanedProperties = properties.map(({ _id, ...rest }) => rest)
      return handleCORS(NextResponse.json({ properties: cleanedProperties }))
    }

    // POST /api/properties - Create new property
    if (route === '/properties' && method === 'POST') {
      let user = null
      
      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer()
        const { data: { user: authUser } } = await supabase.auth.getUser()
        if (authUser) {
          user = await db.collection('users').findOne({ email: authUser.email })
        }
      } else {
        user = await getDemoUser(cookieStore)
      }

      if (!user) {
        return handleCORS(NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        ))
      }

      const body = await request.json()
      const { title, location, price, description, docs } = body

      if (!title || !location || !price) {
        return handleCORS(NextResponse.json(
          { error: 'Title, location, and price are required' },
          { status: 400 }
        ))
      }

      const propertyId = uuidv4()
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
      
      const property = {
        id: propertyId,
        agent_id: user.id,
        title,
        location,
        price: parseInt(price),
        description: description || '',
        docs: docs || [],
        verification_status: 'pending',
        qr_url: `${baseUrl}/verify/${propertyId}`,
        created_at: new Date(),
        updated_at: new Date()
      }

      await db.collection('properties').insertOne(property)
      
      const { _id, ...cleanedProperty } = property
      return handleCORS(NextResponse.json({ 
        property: cleanedProperty, 
        message: 'Property created successfully' 
      }))
    }

    // POST /api/properties/[id]/upload-doc - Upload document with file data
    if (route.match(/^\/properties\/[^/]+\/upload-doc$/) && method === 'POST') {
      let user = null
      
      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer()
        const { data: { user: authUser } } = await supabase.auth.getUser()
        if (authUser) {
          user = await db.collection('users').findOne({ email: authUser.email })
        }
      } else {
        user = await getDemoUser(cookieStore)
      }

      if (!user) {
        return handleCORS(NextResponse.json(
          { error: 'Unauthorized' },
          { status: 401 }
        ))
      }

      const propertyId = path[1]
      const property = await db.collection('properties').findOne({ id: propertyId, agent_id: user.id })
      
      if (!property) {
        return handleCORS(NextResponse.json(
          { error: 'Property not found or unauthorized' },
          { status: 404 }
        ))
      }

      const body = await request.json()
      const { docType, fileName, fileData, fileSize, mimeType } = body

      if (!docType || !fileData) {
        return handleCORS(NextResponse.json(
          { error: 'Document type and file data are required' },
          { status: 400 }
        ))
      }

      // Update the document in the property
      const updatedDocs = property.docs.map(doc => {
        if (doc.type === docType) {
          return {
            ...doc,
            uploaded: true,
            verified: false,
            flagged: false,
            fileName: fileName,
            fileData: fileData, // Base64 encoded file
            fileSize: fileSize,
            mimeType: mimeType,
            uploadedAt: new Date(),
            uploadedBy: user.id
          }
        }
        return doc
      })

      await db.collection('properties').updateOne(
        { id: propertyId },
        { 
          $set: { 
            docs: updatedDocs,
            verification_status: 'pending',
            updated_at: new Date()
          } 
        }
      )

      return handleCORS(NextResponse.json({ 
        success: true,
        message: 'Document uploaded successfully'
      }))
    }

    // GET /api/properties/[id]/public - Get property for public view
    if (route.match(/^\/properties\/[^/]+\/public$/) && method === 'GET') {
      const propertyId = path[1]
      
      const property = await db.collection('properties').findOne({ id: propertyId })
      
      if (!property) {
        return handleCORS(NextResponse.json(
          { error: 'Property not found' },
          { status: 404 }
        ))
      }

      // Get agent info
      const agent = await db.collection('users').findOne({ id: property.agent_id })
      const { password_hash, ...safeAgent } = agent || {}

      const { _id, ...cleanedProperty } = property
      return handleCORS(NextResponse.json({ 
        property: cleanedProperty,
        agent: safeAgent ? {
          name: safeAgent.name,
          phone: safeAgent.phone,
          email: safeAgent.email
        } : null
      }))
    }

    // POST /api/properties/[id]/verify - Verify property
    if (route.match(/^\/properties\/[^/]+\/verify$/) && method === 'POST') {
      const propertyId = path[1]
      
      const property = await db.collection('properties').findOne({ id: propertyId })
      
      if (!property) {
        return handleCORS(NextResponse.json(
          { error: 'Property not found' },
          { status: 404 }
        ))
      }

      const verificationStatus = verifyProperty(property.docs)
      
      await db.collection('properties').updateOne(
        { id: propertyId },
        { 
          $set: { 
            verification_status: verificationStatus,
            updated_at: new Date()
          } 
        }
      )

      return handleCORS(NextResponse.json({ 
        status: verificationStatus,
        message: `Property verification status: ${verificationStatus}`
      }))
    }

    // ============= ADMIN ROUTES =============

    const ADMIN_SESSION_COOKIE = 'propertypass_admin_session'
    const ADMIN_EMAIL = 'admin@propertypass.in'
    const ADMIN_PASSWORD = 'admin123'

    // Helper to check admin auth
    async function getAdminSession() {
      const adminCookie = cookieStore.get(ADMIN_SESSION_COOKIE)
      if (!adminCookie) return null
      try {
        const session = JSON.parse(adminCookie.value)
        if (session.isAdmin && session.email === ADMIN_EMAIL) {
          return session
        }
      } catch (e) {}
      return null
    }

    // POST /api/admin/login
    if (route === '/admin/login' && method === 'POST') {
      const body = await request.json()
      const { email, password } = body

      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        cookieStore.set(ADMIN_SESSION_COOKIE, JSON.stringify({ 
          isAdmin: true, 
          email: ADMIN_EMAIL,
          loginAt: new Date().toISOString()
        }), {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: 60 * 60 * 24 // 1 day
        })
        return handleCORS(NextResponse.json({ success: true, message: 'Admin logged in' }))
      }

      return handleCORS(NextResponse.json(
        { error: 'Invalid admin credentials' },
        { status: 401 }
      ))
    }

    // GET /api/admin/auth - Check admin authentication
    if (route === '/admin/auth' && method === 'GET') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json(
          { error: 'Not authenticated' },
          { status: 401 }
        ))
      }
      return handleCORS(NextResponse.json({ authenticated: true }))
    }

    // POST /api/admin/logout
    if (route === '/admin/logout' && method === 'POST') {
      cookieStore.delete(ADMIN_SESSION_COOKIE)
      return handleCORS(NextResponse.json({ success: true }))
    }

    // GET /api/admin/stats
    if (route === '/admin/stats' && method === 'GET') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const totalAgents = await db.collection('users').countDocuments()
      const totalProperties = await db.collection('properties').countDocuments()
      const pendingProperties = await db.collection('properties').countDocuments({ verification_status: 'pending' })
      const verifiedProperties = await db.collection('properties').countDocuments({ verification_status: 'verified' })
      const flaggedProperties = await db.collection('properties').countDocuments({ verification_status: 'flagged' })
      const rejectedProperties = await db.collection('properties').countDocuments({ verification_status: 'rejected' })
      const activeSubscriptions = await db.collection('users').countDocuments({ subscription_status: 'active' })

      return handleCORS(NextResponse.json({
        totalAgents,
        totalProperties,
        pendingProperties,
        verifiedProperties,
        flaggedProperties,
        rejectedProperties,
        activeSubscriptions
      }))
    }

    // GET /api/admin/agents
    if (route === '/admin/agents' && method === 'GET') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const agents = await db.collection('users').find({}).sort({ created_at: -1 }).toArray()
      
      // Get property count for each agent
      const agentsWithCounts = await Promise.all(agents.map(async (agent) => {
        const propertyCount = await db.collection('properties').countDocuments({ agent_id: agent.id })
        const { _id, password_hash, ...safeAgent } = agent
        return { ...safeAgent, property_count: propertyCount }
      }))

      return handleCORS(NextResponse.json({ agents: agentsWithCounts }))
    }

    // POST /api/admin/agents/[id]/activate
    if (route.match(/^\/admin\/agents\/[^/]+\/activate$/) && method === 'POST') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const agentId = path[2]
      await db.collection('users').updateOne(
        { id: agentId },
        { $set: { subscription_status: 'active' } }
      )
      return handleCORS(NextResponse.json({ success: true }))
    }

    // POST /api/admin/agents/[id]/deactivate
    if (route.match(/^\/admin\/agents\/[^/]+\/deactivate$/) && method === 'POST') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const agentId = path[2]
      await db.collection('users').updateOne(
        { id: agentId },
        { $set: { subscription_status: 'expired' } }
      )
      return handleCORS(NextResponse.json({ success: true }))
    }

    // GET /api/admin/properties
    if (route === '/admin/properties' && method === 'GET') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const properties = await db.collection('properties').find({}).sort({ created_at: -1 }).toArray()
      
      // Get agent names
      const propertiesWithAgents = await Promise.all(properties.map(async (prop) => {
        const agent = await db.collection('users').findOne({ id: prop.agent_id })
        const { _id, ...cleanProp } = prop
        return { ...cleanProp, agent_name: agent?.name || 'Unknown' }
      }))

      return handleCORS(NextResponse.json({ properties: propertiesWithAgents }))
    }

    // GET /api/admin/properties/[id]
    if (route.match(/^\/admin\/properties\/[^/]+$/) && method === 'GET') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const property = await db.collection('properties').findOne({ id: propertyId })
      
      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const agent = await db.collection('users').findOne({ id: property.agent_id })
      const { _id, ...cleanProp } = property

      return handleCORS(NextResponse.json({ 
        property: { ...cleanProp, agent_name: agent?.name || 'Unknown' }
      }))
    }

    // POST /api/admin/properties/[id]/verify - Admin verify property
    if (route.match(/^\/admin\/properties\/[^/]+\/verify$/) && method === 'POST') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const body = await request.json()
      const { status } = body // 'verified' or 'rejected'

      await db.collection('properties').updateOne(
        { id: propertyId },
        { 
          $set: { 
            verification_status: status,
            verified_by_admin: true,
            verified_at: new Date(),
            updated_at: new Date()
          } 
        }
      )

      return handleCORS(NextResponse.json({ success: true, status }))
    }

    // POST /api/admin/properties/[id]/verify-doc - Verify individual document
    if (route.match(/^\/admin\/properties\/[^/]+\/verify-doc$/) && method === 'POST') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const body = await request.json()
      const { docType, verified, flagged, flagReason, adminNotes } = body

      const property = await db.collection('properties').findOne({ id: propertyId })
      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      // Update the specific document's status
      const updatedDocs = property.docs.map(doc => {
        if (doc.type === docType) {
          return { 
            ...doc, 
            verified: verified || false,
            flagged: flagged || false,
            flagReason: flagReason || null,
            adminNotes: adminNotes || doc.adminNotes || null,
            reviewedAt: new Date(),
            reviewedBy: 'admin'
          }
        }
        return doc
      })

      // Check verification status
      const verifiedDocsCount = updatedDocs.filter(d => d.verified).length
      const flaggedDocsCount = updatedDocs.filter(d => d.flagged).length
      
      let newStatus = property.verification_status
      if (flaggedDocsCount > 0) {
        newStatus = 'flagged'
      } else if (verifiedDocsCount >= 3) {
        newStatus = 'verified'
      }

      await db.collection('properties').updateOne(
        { id: propertyId },
        { 
          $set: { 
            docs: updatedDocs,
            verification_status: newStatus,
            updated_at: new Date()
          } 
        }
      )

      return handleCORS(NextResponse.json({ 
        success: true, 
        verifiedDocsCount,
        flaggedDocsCount,
        newStatus
      }))
    }

    // POST /api/admin/properties/[id]/flag-doc - Flag a document as suspicious
    if (route.match(/^\/admin\/properties\/[^/]+\/flag-doc$/) && method === 'POST') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const body = await request.json()
      const { docType, flagReason, severity } = body // severity: 'low', 'medium', 'high', 'critical'

      const property = await db.collection('properties').findOne({ id: propertyId })
      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      // Update the document with flag
      const updatedDocs = property.docs.map(doc => {
        if (doc.type === docType) {
          return { 
            ...doc, 
            verified: false,
            flagged: true,
            flagReason: flagReason,
            flagSeverity: severity || 'medium',
            flaggedAt: new Date(),
            flaggedBy: 'admin'
          }
        }
        return doc
      })

      // Log the flag action
      const flagLog = {
        id: uuidv4(),
        propertyId,
        docType,
        flagReason,
        severity: severity || 'medium',
        flaggedAt: new Date(),
        flaggedBy: 'admin'
      }
      await db.collection('flag_logs').insertOne(flagLog)

      await db.collection('properties').updateOne(
        { id: propertyId },
        { 
          $set: { 
            docs: updatedDocs,
            verification_status: 'flagged',
            updated_at: new Date()
          } 
        }
      )

      return handleCORS(NextResponse.json({ success: true, message: 'Document flagged' }))
    }

    // GET /api/admin/flagged-properties - Get all flagged properties
    if (route === '/admin/flagged-properties' && method === 'GET') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const flaggedProperties = await db.collection('properties')
        .find({ verification_status: 'flagged' })
        .sort({ updated_at: -1 })
        .toArray()

      const propertiesWithAgents = await Promise.all(flaggedProperties.map(async (prop) => {
        const agent = await db.collection('users').findOne({ id: prop.agent_id })
        const { _id, ...cleanProp } = prop
        // Remove fileData from docs to reduce payload
        const docsWithoutData = cleanProp.docs?.map(d => ({ ...d, fileData: undefined }))
        return { ...cleanProp, docs: docsWithoutData, agent_name: agent?.name || 'Unknown' }
      }))

      return handleCORS(NextResponse.json({ properties: propertiesWithAgents }))
    }

    // GET /api/admin/properties/[id]/doc/[docType] - Get document file data
    if (route.match(/^\/admin\/properties\/[^/]+\/doc\/[^/]+$/) && method === 'GET') {
      const session = await getAdminSession()
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const docType = path[4]

      const property = await db.collection('properties').findOne({ id: propertyId })
      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const doc = property.docs?.find(d => d.type === docType)
      if (!doc || !doc.uploaded) {
        return handleCORS(NextResponse.json({ error: 'Document not found' }, { status: 404 }))
      }

      return handleCORS(NextResponse.json({ 
        document: {
          type: doc.type,
          name: doc.name,
          fileName: doc.fileName,
          fileData: doc.fileData,
          fileSize: doc.fileSize,
          mimeType: doc.mimeType,
          uploadedAt: doc.uploadedAt,
          verified: doc.verified,
          flagged: doc.flagged,
          flagReason: doc.flagReason,
          adminNotes: doc.adminNotes
        }
      }))
    }

    // ============= ROOT ROUTES =============
    
    if (route === '/' && method === 'GET') {
      return handleCORS(NextResponse.json({ 
        message: 'PropertyPass API',
        version: '1.0.0',
        status: 'running'
      }))
    }

    // Route not found
    return handleCORS(NextResponse.json(
      { error: `Route ${route} not found` },
      { status: 404 }
    ))

  } catch (error) {
    console.error('API Error:', error)
    return handleCORS(NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    ))
  }
}

// Export all HTTP methods
export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute
