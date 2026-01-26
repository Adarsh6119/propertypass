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

// Verify property function
function verifyProperty(docs) {
  const uploadedDocs = docs?.filter(d => d.uploaded) || []
  // Property is verified if at least 3 documents are uploaded
  if (uploadedDocs.length >= 3) {
    return 'verified'
  } else if (uploadedDocs.length > 0) {
    return 'pending'
  }
  return 'pending'
}

// Route handler function
async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method
  const cookieStore = cookies()

  try {
    const db = await connectToMongo()

    // ============= AUTH ROUTES =============
    
    // POST /api/auth/signup
    if (route === '/auth/signup' && method === 'POST') {
      const body = await request.json()
      const { email, password, name, phone } = body

      if (!email || !password) {
        return handleCORS(NextResponse.json(
          { error: 'Email and password are required' },
          { status: 400 }
        ))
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
          created_at: new Date()
        }
        await db.collection('users').insertOne(user)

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
          created_at: new Date()
        }
        await db.collection('users').insertOne(user)
        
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
