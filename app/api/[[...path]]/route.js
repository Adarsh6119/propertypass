import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'
import nodemailer from 'nodemailer'
import { getBlogPosts } from '@/app/data/blog-posts'
import { staticFeaturedProperties } from '@/app/data/properties-data'
import {
  getMediaStorage,
  buildMediaKey,
  dataUrlToBytes,
  extractMediaKeyFromUrl,
  sanitizeFolder,
} from '@/lib/r2'
import { isInlinePhoto, withPublicPhotoUrls } from '@/lib/publicPhotos'
import {
  ADMIN_SESSION_TTL_SECONDS,
  verifyAdminPassword,
  createAdminSession,
  readAdminSession,
  destroyAdminSession,
} from '@/lib/adminAuth.mjs'

// ─── In-Memory Store Fallback for high-availability ───────────────────────────
const inMemoryStore = {
  properties: [],
  users: [],
  otps: [],
  leads: [],
  buyer_leads: [
    {
      id: 'bl-101',
      fullName: 'Vikramaditya Pandey',
      mobile: '9839123456',
      whatsapp: '9839123456',
      email: 'vikram.pandey@gmail.com',
      locality: 'Shivpur',
      sizeBudget: '1500 sq ft • ₹45-50 Lakh',
      requirement: 'Immediate requirement for residential plot near Ring Road Phase 1. Registry within 15 days.',
      wantsSiteVisit: true,
      status: 'contacted',
      priority: 'hot',
      call_status: 'connected',
      follow_up_date: new Date(Date.now() + 86400000).toISOString(),
      admin_notes: 'Spoke on call. Very serious buyer. Requested site visit for Saturday morning 11 AM.',
      tags: ['Immediate Buyer', 'Site Visit Ready', 'Budget ₹50L'],
      call_logs: [
        {
          id: 'log-1',
          timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
          note: 'Spoke with Mr. Pandey. Works in Indian Railways. Budget is firm 50L. Saturday site visit confirmed.',
          call_status: 'connected'
        }
      ],
      created_at: new Date(Date.now() - 3600000 * 6).toISOString()
    },
    {
      id: 'bl-102',
      fullName: 'Dr. Anand Srivastava',
      mobile: '9415098765',
      whatsapp: '9415098765',
      email: 'anand.srivastava@bhu.ac.in',
      locality: 'Pindra',
      sizeBudget: '2000 sq ft • ₹60-70 Lakh',
      requirement: 'Looking for verified plot near Airport highway. Need 30 ft wide road and clear title.',
      wantsSiteVisit: true,
      status: 'new',
      priority: 'important',
      call_status: 'pending',
      follow_up_date: new Date().toISOString(),
      admin_notes: 'BHU Senior Doctor. High intent. Wants VDA approved only.',
      tags: ['VIP / Doctor', 'Airport Road', 'High Budget'],
      call_logs: [],
      created_at: new Date(Date.now() - 3600000 * 1).toISOString()
    },
    {
      id: 'bl-103',
      fullName: 'Sunil Kumar Gupta',
      mobile: '9120456789',
      whatsapp: '9120456789',
      email: 'sunilgupta78@gmail.com',
      locality: 'Babatpur',
      sizeBudget: 'Under ₹30 Lakh | Small Plot',
      requirement: 'Exploring investment options for retirement plot. No hurry, planning for next year.',
      wantsSiteVisit: false,
      status: 'follow_up',
      priority: 'cold',
      call_status: 'callback_requested',
      follow_up_date: new Date(Date.now() + 86400000 * 4).toISOString(),
      admin_notes: 'Budget is around 22-25L. Follow up next week after salary credit.',
      tags: ['Low Budget', 'Future Plan'],
      call_logs: [
        {
          id: 'log-2',
          timestamp: new Date(Date.now() - 3600000 * 20).toISOString(),
          note: 'Called him. In meeting, asked to follow up next week.',
          call_status: 'callback_requested'
        }
      ],
      created_at: new Date(Date.now() - 3600000 * 26).toISOString()
    },
    {
      id: 'bl-104',
      fullName: 'Amitabh Jaiswal',
      mobile: '9335678901',
      whatsapp: '9335678901',
      email: 'amitabh.jaiswal@outlook.com',
      locality: 'Rohania',
      sizeBudget: '₹50 Lakh – ₹1 Cr | Residential Plot',
      requirement: 'Wants 2500 sq ft corner plot in gated society near NH-19.',
      wantsSiteVisit: true,
      status: 'site_visit',
      priority: 'hot',
      call_status: 'connected',
      follow_up_date: new Date(Date.now() + 3600000 * 5).toISOString(),
      admin_notes: 'Site visit completed yesterday. Liked Rohania project plot #14. Negotiation on price pending.',
      tags: ['Corner Plot', 'Negotiation Phase', 'Hot Lead'],
      call_logs: [
        {
          id: 'log-3',
          timestamp: new Date(Date.now() - 3600000 * 28).toISOString(),
          note: 'Initial call done. Scheduled site visit.',
          call_status: 'connected'
        },
        {
          id: 'log-4',
          timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
          note: 'Site visit done with agent Rajesh. Buyer offered 62L. Seller asking 65L.',
          call_status: 'connected'
        }
      ],
      created_at: new Date(Date.now() - 3600000 * 48).toISOString()
    },
    {
      id: 'bl-105',
      fullName: 'Pradeep Verma',
      mobile: '9794123890',
      whatsapp: '9794123890',
      email: 'pverma_ramnagar@gmail.com',
      locality: 'Ramnagar',
      sizeBudget: '₹30 Lakh – ₹50 Lakh',
      requirement: 'Commercial or semi-commercial plot near main road.',
      wantsSiteVisit: false,
      status: 'converted',
      priority: 'warm',
      call_status: 'connected',
      follow_up_date: '',
      admin_notes: 'Deal finalized! Token amount ₹1,00,000 received. Registry scheduled for 10th.',
      tags: ['Token Done', 'Deal Closed'],
      call_logs: [
        {
          id: 'log-5',
          timestamp: new Date(Date.now() - 3600000 * 72).toISOString(),
          note: 'Token signed. Token receipt generated.',
          call_status: 'connected'
        }
      ],
      created_at: new Date(Date.now() - 3600000 * 96).toISOString()
    }
  ],
  whatsapp_leads: [
    {
      id: 'wa-lead-1',
      source_page: 'Circle Rate Guide 2026',
      intent_message: 'Hi PropertyPass, mujhe apne plot ka circle rate, stamp duty aur verification calculate karwana hai',
      locality: 'Shivpur',
      status: 'new',
      phone: '+91 8400565666',
      admin_notes: 'User inquired from Circle Rate Guide page',
      created_at: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    {
      id: 'wa-lead-2',
      source_page: 'Varanasi Circle Rate Calculator',
      intent_message: 'Circle Rate Audit Request: Valuation Rs.32,00,000 in Pindra',
      locality: 'Pindra',
      status: 'in_progress',
      phone: '+91 9839123456',
      admin_notes: 'Followed up via call. Interested in Pindra plot verification.',
      created_at: new Date(Date.now() - 3600000 * 12).toISOString()
    },
    {
      id: 'wa-lead-3',
      source_page: 'VDA Approved Hub',
      intent_message: 'Direct WhatsApp Enquiry for Kashi Greens Ph-3',
      locality: 'Pindra',
      status: 'converted',
      phone: '+91 9415098765',
      admin_notes: 'Verified plot documents provided. Lead converted.',
      created_at: new Date(Date.now() - 3600000 * 24).toISOString()
    }
  ]
}

function matchQueryItem(item, query) {
  if (!query || Object.keys(query).length === 0) return true
  for (let k in query) {
    if (k === '$or') {
      const orMatched = query.$or.some(subQ => matchQueryItem(item, subQ))
      if (!orMatched) return false
    } else if (k === '$and') {
      const andMatched = query.$and.every(subQ => matchQueryItem(item, subQ))
      if (!andMatched) return false
    } else {
      const val = query[k]
      const itemVal = item[k]
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        if (val.$regex) {
          const reg = val.$regex instanceof RegExp ? val.$regex : new RegExp(val.$regex, 'i')
          if (!reg.test(itemVal || '')) return false
        }
        if (val.$lte !== undefined) {
          if ((itemVal || 0) > val.$lte) return false
        }
        if (val.$ne !== undefined) {
          if (itemVal === val.$ne) return false
        }
      } else {
        if (itemVal !== val) return false
      }
    }
  }
  return true
}

function createInMemoryDb() {
  return {
    collection: (name) => {
      if (!inMemoryStore[name]) inMemoryStore[name] = []
      const list = inMemoryStore[name]
      return {
        find: (query = {}) => ({
          sort: () => ({
            toArray: async () => list.filter(item => matchQueryItem(item, query))
          }),
          toArray: async () => list.filter(item => matchQueryItem(item, query))
        }),
        findOne: async (query) => {
          return list.find(item => {
            for (let k in query) {
              if (item[k] !== query[k]) return false
            }
            return true
          }) || null
        },
        insertOne: async (doc) => {
          const newDoc = { id: uuidv4(), createdAt: new Date().toISOString(), ...doc }
          list.push(newDoc)
          return { insertedId: newDoc.id }
        },
        updateOne: async (query, update, opts = {}) => {
          let item = list.find(i => {
            for (let k in query) {
              if (i[k] !== query[k] && i.id !== query.id && i._id !== query._id) return false
            }
            return true
          })
          if (!item && opts.upsert) {
            item = { id: uuidv4(), ...query }
            list.push(item)
          }
          if (item && update.$set) {
            Object.assign(item, update.$set)
          }
          if (item && update.$push) {
            for (let k in update.$push) {
              if (!Array.isArray(item[k])) item[k] = []
              item[k].push(update.$push[k])
            }
          }
          return { modifiedCount: 1 }
        },
        deleteOne: async (query) => {
          const idx = list.findIndex(i => i.id === query.id || i._id === query._id)
          if (idx !== -1) list.splice(idx, 1)
          return { deletedCount: idx !== -1 ? 1 : 0 }
        },
        countDocuments: async () => list.length
      }
    }
  }
}

// ─── MongoDB connection (serverless-safe pooling) ───────────────────────────
let cachedClient = null
let cachedDb = null
let lastMongoError = null
let lastMongoAttempt = null

async function getMongoConfig() {
  let rawUrl = process.env.MONGO_URL || process.env.MONGODB_URI || process.env.MONGO_URI || ''
  let dbName = process.env.DB_NAME || ''
  let source = rawUrl ? 'process.env' : ''

  // Fallback to OpenNext Cloudflare Worker bindings if process.env is empty
  if (!rawUrl) {
    try {
      const { getCloudflareContext } = await import('@opennextjs/cloudflare')
      const cfCtx = await getCloudflareContext({ async: true })
      if (cfCtx?.env) {
        rawUrl = cfCtx.env.MONGO_URL || cfCtx.env.MONGODB_URI || cfCtx.env.MONGO_URI || ''
        dbName = cfCtx.env.DB_NAME || dbName
        if (rawUrl) source = 'cloudflare-env'
      }
    } catch {
      // Ignore if not in Cloudflare context or getCloudflareContext not available
    }
  }

  // Resolve target database:
  if (!dbName && rawUrl) {
    const match = rawUrl.match(/\/([a-zA-Z0-9_-]+)(\?|$)/)
    if (match && match[1] && match[1] !== 'admin') {
      dbName = match[1]
    }
  }
  if (!dbName) {
    dbName = 'test'
  }

  // Build candidate URLs ordered by highest probability of fast connection:
  // 1. Direct connection to Primary node (Shard 02) with directConnection=true
  // 2. Direct connection to Shard 00
  // 3. Direct connection to Shard 01
  // 4. Raw connection string
  const candidateUrls = []
  const authMatch = rawUrl.match(/^mongodb(?:\+srv)?:\/\/([^:]+:[^@]+)@/)
  if (rawUrl.includes('uen24gj.mongodb.net') && authMatch) {
    const creds = authMatch[1]
    for (const s of ['02', '00', '01']) {
      candidateUrls.push(
        `mongodb://${creds}@ac-slfzu4r-shard-00-${s}.uen24gj.mongodb.net:27017/${dbName}?ssl=true&authSource=admin&directConnection=true`
      )
    }
  }
  if (rawUrl) {
    candidateUrls.push(rawUrl)
  }

  return { rawUrl, candidateUrls, dbName, source }
}

async function connectToMongo() {
  const { getAppDatabase } = await import('@/lib/db')
  return await getAppDatabase()
}


// ─── Supabase Server Client (created fresh per-request) ─────────────────────
function createSupabaseServer(cookieStore) {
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
            // cookie setting errors are non-fatal
          }
        },
      },
    }
  )
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function isSupabaseConfigured() {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')
  )
}

const DEMO_SESSION_COOKIE = 'propertypass_session'

async function getDemoUser(cookieStore, db) {
  try {
    const sessionCookie = cookieStore.get(DEMO_SESSION_COOKIE)
    if (!sessionCookie) return null

    const session = JSON.parse(sessionCookie.value)
    if (session.userId) {
      return await db.collection('users').findOne({ id: session.userId })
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
    maxAge: 60 * 60 * 24 * 7,
  })
}

function clearDemoSession(cookieStore) {
  cookieStore.delete(DEMO_SESSION_COOKIE)
}

// Simple hash – demo only, swap for bcrypt in production
function hashPassword(password) {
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

// ─── Nodemailer: Welcome Email via Gmail SMTP ────────────────────────────────
async function sendWelcomeEmail(toEmail, agentName) {
  try {
    const gmailUser = process.env.GMAIL_USER
    const gmailPass = process.env.GMAIL_APP_PASSWORD

    if (!gmailUser || !gmailPass) {
      console.warn('[EMAIL] GMAIL_USER or GMAIL_APP_PASSWORD not set – skipping welcome email')
      return
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
    })

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
    const dashboardLink = `${baseUrl}/dashboard`

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #16a34a; margin: 0;">Property Pass</h1>
          <p style="color: #6b7280; margin-top: 5px;">Verified Plots. Trusted Deals.</p>
        </div>
        <p style="font-size: 16px; color: #374151;">Hi <strong>${agentName}</strong>,</p>
        <p style="font-size: 16px; color: #374151;">Welcome to Property Pass!</p>
        <p style="font-size: 16px; color: #374151;">Your account is active.</p>
        <p style="font-size: 16px; color: #374151;">You can now upload plot documents for verification.</p>
        <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 15px; margin: 20px 0; text-align: center;">
          <p style="font-size: 18px; font-weight: bold; color: #16a34a; margin: 0;">🎉 First plot is FREE!</p>
        </div>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${dashboardLink}" style="background: #16a34a; color: white; padding: 12px 30px; border-radius: 8px; text-decoration: none; font-size: 16px; font-weight: bold;">Go to Dashboard</a>
        </div>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
        <p style="font-size: 14px; color: #6b7280;">Team Property Pass</p>
        <p style="font-size: 12px; color: #9ca3af;">If you did not create this account, please ignore this email.</p>
      </div>
    `

    await transporter.sendMail({
      from: `"Property Pass" <${gmailUser}>`,
      to: toEmail,
      subject: 'Welcome to Property Pass',
      html: htmlBody,
    })

    console.log(`[EMAIL] Welcome email sent to ${toEmail}`)
  } catch (err) {
    console.error('[EMAIL] Failed to send welcome email:', err.message)
  }
}

// ─── Nodemailer: OTP Email via Gmail SMTP ─────────────────────────────────────
async function sendOtpEmail(toEmail, otp) {
  const gmailUser = process.env.GMAIL_USER
  const gmailPass = process.env.GMAIL_APP_PASSWORD

  if (!gmailUser || !gmailPass) {
    console.error('[EMAIL] GMAIL_USER or GMAIL_APP_PASSWORD not set')
    throw new Error('Email service not configured')
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: gmailUser,
      pass: gmailPass,
    },
  })

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #16a34a; margin: 0;">PropertyPass</h1>
        <p style="color: #6b7280; margin-top: 5px;">Verified Plots. Trusted Deals.</p>
      </div>
      <p style="font-size: 16px; color: #374151;">Hello,</p>
      <p style="font-size: 16px; color: #374151;">Your OTP for email verification is:</p>
      <div style="background: #f0fdf4; border: 2px solid #16a34a; border-radius: 12px; padding: 20px; margin: 20px 0; text-align: center;">
        <p style="font-size: 36px; font-weight: bold; color: #16a34a; margin: 0; letter-spacing: 8px;">${otp}</p>
      </div>
      <p style="font-size: 14px; color: #6b7280;">This OTP is valid for <strong>10 minutes</strong>. Do not share it with anyone.</p>
      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
      <p style="font-size: 14px; color: #6b7280;">Team PropertyPass</p>
      <p style="font-size: 12px; color: #9ca3af;">If you did not request this OTP, please ignore this email.</p>
    </div>
  `

  await transporter.sendMail({
    from: `"PropertyPass" <${gmailUser}>`,
    to: toEmail,
    subject: 'Your PropertyPass Verification OTP',
    html: htmlBody,
  })

  console.log(`[EMAIL] OTP email sent to ${toEmail}`)
}

// ─── CORS ────────────────────────────────────────────────────────────────────
function handleCORS(response) {
  response.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  response.headers.set('Access-Control-Allow-Credentials', 'true')
  return response
}

export async function OPTIONS() {
  return handleCORS(new NextResponse(null, { status: 200 }))
}

// ─── Platform Contact & Public Sanitization ──────────────────────────────────
const PLATFORM_CONTACT_NUMBER = '8400565666'

function sanitizePublicProperty(prop) {
  if (!prop) return prop
  const { _id, docs, agent_phone, agent_email, ...rest } = prop
  return withPublicPhotoUrls({
    ...rest,
    owner_contact: PLATFORM_CONTACT_NUMBER,
  })
}

async function resolvePropertyAndAgentAttribution(db, propertyId) {
  if (!propertyId) return null
  let prop = await db.collection('properties').findOne({ id: propertyId })
  if (!prop) {
    prop = staticFeaturedProperties.find((p) => String(p.id) === String(propertyId)) || null
  }
  if (!prop) return null

  let agent = null
  if (prop.agent_id && prop.agent_id !== 'admin') {
    try {
      agent = await db.collection('users').findOne({ id: prop.agent_id })
    } catch { }
  }

  return {
    property_id: prop.id,
    property_title: prop.title || '',
    property_locality: prop.locality || prop.location || '',
    agent_id: prop.agent_id || 'admin',
    agent_name: agent?.name || prop.agent_name || (prop.agent_id === 'admin' ? 'Admin' : 'Unknown'),
    agent_phone: agent?.phone || prop.agent_phone || '',
    agent_agency: agent?.agency_name || prop.agent_agency || '',
  }
}

// ─── Verification logic ─────────────────────────────────────────────────────
function verifyProperty(docs) {
  const uploadedDocs = docs?.filter((d) => d.uploaded) || []
  const verifiedDocs = docs?.filter((d) => d.verified) || []
  const flaggedDocs = docs?.filter((d) => d.flagged) || []

  if (flaggedDocs.length > 0) return 'flagged'
  if (verifiedDocs.length >= 3) return 'verified'
  if (uploadedDocs.length > 0) return 'pending'
  return 'pending'
}

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

// ─── Safe JSON body parser (never throws on empty / GET bodies) ─────────────
async function safeJson(request) {
  try {
    return await request.json()
  } catch {
    return {}
  }
}

// ─── Admin helpers ───────────────────────────────────────────────────────────
// How many leads the admin lists load at once.
const ADMIN_LEAD_LIST_LIMIT = 2000
const ADMIN_SESSION_COOKIE = 'propertypass_admin_session'
const ADMIN_EMAIL = 'admin@propertypass.in'
// Salted PBKDF2 hash of the admin password. The password itself is not in the
// repo. To change it, run `node scripts/hash-admin-password.mjs "<new password>"`
// and set the output as ADMIN_PASSWORD_HASH (or replace this default).
const DEFAULT_ADMIN_PASSWORD_HASH = 'pbkdf2:10000:c79a60cb507c3a2a76188f0b98025632:af8d40ab94448555f0ded82aca7f8375975762837f989ee8e12543c07f92725b'

function adminPasswordHash() {
  return process.env.ADMIN_PASSWORD_HASH || DEFAULT_ADMIN_PASSWORD_HASH
}

// The cookie holds a random session token that is looked up in the database.
// (It used to be plain JSON, which anyone could write by hand to become admin.)
async function getAdminSession(cookieStore, db) {
  try {
    const adminCookie = cookieStore.get(ADMIN_SESSION_COOKIE)
    if (!adminCookie) return null
    const session = await readAdminSession(db, adminCookie.value)
    if (session && session.email === ADMIN_EMAIL) return session
  } catch {
    // unreadable cookie or lookup failure – treat as unauthenticated
  }
  return null
}

// ─── Resolve the authenticated user (works in both Supabase & demo mode) ────
async function resolveUser(cookieStore, db) {
  if (isSupabaseConfigured()) {
    const supabase = createSupabaseServer(cookieStore)
    const { data: { user: authUser } } = await supabase.auth.getUser()
    if (authUser) {
      return await db.collection('users').findOne({ email: authUser.email })
    }
    return null
  }
  return getDemoUser(cookieStore, db)
}

// ─── R2 Media Helpers ────────────────────────────────────────────────────────
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024 // 10MB
const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
])
const ALLOWED_DOC_MIME_TYPES = new Set([
  ...ALLOWED_IMAGE_MIME_TYPES,
  'application/pdf',
])

async function uploadDataUrlToStorage(value, folder = 'properties', fileName = '') {
  if (!value || typeof value !== 'string' || !value.startsWith('data:')) {
    return value
  }
  const parsed = dataUrlToBytes(value)
  if (!parsed) return value

  const storage = await getMediaStorage()
  const key = buildMediaKey(folder, parsed.contentType, fileName)
  return await storage.put(key, parsed.bytes, { contentType: parsed.contentType })
}

async function normalizePhotosForStorage(photos, folder = 'properties') {
  if (!Array.isArray(photos)) return []
  const cleaned = photos.filter((p) => typeof p === 'string' && p.trim().length > 0)
  return await Promise.all(
    cleaned.map(async (photo) => {
      const trimmed = photo.trim()
      if (trimmed.startsWith('data:image/')) {
        try {
          return await uploadDataUrlToStorage(trimmed, folder)
        } catch (err) {
          console.warn('[R2] Failed to offload data URL photo:', err.message)
          return trimmed
        }
      }
      return trimmed
    })
  )
}

async function deleteMediaUrlsFromStorage(urls = []) {
  if (!Array.isArray(urls) || urls.length === 0) return
  try {
    const storage = await getMediaStorage()
    await Promise.all(
      urls.map(async (url) => {
        const key = extractMediaKeyFromUrl(url, storage.publicUrlBase)
        if (key) {
          await storage.delete(key).catch(() => {})
        }
      })
    )
  } catch (err) {
    console.warn('[R2] Cleanup warning:', err.message)
  }
}

// ═════════════════════════════════════════════════════════════════════════════
//  MAIN ROUTE HANDLER
// ═════════════════════════════════════════════════════════════════════════════
async function handleRoute(request, { params }) {
  // ── cookies() must be called INSIDE the handler on every request ──────────
  const cookieStore = await cookies()

  // ── safely destructure params (path can be undefined on root) ────────────
  const path = params?.path || []
  const route = `/${path.join('/')}`
  const method = request.method

  // ═══════ CLOUDFLARE R2 MEDIA SERVING: GET /api/media/[...key] ════════════
  if (path[0] === 'media' && path.length >= 2 && method === 'GET') {
    const key = path.slice(1).join('/')
    if (!key || key.includes('..')) {
      return handleCORS(NextResponse.json({ error: 'Invalid media key' }, { status: 400 }))
    }
    try {
      const storage = await getMediaStorage()
      const obj = await storage.get(key)
      if (!obj) {
        return handleCORS(NextResponse.json({ error: 'Media not found' }, { status: 404 }))
      }
      const headers = new Headers()
      headers.set('Content-Type', obj.contentType || 'application/octet-stream')
      headers.set('Cache-Control', obj.cacheControl || 'public, max-age=31536000, immutable')
      headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
      if (obj.etag) headers.set('ETag', obj.etag)
      return new NextResponse(obj.body, { status: 200, headers })
    } catch (err) {
      console.error('[R2] Media fetch error:', err)
      return handleCORS(NextResponse.json({ error: 'Failed to load media' }, { status: 500 }))
    }
  }

  // ═══════ FAST DIAGNOSTIC ROUTE: /api/mongo-status & /api/db-status ═════════
  if ((route === '/mongo-status' || route === '/admin/mongo-status' || route === '/db-status') && method === 'GET') {
    const { getAppDatabase } = await import('@/lib/db')
    const db = await getAppDatabase()
    const storage = await getMediaStorage()
    const cols = await db.listCollections()
    const counts = {}
    for (const c of cols) {
      try {
        counts[c.name] = await db.collection(c.name).countDocuments()
      } catch {}
    }

    return handleCORS(NextResponse.json({
      success: true,
      engine: db.engine,
      r2Engine: storage.engine,
      r2Bucket: 'propertypass-media',
      message: `Database connected via ${db.engine === 'd1' ? 'Cloudflare D1 (Native)' : db.engine}! Media via ${storage.engine === 'r2' ? 'Cloudflare R2' : storage.engine}.`,
      d1DatabaseId: 'c578e28a-a884-42b1-a1fe-cde494208d1a',
      collections: counts,
      time: new Date().toISOString()
    }, { status: 200 }))
  }

  // ═══════ MANUAL D1 SEED / SYNC ROUTE: /api/admin/d1-seed ══════════════════
  if (route === '/admin/d1-seed' && (method === 'GET' || method === 'POST')) {
    try {
      const { getCloudflareContext } = await import('@opennextjs/cloudflare')
      const cfCtx = await getCloudflareContext({ async: true })
      if (!cfCtx?.env?.DB) {
        return handleCORS(NextResponse.json({ success: false, error: 'Cloudflare D1 binding (DB) not found in environment' }, { status: 400 }))
      }
      const d1 = cfCtx.env.DB
      await d1.prepare(`
        CREATE TABLE IF NOT EXISTS documents (
          collection TEXT NOT NULL,
          id TEXT NOT NULL,
          data JSON NOT NULL,
          created_at TEXT,
          updated_at TEXT,
          PRIMARY KEY (collection, id)
        )
      `).run()
      await d1.prepare(`CREATE INDEX IF NOT EXISTS idx_documents_col ON documents(collection)`).run()
      await d1.prepare(`CREATE INDEX IF NOT EXISTS idx_documents_col_date ON documents(collection, created_at DESC)`).run()

      return handleCORS(NextResponse.json({
        success: true,
        message: 'Cloudflare D1 tables initialized successfully.',
        d1DatabaseId: 'c578e28a-a884-42b1-a1fe-cde494208d1a',
      }, { status: 200 }))
    } catch (err) {
      return handleCORS(NextResponse.json({ success: false, error: err.message }, { status: 500 }))
    }
  }

  try {
    const db = await connectToMongo()

    // ═══════ LEGACY INLINE PHOTOS: GET /api/property-photo/[id]/[index] ════
    // Older properties store photos as base64 data URLs in the row itself.
    // Public pages link here instead of inlining megabytes of base64 in HTML.
    if (path[0] === 'property-photo' && path.length === 3 && method === 'GET') {
      const index = Number.parseInt(path[2], 10)
      if (!Number.isInteger(index) || index < 0) {
        return handleCORS(NextResponse.json({ error: 'Invalid photo index' }, { status: 400 }))
      }
      const property = await db.collection('properties').findOne({ id: path[1] })
      const photo = Array.isArray(property?.photos) ? property.photos[index] : null
      if (typeof photo !== 'string' || !photo.trim() || property.verification_status === 'rejected') {
        return handleCORS(NextResponse.json({ error: 'Photo not found' }, { status: 404 }))
      }
      if (!isInlinePhoto(photo)) {
        // Already a hosted URL (photo was re-uploaded since the page was cached).
        if (photo.includes('/api/property-photo/')) {
          return handleCORS(NextResponse.json({ error: 'Photo not found' }, { status: 404 }))
        }
        return NextResponse.redirect(new URL(photo.trim(), request.url), 302)
      }
      const parsed = dataUrlToBytes(photo.trim())
      if (!parsed) {
        return handleCORS(NextResponse.json({ error: 'Photo not found' }, { status: 404 }))
      }
      const headers = new Headers()
      headers.set('Content-Type', parsed.contentType || 'image/jpeg')
      // The ?v= fingerprint changes with the photo, so a versioned URL never goes stale.
      headers.set('Cache-Control', new URL(request.url).searchParams.has('v')
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=3600')
      headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
      return new NextResponse(parsed.bytes, { status: 200, headers })
    }

    // ═══════ CLOUDFLARE R2 UPLOAD ROUTE: POST /api/upload ══════════════════
    if (route === '/upload' && method === 'POST') {
      const adminSession = await getAdminSession(cookieStore, db)
      const user = adminSession ? null : await resolveUser(cookieStore, db)
      if (!adminSession && !user) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const contentTypeHeader = (request.headers.get('content-type') || '').toLowerCase()
      const storage = await getMediaStorage()

      let bytes = null
      let mimeType = ''
      let fileName = ''
      let folder = 'properties'

      if (contentTypeHeader.includes('multipart/form-data')) {
        const formData = await request.formData()
        const file = formData.get('file')
        folder = sanitizeFolder(formData.get('folder') || 'properties')

        if (!file || typeof file === 'string') {
          return handleCORS(NextResponse.json({ error: 'File is required' }, { status: 400 }))
        }
        if (file.size > MAX_UPLOAD_BYTES) {
          return handleCORS(NextResponse.json({ error: 'File too large (max 10MB)' }, { status: 413 }))
        }

        mimeType = String(file.type || '').toLowerCase()
        fileName = file.name || 'upload'
        const allowedSet = folder === 'documents' ? ALLOWED_DOC_MIME_TYPES : ALLOWED_IMAGE_MIME_TYPES
        if (!allowedSet.has(mimeType)) {
          return handleCORS(NextResponse.json({ error: `Unsupported file type: ${mimeType || 'unknown'}` }, { status: 400 }))
        }

        const buffer = await file.arrayBuffer()
        bytes = new Uint8Array(buffer)
      } else {
        const body = await safeJson(request)
        folder = sanitizeFolder(body.folder || 'properties')
        fileName = body.fileName || 'upload'
        const parsed = dataUrlToBytes(body.fileData)
        if (!parsed) {
          return handleCORS(NextResponse.json({ error: 'Invalid fileData or multipart form-data required' }, { status: 400 }))
        }
        mimeType = String(body.mimeType || parsed.contentType || '').toLowerCase()
        bytes = parsed.bytes
        if (bytes.byteLength > MAX_UPLOAD_BYTES) {
          return handleCORS(NextResponse.json({ error: 'File too large (max 10MB)' }, { status: 413 }))
        }
        const allowedSet = folder === 'documents' ? ALLOWED_DOC_MIME_TYPES : ALLOWED_IMAGE_MIME_TYPES
        if (!allowedSet.has(mimeType)) {
          return handleCORS(NextResponse.json({ error: `Unsupported file type: ${mimeType || 'unknown'}` }, { status: 400 }))
        }
      }

      const key = buildMediaKey(folder, mimeType, fileName)
      const url = await storage.put(key, bytes, { contentType: mimeType })

      return handleCORS(NextResponse.json({
        success: true,
        url,
        key,
        size: bytes.byteLength,
        contentType: mimeType,
        engine: storage.engine,
      }))
    }

    // ═══════ OTP ROUTES ══════════════════════════════════════════════════════

    // POST /api/auth/send-otp
    if (route === '/auth/send-otp' && method === 'POST') {
      const { email } = await safeJson(request)

      if (!email) {
        return handleCORS(NextResponse.json({ error: 'Email is required' }, { status: 400 }))
      }

      const existingUser = await db.collection('users').findOne({ email })
      if (existingUser) {
        return handleCORS(NextResponse.json(
          { error: 'Email already registered. Please sign in.' },
          { status: 400 }
        ))
      }

      const otp = generateOTP()
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000)

      await db.collection('otps').updateOne(
        { email },
        {
          $set: {
            email,
            otp,
            expiresAt,
            verified: false,
            attempts: 0,
            createdAt: new Date(),
          },
        },
        { upsert: true }
      )

      // Send OTP via email
      try {
        await sendOtpEmail(email, otp)
      } catch (emailErr) {
        console.error('[EMAIL] send-otp failed:', emailErr.message)
        return handleCORS(NextResponse.json(
          { error: 'Failed to send OTP email. Please try again.' },
          { status: 500 }
        ))
      }

      return handleCORS(NextResponse.json({
        success: true,
        message: 'OTP sent to your email',
      }))
    }

    // POST /api/auth/verify-otp
    if (route === '/auth/verify-otp' && method === 'POST') {
      const { email, otp } = await safeJson(request)

      if (!email || !otp) {
        return handleCORS(NextResponse.json(
          { error: 'Email and OTP are required' },
          { status: 400 }
        ))
      }

      const storedOtp = await db.collection('otps').findOne({ email })

      if (!storedOtp) {
        return handleCORS(NextResponse.json(
          { error: 'No OTP found. Please request a new OTP.' },
          { status: 400 }
        ))
      }

      if (storedOtp.attempts >= 5) {
        return handleCORS(NextResponse.json(
          { error: 'Too many attempts. Please request a new OTP.' },
          { status: 400 }
        ))
      }

      await db.collection('otps').updateOne({ email }, { $inc: { attempts: 1 } })

      if (new Date() > new Date(storedOtp.expiresAt)) {
        return handleCORS(NextResponse.json(
          { error: 'OTP expired. Please request a new OTP.' },
          { status: 400 }
        ))
      }

      if (storedOtp.otp !== otp) {
        return handleCORS(NextResponse.json(
          { error: 'Invalid OTP. Please try again.' },
          { status: 400 }
        ))
      }

      await db.collection('otps').updateOne(
        { email },
        { $set: { verified: true, verifiedAt: new Date() } }
      )

      return handleCORS(NextResponse.json({
        success: true,
        verified: true,
        message: 'Email verified successfully! You can now complete registration.',
      }))
    }

    // POST /api/auth/resend-otp
    if (route === '/auth/resend-otp' && method === 'POST') {
      const { email } = await safeJson(request)

      if (!email) {
        return handleCORS(NextResponse.json({ error: 'Email is required' }, { status: 400 }))
      }

      const existingOtp = await db.collection('otps').findOne({ email })
      if (existingOtp?.createdAt) {
        const timeSinceLastOtp = Date.now() - new Date(existingOtp.createdAt).getTime()
        if (timeSinceLastOtp < 60000) {
          const waitSeconds = Math.ceil((60000 - timeSinceLastOtp) / 1000)
          return handleCORS(NextResponse.json(
            { error: `Please wait ${waitSeconds} seconds before requesting a new OTP` },
            { status: 429 }
          ))
        }
      }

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
            createdAt: new Date(),
          },
        },
        { upsert: true }
      )

      // Send OTP via email
      try {
        await sendOtpEmail(email, otp)
      } catch (emailErr) {
        console.error('[EMAIL] resend-otp failed:', emailErr.message)
        return handleCORS(NextResponse.json(
          { error: 'Failed to send OTP email. Please try again.' },
          { status: 500 }
        ))
      }

      return handleCORS(NextResponse.json({
        success: true,
        message: 'New OTP sent to your email',
      }))
    }

    // ═══════ AUTH ROUTES ═════════════════════════════════════════════════════

    // POST /api/auth/signup
    if (route === '/auth/signup' && method === 'POST') {
      const { email, password, name, phone, agency_name, skipOtpVerification } = await safeJson(request)

      if (!email || !password) {
        return handleCORS(NextResponse.json(
          { error: 'Email and password are required' },
          { status: 400 }
        ))
      }

      if (!skipOtpVerification) {
        const otpRecord = await db.collection('otps').findOne({ email, verified: true })
        if (!otpRecord) {
          return handleCORS(NextResponse.json(
            { error: 'Please verify your email with OTP first' },
            { status: 400 }
          ))
        }

        const verificationAge = Date.now() - new Date(otpRecord.verifiedAt).getTime()
        if (verificationAge > 30 * 60 * 1000) {
          return handleCORS(NextResponse.json(
            { error: 'OTP verification expired. Please verify again.' },
            { status: 400 }
          ))
        }
      }

      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer(cookieStore)
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { name, phone } },
        })

        if (error) {
          return handleCORS(NextResponse.json({ error: error.message }, { status: 400 }))
        }

        const user = {
          id: data.user?.id || uuidv4(),
          email,
          name: name || '',
          phone: phone || '',
          agency_name: agency_name || '',
          subscription_status: 'trial',
          email_verified: true,
          created_at: new Date(),
        }
        await db.collection('users').insertOne(user)
        await db.collection('otps').deleteOne({ email })

        // Send welcome email (non-blocking)
        sendWelcomeEmail(email, name || 'Agent').catch(() => { })

        return handleCORS(NextResponse.json({ user, message: 'Account created successfully' }))
      } else {
        // Demo mode – local auth
        const existingUser = await db.collection('users').findOne({ email })
        if (existingUser) {
          return handleCORS(NextResponse.json({ error: 'Email already registered' }, { status: 400 }))
        }

        const user = {
          id: uuidv4(),
          email,
          password_hash: hashPassword(password),
          name: name || '',
          phone: phone || '',
          agency_name: agency_name || '',
          subscription_status: 'trial',
          email_verified: true,
          created_at: new Date(),
        }
        await db.collection('users').insertOne(user)
        await db.collection('otps').deleteOne({ email })

        // Send welcome email (non-blocking)
        sendWelcomeEmail(email, name || 'Agent').catch(() => { })

        setDemoSession(cookieStore, user.id)

        const { password_hash, ...safeUser } = user
        return handleCORS(NextResponse.json({ user: safeUser, message: 'Account created successfully' }))
      }
    }

    // POST /api/auth/signin
    if (route === '/auth/signin' && method === 'POST') {
      const { email, password } = await safeJson(request)

      if (!email || !password) {
        return handleCORS(NextResponse.json(
          { error: 'Email and password are required' },
          { status: 400 }
        ))
      }

      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer(cookieStore)
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })

        if (error) {
          return handleCORS(NextResponse.json({ error: error.message }, { status: 401 }))
        }

        let user = await db.collection('users').findOne({ email })
        if (!user) {
          user = {
            id: data.user?.id,
            email,
            name: data.user?.user_metadata?.name || '',
            phone: data.user?.user_metadata?.phone || '',
            subscription_status: 'trial',
            created_at: new Date(),
          }
          await db.collection('users').insertOne(user)
        }

        return handleCORS(NextResponse.json({ user, message: 'Signed in successfully' }))
      } else {
        // Demo mode – local auth
        const trimmedEmail = String(email).trim()
        const normalizedEmail = trimmedEmail.toLowerCase()
        let user = await db.collection('users').findOne({ email: normalizedEmail })
        if (!user && trimmedEmail !== normalizedEmail) {
          user = await db.collection('users').findOne({ email: trimmedEmail })
        }
        if (!user || !verifyPassword(password, user.password_hash)) {
          return handleCORS(NextResponse.json({ error: 'Invalid email or password' }, { status: 401 }))
        }

        setDemoSession(cookieStore, user.id)

        const { password_hash, ...safeUser } = user
        return handleCORS(NextResponse.json({ user: safeUser, message: 'Signed in successfully' }))
      }
    }

    // POST /api/auth/signout
    if (route === '/auth/signout' && method === 'POST') {
      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer(cookieStore)
        await supabase.auth.signOut()
      }
      clearDemoSession(cookieStore)
      return handleCORS(NextResponse.json({ message: 'Signed out successfully' }))
    }

    // GET /api/auth/user
    if (route === '/auth/user' && method === 'GET') {
      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer(cookieStore)
        const { data: { user }, error } = await supabase.auth.getUser()

        if (error || !user) {
          return handleCORS(NextResponse.json({ user: null }))
        }

        const dbUser = await db.collection('users').findOne({ email: user.email })
        return handleCORS(NextResponse.json({ user: dbUser || user }))
      } else {
        const user = await getDemoUser(cookieStore, db)
        if (user) {
          const { password_hash, ...safeUser } = user
          return handleCORS(NextResponse.json({ user: safeUser }))
        }
        return handleCORS(NextResponse.json({ user: null }))
      }
    }

    // ═══════ PROPERTY ROUTES ═════════════════════════════════════════════════

    // GET /api/properties
    if (route === '/properties' && method === 'GET') {
      const user = await resolveUser(cookieStore, db)
      if (!user) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const properties = await db.collection('properties')
        .find({ agent_id: user.id })
        .sort({ created_at: -1 })
        .toArray()

      const cleaned = properties.map(({ _id, ...rest }) => rest)
      return handleCORS(NextResponse.json({ properties: cleaned }))
    }

    // GET /api/properties/public
    if (route === '/properties/public' && method === 'GET') {
      const { searchParams } = new URL(request.url)
      const locality = searchParams.get('locality')
      const propertyType = searchParams.get('type') || searchParams.get('property_type')
      const maxPrice = searchParams.get('maxPrice')
      const featuredOnly = searchParams.get('featured') === 'true'

      let query = {
        $and: [
          {
            $or: [
              { verification_status: 'verified' },
              { is_published: true }
            ]
          },
          { verification_status: { $ne: 'rejected' } }
        ]
      }

      if (featuredOnly) {
        query.is_featured = true
      }

      if (locality && locality !== 'all' && locality.trim() !== '') {
        const cleanLocality = locality.toLowerCase().replace('-varanasi', '').replace(/-/g, ' ').trim()
        if (cleanLocality && cleanLocality !== 'all' && cleanLocality !== 'general') {
          if (!query.$and) query.$and = []
          query.$and.push({
            $or: [
              { locality: { $regex: new RegExp(cleanLocality, 'i') } },
              { location: { $regex: new RegExp(cleanLocality, 'i') } },
              { title: { $regex: new RegExp(cleanLocality, 'i') } }
            ]
          })
        }
      }

      if (propertyType && propertyType !== 'all') {
        if (!query.$and) query.$and = []
        query.$and.push({ property_type: propertyType.toLowerCase() })
      }

      if (maxPrice) {
        if (!query.$and) query.$and = []
        query.$and.push({ price: { $lte: parseInt(maxPrice) } })
      }

      let dbProperties = []
      try {
        dbProperties = await db.collection('properties')
          .find(query)
          .sort({ is_featured: -1, created_at: -1 })
          .toArray()

        // Fallback: If no matching property for this specific locality filter, fetch all DB properties
        if ((!dbProperties || dbProperties.length === 0) && locality && locality !== 'all') {
          const fallbackQuery = {
            $and: [
              {
                $or: [
                  { verification_status: 'verified' },
                  { is_published: true }
                ]
              },
              { verification_status: { $ne: 'rejected' } }
            ]
          }
          dbProperties = await db.collection('properties')
            .find(fallbackQuery)
            .sort({ is_featured: -1, created_at: -1 })
            .toArray()
        }
      } catch (dbErr) {
        console.warn('MongoDB query failed in /properties/public:', dbErr.message)
        dbProperties = []
      }

      // ALWAYS merge DB properties with static hardcoded properties (deduplicate by id)
      const cleaned = dbProperties.map(({ _id, ...rest }) => rest)
      const dbIds = new Set(cleaned.map(p => p.id))
      const extraStatic = staticFeaturedProperties.filter(p => !dbIds.has(p.id))
      let allProperties = [...cleaned, ...extraStatic]

      // Re-apply filters on the merged set (static props need filtering too)
      if (featuredOnly) {
        const featuredFiltered = allProperties.filter(p => p.is_featured)
        if (featuredFiltered.length > 0) allProperties = featuredFiltered
      }
      if (locality && locality !== 'all' && locality.trim() !== '') {
        const cleanLoc = locality.toLowerCase().replace('-varanasi', '').replace(/-/g, ' ').trim()
        if (cleanLoc && cleanLoc !== 'all' && cleanLoc !== 'general') {
          const locFiltered = allProperties.filter(p =>
            (p.locality && p.locality.toLowerCase().includes(cleanLoc)) ||
            (p.location && p.location.toLowerCase().includes(cleanLoc)) ||
            (p.title && p.title.toLowerCase().includes(cleanLoc))
          )
          if (locFiltered.length > 0) allProperties = locFiltered
        }
      }
      if (maxPrice) {
        allProperties = allProperties.filter(p => (p.price || 0) <= parseInt(maxPrice))
      }

      // Sort: featured first, then newest
      allProperties.sort((a, b) => {
        if (a.is_featured && !b.is_featured) return -1
        if (!a.is_featured && b.is_featured) return 1
        return new Date(b.created_at || 0) - new Date(a.created_at || 0)
      })

      return handleCORS(NextResponse.json({ properties: allProperties.map(sanitizePublicProperty) }))
    }

    // GET /api/properties/[id] — Public single property detail
    if (route.match(/^\/properties\/[^/]+$/) && route !== '/properties/public' && method === 'GET') {
      const propertyId = path[1]
      const property = await db.collection('properties').findOne({ id: propertyId })

      if (!property || property.verification_status === 'rejected') {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const cleanProp = sanitizePublicProperty(property)
      const agent = await db.collection('users').findOne({ id: cleanProp.agent_id })
      cleanProp.agent_name = agent?.name || property.agent_name || 'PropertyPass Team'

      return handleCORS(NextResponse.json({ property: cleanProp }))
    }

    // POST /api/properties
    if (route === '/properties' && method === 'POST') {
      const user = await resolveUser(cookieStore, db)
      if (!user) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const { title, location, price, description, docs, photos, locality, size, property_type } = await safeJson(request)

      if (!title || !location || !price) {
        return handleCORS(NextResponse.json(
          { error: 'Title, location, and price are required' },
          { status: 400 }
        ))
      }

      const propertyId = uuidv4()
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
      const storedPhotos = await normalizePhotosForStorage(photos || [], 'properties')

      const property = {
        id: propertyId,
        agent_id: user.id,
        agent_name: user.name || user.agency_name || 'Agent',
        agent_phone: user.phone || '',
        agent_email: user.email || '',
        agent_agency: user.agency_name || '',
        added_by_role: 'agent',
        // Platform number enforced on all agent listings; agent cannot supply custom number
        owner_contact: PLATFORM_CONTACT_NUMBER,
        title,
        location,
        price: parseInt(price),
        description: description || '',
        property_type: (property_type || 'plot').toLowerCase(),
        docs: docs || [],
        photos: storedPhotos,
        locality: locality || '',
        size: size || '',
        verification_status: 'pending',
        is_published: true,
        qr_url: `${baseUrl}/verify/${propertyId}`,
        created_at: new Date(),
        updated_at: new Date(),
      }

      await db.collection('properties').insertOne(property)

      const { _id, ...cleanedProperty } = property
      return handleCORS(NextResponse.json({
        property: cleanedProperty,
        message: 'Property created successfully',
      }))
    }

    // POST /api/properties/[id]/upload-doc
    if (route.match(/^\/properties\/[^/]+\/upload-doc$/) && method === 'POST') {
      const user = await resolveUser(cookieStore, db)
      if (!user) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[1]
      const property = await db.collection('properties').findOne({ id: propertyId, agent_id: user.id })

      if (!property) {
        return handleCORS(NextResponse.json(
          { error: 'Property not found or unauthorized' },
          { status: 404 }
        ))
      }

      const { docType, fileName, fileData, fileUrl, fileSize, mimeType } = await safeJson(request)

      if (!docType || (!fileData && !fileUrl)) {
        return handleCORS(NextResponse.json(
          { error: 'Document type and file URL or data are required' },
          { status: 400 }
        ))
      }

      let resolvedFileUrl = fileUrl || fileData
      if (typeof resolvedFileUrl === 'string' && resolvedFileUrl.startsWith('data:')) {
        try {
          resolvedFileUrl = await uploadDataUrlToStorage(resolvedFileUrl, 'documents', fileName)
        } catch (err) {
          console.warn('[R2] Failed to offload doc data URL:', err.message)
        }
      }

      const updatedDocs = (property.docs || []).map((doc) => {
        if (doc.type === docType) {
          return {
            ...doc,
            uploaded: true,
            verified: false,
            flagged: false,
            fileName,
            fileUrl: resolvedFileUrl,
            fileData: resolvedFileUrl,
            fileSize,
            mimeType,
            uploadedAt: new Date(),
            uploadedBy: user.id,
          }
        }
        return doc
      })

      await db.collection('properties').updateOne(
        { id: propertyId },
        { $set: { docs: updatedDocs, verification_status: 'pending', updated_at: new Date() } }
      )

      return handleCORS(NextResponse.json({ success: true, message: 'Document uploaded successfully' }))
    }

    // GET /api/properties/[id]/public
    if (route.match(/^\/properties\/[^/]+\/public$/) && method === 'GET') {
      const propertyId = path[1]
      const property = await db.collection('properties').findOne({ id: propertyId })

      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const agent = await db.collection('users').findOne({ id: property.agent_id })
      const { password_hash, _id: _agentId, ...safeAgent } = agent || {}
      const { _id, agent_phone, agent_email, ...cleanedProperty } = property
      cleanedProperty.owner_contact = PLATFORM_CONTACT_NUMBER

      return handleCORS(NextResponse.json({
        property: withPublicPhotoUrls(cleanedProperty),
        agent: safeAgent && safeAgent.id
          ? { name: safeAgent.name, agency_name: safeAgent.agency_name || '', phone: PLATFORM_CONTACT_NUMBER }
          : { name: property.agent_name || 'PropertyPass Team', phone: PLATFORM_CONTACT_NUMBER },
      }))
    }

    // POST /api/properties/[id]/verify
    if (route.match(/^\/properties\/[^/]+\/verify$/) && method === 'POST') {
      const propertyId = path[1]
      const property = await db.collection('properties').findOne({ id: propertyId })

      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const verificationStatus = verifyProperty(property.docs)

      await db.collection('properties').updateOne(
        { id: propertyId },
        { $set: { verification_status: verificationStatus, updated_at: new Date() } }
      )

      return handleCORS(NextResponse.json({
        status: verificationStatus,
        message: `Property verification status: ${verificationStatus}`,
      }))
    }

    // ═══════ BUYER LEAD ROUTES ═══════════════════════════════════════════════

    // POST /api/buyer-leads
    if (route === '/buyer-leads' && method === 'POST') {
      const { fullName, mobile, whatsapp, email, sizeBudget, requirement, wantsSiteVisit, locality, property_id, property_title } = await safeJson(request)

      if (!fullName || !mobile || !sizeBudget) {
        return handleCORS(NextResponse.json(
          { error: 'Full name, mobile number, and plot size & budget are required' },
          { status: 400 }
        ))
      }

      const attribution = await resolvePropertyAndAgentAttribution(db, property_id)

      const lead = {
        id: uuidv4(),
        fullName,
        mobile,
        whatsapp: whatsapp || mobile,
        email: email || '',
        sizeBudget,
        requirement: requirement || '',
        wantsSiteVisit: wantsSiteVisit !== false,
        locality: locality || attribution?.property_locality || '',
        property_id: attribution?.property_id || property_id || '',
        property_title: attribution?.property_title || property_title || '',
        agent_id: attribution?.agent_id || '',
        agent_name: attribution?.agent_name || '',
        agent_phone: attribution?.agent_phone || '',
        agent_agency: attribution?.agent_agency || '',
        source: attribution?.property_title ? `Listing: ${attribution.property_title}` : 'Website Enquiry Form',
        status: 'new',
        created_at: new Date(),
      }

      await db.collection('buyer_leads').insertOne(lead)

      const { _id, ...cleanedLead } = lead
      return handleCORS(NextResponse.json({
        lead: cleanedLead,
        success: true,
        message: 'Lead submitted successfully',
      }))
    }

    // ═══════ ADMIN ROUTES ════════════════════════════════════════════════════

    // POST /api/admin/login
    if (route === '/admin/login' && method === 'POST') {
      const { email, password } = await safeJson(request)

      // Always run the hash check so a wrong email and a wrong password take the same time.
      const passwordOk = await verifyAdminPassword(typeof password === 'string' ? password : '', adminPasswordHash())
      if (email === ADMIN_EMAIL && passwordOk) {
        const token = await createAdminSession(db, ADMIN_EMAIL)
        cookieStore.set(ADMIN_SESSION_COOKIE, token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          maxAge: ADMIN_SESSION_TTL_SECONDS,
        })
        return handleCORS(NextResponse.json({ success: true, message: 'Admin logged in' }))
      }

      return handleCORS(NextResponse.json({ error: 'Invalid admin credentials' }, { status: 401 }))
    }

    // GET /api/admin/auth
    if (route === '/admin/auth' && method === 'GET') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Not authenticated' }, { status: 401 }))
      }
      return handleCORS(NextResponse.json({ authenticated: true }))
    }

    // POST /api/admin/logout
    if (route === '/admin/logout' && method === 'POST') {
      await destroyAdminSession(db, cookieStore.get(ADMIN_SESSION_COOKIE)?.value)
      cookieStore.delete(ADMIN_SESSION_COOKIE)
      return handleCORS(NextResponse.json({ success: true }))
    }

    // GET /api/admin/stats
    if (route === '/admin/stats' && method === 'GET') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const [totalAgents, totalProperties, pendingProperties, verifiedProperties, flaggedProperties, rejectedProperties, activeSubscriptions, totalBuyerLeads, totalWhatsAppLeads, totalBlogPosts] =
        await Promise.all([
          db.collection('users').countDocuments(),
          db.collection('properties').countDocuments(),
          db.collection('properties').countDocuments({ verification_status: 'pending' }),
          db.collection('properties').countDocuments({ verification_status: 'verified' }),
          db.collection('properties').countDocuments({ verification_status: 'flagged' }),
          db.collection('properties').countDocuments({ verification_status: 'rejected' }),
          db.collection('users').countDocuments({ subscription_status: 'active' }),
          db.collection('buyer_leads').countDocuments(),
          db.collection('whatsapp_leads').countDocuments(),
          db.collection('blog_posts').countDocuments(),
        ])

      return handleCORS(NextResponse.json({
        totalAgents,
        totalProperties,
        pendingProperties,
        verifiedProperties,
        flaggedProperties,
        rejectedProperties,
        activeSubscriptions,
        totalBuyerLeads,
        totalWhatsAppLeads,
        totalBlogPosts
      }))
    }

    // GET /api/admin/agents
    if (route === '/admin/agents' && method === 'GET') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const agents = await db.collection('users').find({}).sort({ created_at: -1 }).toArray()

      const agentsWithCounts = await Promise.all(
        agents.map(async (agent) => {
          const propertyCount = await db.collection('properties').countDocuments({ agent_id: agent.id })
          const { _id, password_hash, ...safeAgent } = agent
          return { ...safeAgent, property_count: propertyCount }
        })
      )

      return handleCORS(NextResponse.json({ agents: agentsWithCounts }))
    }

    // POST /api/admin/agents — Create agent ID & password directly from Admin Panel
    if (route === '/admin/agents' && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const { name, email, password, phone, agency_name, subscription_status } = await safeJson(request)
      const normalizedEmail = String(email || '').trim().toLowerCase()

      if (!name || !normalizedEmail || !password || !phone) {
        return handleCORS(NextResponse.json(
          { error: 'Agent name, email/ID, phone number, and password are required' },
          { status: 400 }
        ))
      }

      if (String(password).length < 6) {
        return handleCORS(NextResponse.json(
          { error: 'Password must be at least 6 characters' },
          { status: 400 }
        ))
      }

      const existingUser = await db.collection('users').findOne({ email: normalizedEmail })
      if (existingUser) {
        return handleCORS(NextResponse.json(
          { error: 'This email / login ID is already registered' },
          { status: 400 }
        ))
      }

      if (isSupabaseConfigured()) {
        const supabase = createSupabaseServer(cookieStore)
        const { error: sbErr } = await supabase.auth.signUp({
          email: normalizedEmail,
          password: String(password),
          options: { data: { name: String(name).trim(), phone: String(phone).trim() } },
        })
        if (sbErr) {
          return handleCORS(NextResponse.json({ error: sbErr.message }, { status: 400 }))
        }
      }

      const statusVal = ['trial', 'active', 'expired'].includes(subscription_status)
        ? subscription_status
        : 'active'

      const newAgent = {
        id: uuidv4(),
        email: normalizedEmail,
        password_hash: hashPassword(String(password)),
        name: String(name).trim(),
        phone: String(phone).trim(),
        agency_name: String(agency_name || '').trim(),
        subscription_status: statusVal,
        email_verified: true,
        created_by_admin: true,
        created_at: new Date(),
        updated_at: new Date(),
      }

      await db.collection('users').insertOne(newAgent)

      const { password_hash, _id, ...safeAgent } = newAgent
      return handleCORS(NextResponse.json({
        success: true,
        agent: { ...safeAgent, property_count: 0 },
        message: 'Agent ID & Password created successfully',
      }))
    }

    // POST /api/admin/agents/[id]/reset-password — Reset agent password from Admin Panel
    if (route.match(/^\/admin\/agents\/[^/]+\/reset-password$/) && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const agentId = path[2]
      const { password } = await safeJson(request)

      if (!password || String(password).length < 6) {
        return handleCORS(NextResponse.json(
          { error: 'Password must be at least 6 characters' },
          { status: 400 }
        ))
      }

      const agent = await db.collection('users').findOne({ id: agentId })
      if (!agent) {
        return handleCORS(NextResponse.json({ error: 'Agent not found' }, { status: 404 }))
      }

      await db.collection('users').updateOne(
        { id: agentId },
        { $set: { password_hash: hashPassword(String(password)), updated_at: new Date().toISOString() } }
      )

      return handleCORS(NextResponse.json({
        success: true,
        message: 'Agent password updated successfully',
      }))
    }

    // POST /api/admin/agents/[id]/activate
    if (route.match(/^\/admin\/agents\/[^/]+\/activate$/) && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const agentId = path[2]
      await db.collection('users').updateOne({ id: agentId }, { $set: { subscription_status: 'active' } })
      return handleCORS(NextResponse.json({ success: true }))
    }

    // POST /api/admin/agents/[id]/deactivate
    if (route.match(/^\/admin\/agents\/[^/]+\/deactivate$/) && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const agentId = path[2]
      await db.collection('users').updateOne({ id: agentId }, { $set: { subscription_status: 'expired' } })
      return handleCORS(NextResponse.json({ success: true }))
    }

    // POST /api/admin/agents/[id]/subscription — set subscription status
    if (route.match(/^\/admin\/agents\/[^/]+\/subscription$/) && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const agentId = path[2]
      const { subscription_status, subscription_expiry } = await safeJson(request)

      if (!['trial', 'active', 'expired'].includes(subscription_status)) {
        return handleCORS(NextResponse.json({ error: 'Invalid status. Must be trial, active, or expired' }, { status: 400 }))
      }

      const updateFields = { subscription_status, updated_at: new Date() }
      if (subscription_expiry) {
        updateFields.subscription_expiry = new Date(subscription_expiry)
      }
      if (subscription_status === 'active') {
        updateFields.subscription_activated_at = new Date()
      }

      await db.collection('users').updateOne({ id: agentId }, { $set: updateFields })
      return handleCORS(NextResponse.json({ success: true, message: `Agent subscription set to ${subscription_status}` }))
    }

    // DELETE /api/admin/agents/[id] — delete agent and all their data
    if (route.match(/^\/admin\/agents\/[^/]+$/) && method === 'DELETE') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const agentId = path[2]
      const agent = await db.collection('users').findOne({ id: agentId })
      if (!agent) {
        return handleCORS(NextResponse.json({ error: 'Agent not found' }, { status: 404 }))
      }

      // Cascade delete: properties, portfolio, portfolio_leads, flag_logs
      const deletedProperties = await db.collection('properties').deleteMany({ agent_id: agentId })
      await db.collection('portfolios').deleteMany({ agent_id: agentId })
      await db.collection('portfolio_leads').deleteMany({ agent_id: agentId })
      await db.collection('users').deleteOne({ id: agentId })

      return handleCORS(NextResponse.json({
        success: true,
        message: `Agent deleted along with ${deletedProperties.deletedCount} properties`,
      }))
    }

    // GET /api/admin/properties
    if (route === '/admin/properties' && method === 'GET') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      let properties = []
      try {
        properties = await db.collection('properties').find({}).sort({ created_at: -1 }).toArray()
      } catch (dbErr) {
        console.warn('MongoDB query failed in /admin/properties, using fallback store:', dbErr.message)
        const fallbackDb = createInMemoryDb()
        properties = await fallbackDb.collection('properties').find({}).sort({ created_at: -1 }).toArray()
      }

      const propertiesWithAgents = await Promise.all(
        properties.map(async (prop) => {
          let agent = null
          if (prop.agent_id && prop.agent_id !== 'admin') {
            try {
              agent = await db.collection('users').findOne({ id: prop.agent_id })
            } catch { }
          }
          const { _id, ...cleanProp } = prop
          return {
            ...cleanProp,
            agent_name: agent?.name || prop.agent_name || (prop.agent_id === 'admin' ? 'Admin' : 'Unknown'),
            agent_phone: agent?.phone || prop.agent_phone || '',
            agent_email: agent?.email || prop.agent_email || '',
            agent_agency: agent?.agency_name || prop.agent_agency || '',
          }
        })
      )

      return handleCORS(NextResponse.json({ properties: propertiesWithAgents }))
    }

    // POST /api/admin/properties — Direct Admin creation of plots & flats
    if (route === '/admin/properties' && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const body = await safeJson(request)
      const {
        title,
        property_type = 'plot',
        price,
        size = '',
        location,
        locality = '',
        description = '',
        bedrooms = '',
        bathrooms = '',
        vda_approval_number = '',
        verification_status = 'verified',
        is_published = true,
        is_featured = false,
        photos = [],
        docs = [],
        owner_contact = '',
      } = body

      if (!title || !location || !price) {
        return handleCORS(NextResponse.json(
          { error: 'Title, location, and price are required' },
          { status: 400 }
        ))
      }

      const propertyId = uuidv4()
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
      const rawPhotos = Array.isArray(photos) ? photos : (photos ? [photos] : [])
      const storedPhotos = await normalizePhotosForStorage(rawPhotos, 'properties')

      const newProperty = {
        id: propertyId,
        agent_id: 'admin',
        agent_name: 'Admin',
        title,
        property_type: property_type.toLowerCase(),
        price: parseInt(price),
        size,
        location,
        locality: locality.toLowerCase(),
        description,
        bedrooms,
        bathrooms,
        vda_approval_number,
        verification_status,
        is_published: Boolean(is_published),
        is_featured: Boolean(is_featured),
        photos: storedPhotos,
        docs: Array.isArray(docs) ? docs : [],
        owner_contact: owner_contact || PLATFORM_CONTACT_NUMBER,
        verified_by_admin: true,
        qr_url: `${baseUrl}/verify/${propertyId}`,
        created_at: new Date(),
        updated_at: new Date(),
      }

      await db.collection('properties').insertOne(newProperty)

      const { _id, ...cleanedProperty } = newProperty
      return handleCORS(NextResponse.json({
        property: cleanedProperty,
        message: 'Property created successfully by admin',
      }))
    }

    // PUT /api/admin/properties/[id] — Admin edit/update property
    if (route.match(/^\/admin\/properties\/[^/]+$/) && method === 'PUT') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const body = await safeJson(request)

      const property = await db.collection('properties').findOne({ id: propertyId })
      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const updateData = {
        updated_at: new Date()
      }

      if (body.title !== undefined) updateData.title = body.title
      if (body.property_type !== undefined) updateData.property_type = body.property_type.toLowerCase()
      if (body.price !== undefined) updateData.price = parseInt(body.price)
      if (body.size !== undefined) updateData.size = body.size
      if (body.location !== undefined) updateData.location = body.location
      if (body.locality !== undefined) updateData.locality = body.locality.toLowerCase()
      if (body.description !== undefined) updateData.description = body.description
      if (body.bedrooms !== undefined) updateData.bedrooms = body.bedrooms
      if (body.bathrooms !== undefined) updateData.bathrooms = body.bathrooms
      if (body.vda_approval_number !== undefined) updateData.vda_approval_number = body.vda_approval_number
      if (body.verification_status !== undefined) updateData.verification_status = body.verification_status
      if (body.is_published !== undefined) updateData.is_published = Boolean(body.is_published)
      if (body.is_featured !== undefined) updateData.is_featured = Boolean(body.is_featured)
      if (body.photos !== undefined) {
        const rawPhotos = Array.isArray(body.photos) ? body.photos : (body.photos ? [body.photos] : [])
        updateData.photos = await normalizePhotosForStorage(rawPhotos, 'properties')
      }
      if (body.docs !== undefined) updateData.docs = body.docs
      if (body.owner_contact !== undefined) updateData.owner_contact = body.owner_contact

      await db.collection('properties').updateOne(
        { id: propertyId },
        { $set: updateData }
      )

      const updatedProp = await db.collection('properties').findOne({ id: propertyId })
      const { _id, ...cleanUpdated } = updatedProp

      return handleCORS(NextResponse.json({
        property: cleanUpdated,
        message: 'Property updated successfully',
      }))
    }

    // GET /api/admin/properties/[id]
    if (route.match(/^\/admin\/properties\/[^/]+$/) && method === 'GET') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const property = await db.collection('properties').findOne({ id: propertyId })

      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const agent = (property.agent_id && property.agent_id !== 'admin')
        ? await db.collection('users').findOne({ id: property.agent_id })
        : null
      const { _id, ...cleanProp } = property

      return handleCORS(NextResponse.json({
        property: {
          ...cleanProp,
          agent_name: agent?.name || property.agent_name || (property.agent_id === 'admin' ? 'Admin' : 'Unknown'),
          agent_phone: agent?.phone || property.agent_phone || '',
          agent_email: agent?.email || property.agent_email || '',
          agent_agency: agent?.agency_name || property.agent_agency || '',
        },
      }))
    }

    // POST /api/admin/properties/[id]/verify
    if (route.match(/^\/admin\/properties\/[^/]+\/verify$/) && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const { status } = await safeJson(request)

      await db.collection('properties').updateOne(
        { id: propertyId },
        {
          $set: {
            verification_status: status,
            verified_by_admin: true,
            verified_at: new Date(),
            updated_at: new Date(),
          },
        }
      )

      return handleCORS(NextResponse.json({ success: true, status }))
    }

    // POST /api/admin/properties/[id]/verify-doc
    if (route.match(/^\/admin\/properties\/[^/]+\/verify-doc$/) && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const { docType, verified, flagged, flagReason, adminNotes } = await safeJson(request)

      const property = await db.collection('properties').findOne({ id: propertyId })
      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const updatedDocs = (property.docs || []).map((doc) => {
        if (doc.type === docType) {
          return {
            ...doc,
            verified: verified || false,
            flagged: flagged || false,
            flagReason: flagReason || null,
            adminNotes: adminNotes || doc.adminNotes || null,
            reviewedAt: new Date(),
            reviewedBy: 'admin',
          }
        }
        return doc
      })

      const verifiedDocsCount = updatedDocs.filter((d) => d.verified).length
      const flaggedDocsCount = updatedDocs.filter((d) => d.flagged).length

      let newStatus = property.verification_status
      if (flaggedDocsCount > 0) newStatus = 'flagged'
      else if (verifiedDocsCount >= 3) newStatus = 'verified'

      await db.collection('properties').updateOne(
        { id: propertyId },
        { $set: { docs: updatedDocs, verification_status: newStatus, updated_at: new Date() } }
      )

      return handleCORS(NextResponse.json({ success: true, verifiedDocsCount, flaggedDocsCount, newStatus }))
    }

    // POST /api/admin/properties/[id]/flag-doc
    if (route.match(/^\/admin\/properties\/[^/]+\/flag-doc$/) && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const { docType, flagReason, severity } = await safeJson(request)

      const property = await db.collection('properties').findOne({ id: propertyId })
      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const updatedDocs = (property.docs || []).map((doc) => {
        if (doc.type === docType) {
          return {
            ...doc,
            verified: false,
            flagged: true,
            flagReason,
            flagSeverity: severity || 'medium',
            flaggedAt: new Date(),
            flaggedBy: 'admin',
          }
        }
        return doc
      })

      await db.collection('flag_logs').insertOne({
        id: uuidv4(),
        propertyId,
        docType,
        flagReason,
        severity: severity || 'medium',
        flaggedAt: new Date(),
        flaggedBy: 'admin',
      })

      await db.collection('properties').updateOne(
        { id: propertyId },
        { $set: { docs: updatedDocs, verification_status: 'flagged', updated_at: new Date() } }
      )

      return handleCORS(NextResponse.json({ success: true, message: 'Document flagged' }))
    }

    // GET /api/admin/flagged-properties
    if (route === '/admin/flagged-properties' && method === 'GET') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const flaggedProperties = await db.collection('properties')
        .find({ verification_status: 'flagged' })
        .sort({ updated_at: -1 })
        .toArray()

      const propertiesWithAgents = await Promise.all(
        flaggedProperties.map(async (prop) => {
          const agent = (prop.agent_id && prop.agent_id !== 'admin')
            ? await db.collection('users').findOne({ id: prop.agent_id })
            : null
          const { _id, ...cleanProp } = prop
          const docsWithoutData = (cleanProp.docs || []).map(({ fileData, ...d }) => d)
          return {
            ...cleanProp,
            docs: docsWithoutData,
            agent_name: agent?.name || prop.agent_name || (prop.agent_id === 'admin' ? 'Admin' : 'Unknown'),
            agent_phone: agent?.phone || prop.agent_phone || '',
            agent_email: agent?.email || prop.agent_email || '',
            agent_agency: agent?.agency_name || prop.agent_agency || '',
          }
        })
      )

      return handleCORS(NextResponse.json({ properties: propertiesWithAgents }))
    }

    // GET /api/admin/buyer-leads
    if (route === '/admin/buyer-leads' && method === 'GET') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const leads = await db.collection('buyer_leads')
        .find({})
        .sort({ created_at: -1 })
        .limit(ADMIN_LEAD_LIST_LIMIT)
        .toArray()

      const format = request.nextUrl.searchParams.get('format')
      if (format === 'csv') {
        let csv = 'ID,Full Name,Mobile,WhatsApp,Email,Locality,Property Title,Agent Name,Agent Phone,Size & Budget,Requirement,Wants Site Visit,Status,Priority,Call Status,Next Follow-up,Tags,Admin Notes,Created At\n'
        leads.forEach(l => {
          const row = [
            `"${l.id || ''}"`,
            `"${(l.fullName || '').replace(/"/g, '""')}"`,
            `"${l.mobile || ''}"`,
            `"${l.whatsapp || ''}"`,
            `"${l.email || ''}"`,
            `"${(l.locality || '').replace(/"/g, '""')}"`,
            `"${(l.property_title || '').replace(/"/g, '""')}"`,
            `"${(l.agent_name || '').replace(/"/g, '""')}"`,
            `"${(l.agent_phone || '').replace(/"/g, '""')}"`,
            `"${(l.sizeBudget || '').replace(/"/g, '""')}"`,
            `"${(l.requirement || '').replace(/"/g, '""')}"`,
            `"${l.wantsSiteVisit ? 'Yes' : 'No'}"`,
            `"${l.status || 'new'}"`,
            `"${l.priority || 'warm'}"`,
            `"${l.call_status || 'pending'}"`,
            `"${l.follow_up_date || ''}"`,
            `"${(Array.isArray(l.tags) ? l.tags.join('; ') : '').replace(/"/g, '""')}"`,
            `"${(l.admin_notes || '').replace(/"/g, '""')}"`,
            `"${l.created_at || ''}"`
          ].join(',')
          csv += row + '\n'
        })

        return new NextResponse(csv, {
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': `attachment; filename=buyer_leads_${new Date().toISOString().slice(0, 10)}.csv`
          }
        })
      }

      const cleaned = leads.map(({ _id, ...rest }) => rest)
      return handleCORS(NextResponse.json({ leads: cleaned }))
    }

    // POST /api/admin/buyer-leads — create new buyer lead directly from admin panel
    if (route === '/admin/buyer-leads' && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const body = await safeJson(request)
      if (!body.fullName || !body.mobile) {
        return handleCORS(NextResponse.json({ error: 'Full name and mobile number are required' }, { status: 400 }))
      }

      const newLead = {
        id: uuidv4(),
        fullName: String(body.fullName).trim(),
        mobile: String(body.mobile).trim(),
        whatsapp: String(body.whatsapp || body.mobile).trim(),
        email: String(body.email || '').trim(),
        locality: body.locality || 'Shivpur',
        sizeBudget: body.sizeBudget || '₹30 Lakh – ₹50 Lakh',
        requirement: body.requirement || '',
        wantsSiteVisit: Boolean(body.wantsSiteVisit),
        status: body.status || 'new',
        priority: body.priority || 'warm',
        call_status: body.call_status || 'pending',
        follow_up_date: body.follow_up_date || '',
        admin_notes: body.admin_notes || '',
        tags: Array.isArray(body.tags) ? body.tags : [],
        call_logs: Array.isArray(body.call_logs) ? body.call_logs : [],
        source: 'Admin Direct Entry',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }

      await db.collection('buyer_leads').insertOne(newLead)
      const { _id, ...cleaned } = newLead
      return handleCORS(NextResponse.json({ success: true, lead: cleaned }))
    }

    // PUT /api/admin/buyer-leads/[id] — update buyer lead status, priority, notes & full details
    if (route.match(/^\/admin\/buyer-leads\/[^/]+$/) && method === 'PUT') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const leadId = path[2]
      const body = await safeJson(request)
      const updateData = {}
      if (body.status !== undefined) updateData.status = body.status
      if (body.admin_notes !== undefined) updateData.admin_notes = body.admin_notes
      if (body.priority !== undefined) updateData.priority = body.priority
      if (body.follow_up_date !== undefined) updateData.follow_up_date = body.follow_up_date
      if (body.call_status !== undefined) updateData.call_status = body.call_status
      if (body.last_called_at !== undefined) updateData.last_called_at = body.last_called_at
      if (body.tags !== undefined) updateData.tags = body.tags
      if (body.call_logs !== undefined) updateData.call_logs = body.call_logs
      if (body.fullName !== undefined) updateData.fullName = body.fullName
      if (body.mobile !== undefined) updateData.mobile = body.mobile
      if (body.whatsapp !== undefined) updateData.whatsapp = body.whatsapp
      if (body.email !== undefined) updateData.email = body.email
      if (body.locality !== undefined) updateData.locality = body.locality
      if (body.sizeBudget !== undefined) updateData.sizeBudget = body.sizeBudget
      if (body.requirement !== undefined) updateData.requirement = body.requirement
      if (body.wantsSiteVisit !== undefined) updateData.wantsSiteVisit = body.wantsSiteVisit
      if (body.admin_guidance !== undefined) updateData.admin_guidance = body.admin_guidance
      if (body.assigned_to !== undefined) updateData.assigned_to = body.assigned_to
      if (body.agent_id !== undefined) updateData.agent_id = body.agent_id
      if (body.agent_name !== undefined) updateData.agent_name = body.agent_name
      if (body.agent_phone !== undefined) updateData.agent_phone = body.agent_phone
      if (body.agent_agency !== undefined) updateData.agent_agency = body.agent_agency
      if (body.property_id !== undefined) updateData.property_id = body.property_id
      if (body.property_title !== undefined) updateData.property_title = body.property_title
      if (body.quoted_rate !== undefined) updateData.quoted_rate = body.quoted_rate
      updateData.updated_at = new Date().toISOString()

      const updateOp = { $set: updateData }
      if (body.new_call_log) {
        updateOp.$push = { call_logs: body.new_call_log }
      }

      await db.collection('buyer_leads').updateOne({ id: leadId }, updateOp)
      return handleCORS(NextResponse.json({ success: true, message: 'Lead updated successfully' }))
    }

    // DELETE /api/admin/buyer-leads/[id]
    if (route.match(/^\/admin\/buyer-leads\/[^/]+$/) && method === 'DELETE') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const leadId = path[2]
      await db.collection('buyer_leads').deleteOne({ id: leadId })
      return handleCORS(NextResponse.json({ success: true, message: 'Buyer lead deleted' }))
    }

    // DELETE /api/admin/properties/[id] — delete a property
    if (route.match(/^\/admin\/properties\/[^/]+$/) && method === 'DELETE') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const property = await db.collection('properties').findOne({ id: propertyId })
      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const urlsToDelete = [
        ...(Array.isArray(property.photos) ? property.photos : []),
        ...((property.docs || []).map((d) => d.fileUrl || d.fileData).filter(Boolean)),
      ]
      await deleteMediaUrlsFromStorage(urlsToDelete)

      await db.collection('properties').deleteOne({ id: propertyId })
      const flagLogsCol = db.collection('flag_logs')
      if (typeof flagLogsCol.deleteMany === 'function') {
        await flagLogsCol.deleteMany({ propertyId })
      }

      return handleCORS(NextResponse.json({ success: true, message: 'Property deleted' }))
    }

    // GET /api/admin/properties/[id]/doc/[docType]
    if (route.match(/^\/admin\/properties\/[^/]+\/doc\/[^/]+$/) && method === 'GET') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const propertyId = path[2]
      const docType = path[4]

      const property = await db.collection('properties').findOne({ id: propertyId })
      if (!property) {
        return handleCORS(NextResponse.json({ error: 'Property not found' }, { status: 404 }))
      }

      const doc = (property.docs || []).find((d) => d.type === docType)
      if (!doc || !doc.uploaded) {
        return handleCORS(NextResponse.json({ error: 'Document not found' }, { status: 404 }))
      }

      return handleCORS(NextResponse.json({
        document: {
          type: doc.type,
          name: doc.name,
          fileName: doc.fileName,
          fileUrl: doc.fileUrl || doc.fileData,
          fileData: doc.fileUrl || doc.fileData,
          fileSize: doc.fileSize,
          mimeType: doc.mimeType,
          uploadedAt: doc.uploadedAt,
          verified: doc.verified,
          flagged: doc.flagged,
          flagReason: doc.flagReason,
          adminNotes: doc.adminNotes,
        },
      }))
    }

    // ═══════ PORTFOLIO ROUTES ═════════════════════════════════════════════════

    // PUT /api/portfolio — Save / update agent portfolio
    if (route === '/portfolio' && method === 'PUT') {
      const user = await resolveUser(cookieStore, db)
      if (!user) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const {
        firm_name, specialties, bio, whatsapp, office_address,
        profile_photo, testimonials, happy_buyers, years_experience, slug
      } = await safeJson(request)

      // Validate slug if provided
      let finalSlug = slug?.toLowerCase().replace(/[^a-z0-9-]/g, '-') || ''
      if (finalSlug) {
        const existing = await db.collection('portfolios').findOne({
          slug: finalSlug,
          agent_id: { $ne: user.id }
        })
        if (existing) {
          return handleCORS(NextResponse.json({ error: 'This handle is already taken' }, { status: 400 }))
        }
      }

      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
      let storedProfilePhoto = profile_photo || ''
      if (typeof storedProfilePhoto === 'string' && storedProfilePhoto.startsWith('data:image/')) {
        try {
          storedProfilePhoto = await uploadDataUrlToStorage(storedProfilePhoto, 'profiles')
        } catch (err) {
          console.warn('[R2] Failed to offload profile photo:', err.message)
        }
      }

      const portfolioData = {
        agent_id: user.id,
        slug: finalSlug,
        firm_name: firm_name || '',
        specialties: specialties || '',
        bio: bio || '',
        whatsapp: whatsapp || user.phone || '',
        office_address: office_address || '',
        profile_photo: storedProfilePhoto,
        testimonials: testimonials || [],
        happy_buyers: parseInt(happy_buyers) || 0,
        years_experience: parseInt(years_experience) || 0,
        portfolio_url: `${baseUrl}/agent/${finalSlug || user.id}`,
        updated_at: new Date(),
      }

      await db.collection('portfolios').updateOne(
        { agent_id: user.id },
        { $set: portfolioData, $setOnInsert: { created_at: new Date() } },
        { upsert: true }
      )

      return handleCORS(NextResponse.json({
        portfolio: portfolioData,
        success: true,
        message: 'Portfolio saved successfully',
      }))
    }

    // GET /api/portfolio — Fetch current agent's portfolio
    if (route === '/portfolio' && method === 'GET') {
      const user = await resolveUser(cookieStore, db)
      if (!user) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const portfolio = await db.collection('portfolios').findOne({ agent_id: user.id })
      if (portfolio) {
        const { _id, ...cleaned } = portfolio
        return handleCORS(NextResponse.json({ portfolio: cleaned }))
      }

      return handleCORS(NextResponse.json({ portfolio: null }))
    }

    // GET /api/portfolio/[slug] — Public portfolio page data
    if (route.match(/^\/portfolio\/[^/]+$/) && method === 'GET') {
      const slugOrId = path[1]

      // Try find by slug first, then ID
      let portfolio = await db.collection('portfolios').findOne({ slug: slugOrId })
      if (!portfolio) {
        portfolio = await db.collection('portfolios').findOne({ agent_id: slugOrId })
      }

      if (!portfolio) {
        return handleCORS(NextResponse.json({ error: 'Portfolio not found' }, { status: 404 }))
      }

      const agentId = portfolio.agent_id
      const agent = await db.collection('users').findOne({ id: agentId })
      if (!agent) {
        return handleCORS(NextResponse.json({ error: 'Agent not found' }, { status: 404 }))
      }

      const properties = await db.collection('properties')
        .find({ agent_id: agentId, verification_status: 'verified' })
        .sort({ created_at: -1 })
        .toArray()

      const cleanedProperties = properties.map(({ _id, ...rest }) => withPublicPhotoUrls(rest))
      const { _id: _pId, ...cleanedPortfolio } = portfolio
      const { password_hash, _id: _aId, ...safeAgent } = agent

      return handleCORS(NextResponse.json({
        portfolio: cleanedPortfolio,
        agent: {
          name: safeAgent.name,
          phone: safeAgent.phone,
          email: safeAgent.email,
          agency_name: safeAgent.agency_name,
        },
        properties: cleanedProperties,
      }))
    }

    // POST /api/portfolio/leads — Callback request from public portfolio
    if (route === '/portfolio/leads' && method === 'POST') {
      const { name, phone, agent_id } = await safeJson(request)

      if (!name || !phone || !agent_id) {
        return handleCORS(NextResponse.json(
          { error: 'Name, phone, and agent ID are required' },
          { status: 400 }
        ))
      }

      const lead = {
        id: uuidv4(),
        name,
        phone,
        agent_id,
        source: 'portfolio',
        status: 'new',
        created_at: new Date(),
      }

      await db.collection('portfolio_leads').insertOne(lead)

      return handleCORS(NextResponse.json({
        success: true,
        message: 'Callback request submitted successfully',
      }))
    }

    // ═══════ BLOG ROUTES ══════════════════════════════════════════════════════

    // GET /api/blog/posts (Public listing)
    if (route === '/blog/posts' && method === 'GET') {
      const posts = await getBlogPosts()
      return handleCORS(NextResponse.json({ posts }))
    }

    // GET /api/blog/posts/[slug] (Public detail)
    if (route.match(/^\/blog\/posts\/[^/]+$/) && method === 'GET') {
      const slug = path[2]
      const post = await db.collection('blog_posts').findOne({ slug, status: 'published' })

      if (!post) {
        return handleCORS(NextResponse.json({ error: 'Post not found' }, { status: 404 }))
      }

      const { _id, ...cleaned } = post
      return handleCORS(NextResponse.json({ post: cleaned }))
    }

    // GET /api/admin/blog/posts (Admin only)
    if (route === '/admin/blog/posts' && method === 'GET') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const posts = await db.collection('blog_posts').find({}).sort({ created_at: -1 }).toArray()
      const cleaned = posts.map(({ _id, ...rest }) => rest)
      return handleCORS(NextResponse.json({ posts: cleaned }))
    }

    // POST /api/admin/blog/posts
    if (route === '/admin/blog/posts' && method === 'POST') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const { title, slug: providedSlug, excerpt, content, coverImage, category, tags, status } = await safeJson(request)

      if (!title || !content) {
        return handleCORS(NextResponse.json({ error: 'Title and content are required' }, { status: 400 }))
      }

      const id = uuidv4()
      const slugTarget = providedSlug && providedSlug.trim() !== '' ? providedSlug : title
      const slug = slugTarget.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

      let storedCoverImage = coverImage || ''
      if (typeof storedCoverImage === 'string' && storedCoverImage.startsWith('data:image/')) {
        try {
          storedCoverImage = await uploadDataUrlToStorage(storedCoverImage, 'blog')
        } catch (err) {
          console.warn('[R2] Failed to offload blog coverImage:', err.message)
        }
      }

      const post = {
        id,
        title,
        slug,
        excerpt: excerpt || '',
        content,
        coverImage: storedCoverImage,
        category: category || 'General',
        tags: tags || [],
        status: status || 'draft',
        author: 'PropertyPass Team',
        created_at: new Date(),
        updated_at: new Date(),
        published_at: status === 'published' ? new Date() : null
      }

      await db.collection('blog_posts').insertOne(post)
      const { _id, ...cleaned } = post
      return handleCORS(NextResponse.json({ post: cleaned, success: true }))
    }

    // PUT /api/admin/blog/posts/[id]
    if (route.match(/^\/admin\/blog\/posts\/[^/]+$/) && method === 'PUT') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const id = path[3]
      const updates = await safeJson(request)

      if (updates.slug && updates.slug.trim() !== '') {
        updates.slug = updates.slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      } else if (updates.title) {
        updates.slug = updates.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      }

      if (updates.status === 'published' && !updates.published_at) {
        updates.published_at = new Date()
      }

      if (typeof updates.coverImage === 'string' && updates.coverImage.startsWith('data:image/')) {
        try {
          updates.coverImage = await uploadDataUrlToStorage(updates.coverImage, 'blog')
        } catch (err) {
          console.warn('[R2] Failed to offload updated blog coverImage:', err.message)
        }
      }

      updates.updated_at = new Date()

      await db.collection('blog_posts').updateOne({ id }, { $set: updates })
      return handleCORS(NextResponse.json({ success: true }))
    }

    // DELETE /api/admin/blog/posts/[id]
    if (route.match(/^\/admin\/blog\/posts\/[^/]+$/) && method === 'DELETE') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const id = path[3]
      await db.collection('blog_posts').deleteOne({ id })
      return handleCORS(NextResponse.json({ success: true }))
    }

    // ═══════ WHATSAPP LEADS TELEMETRY & MANAGEMENT ══════════════════════════

    // POST /api/leads/whatsapp (Public click logging)
    if (route === '/leads/whatsapp' && method === 'POST') {
      const body = await safeJson(request)
      const targetPropertyId = body.property_id || body.metadata?.propertyId || ''
      const attribution = await resolvePropertyAndAgentAttribution(db, targetPropertyId)

      const lead = {
        id: uuidv4(),
        source_page: body.source_page || 'Website',
        intent_message: body.intent_message || 'WhatsApp Enquiry',
        locality: body.locality || attribution?.property_locality || 'General',
        phone: body.phone || 'Not Captured',
        visitor_name: body.visitor_name || '',
        property_id: attribution?.property_id || targetPropertyId || '',
        property_title: attribution?.property_title || body.metadata?.title || '',
        agent_id: attribution?.agent_id || '',
        agent_name: attribution?.agent_name || '',
        agent_phone: attribution?.agent_phone || '',
        agent_agency: attribution?.agent_agency || '',
        status: 'new',
        admin_notes: '',
        metadata: body.metadata || {},
        created_at: new Date().toISOString()
      }

      await db.collection('whatsapp_leads').insertOne(lead)
      const { _id, ...cleaned } = lead
      return handleCORS(NextResponse.json({ lead: cleaned, success: true }))
    }

    // GET /api/admin/whatsapp-leads (Admin lead monitoring)
    if (route === '/admin/whatsapp-leads' && method === 'GET') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const url = new URL(request.url)
      const sourceFilter = url.searchParams.get('source')
      const statusFilter = url.searchParams.get('status')
      const search = url.searchParams.get('search')
      const format = url.searchParams.get('format')

      // The D1 adapter returns only the newest 50 rows unless a limit is given,
      // which silently hid older leads from the admin list and its totals.
      let leads = await db.collection('whatsapp_leads').find({}).sort({ created_at: -1 }).limit(ADMIN_LEAD_LIST_LIMIT).toArray()

      // Filter in memory for maximum reliability
      if (sourceFilter && sourceFilter !== 'all') {
        leads = leads.filter(l => l.source_page?.toLowerCase().includes(sourceFilter.toLowerCase()))
      }
      if (statusFilter && statusFilter !== 'all') {
        leads = leads.filter(l => l.status === statusFilter)
      }
      if (search) {
        const q = search.toLowerCase()
        leads = leads.filter(l =>
          l.intent_message?.toLowerCase().includes(q) ||
          l.source_page?.toLowerCase().includes(q) ||
          l.locality?.toLowerCase().includes(q) ||
          l.property_title?.toLowerCase().includes(q) ||
          l.agent_name?.toLowerCase().includes(q) ||
          l.agent_phone?.toLowerCase().includes(q) ||
          l.phone?.toLowerCase().includes(q) ||
          l.admin_notes?.toLowerCase().includes(q)
        )
      }

      // If format=csv requested, generate CSV file download
      if (format === 'csv') {
        let csv = 'ID,Date,Source Page,Locality,Property Title,Agent Name,Agent Phone,Intent Message,Phone,Status,Admin Notes\n'
        leads.forEach(l => {
          const dateStr = new Date(l.created_at).toLocaleString('en-IN')
          const msg = `"${(l.intent_message || '').replace(/"/g, '""')}"`
          const notes = `"${(l.admin_notes || '').replace(/"/g, '""')}"`
          const propTitle = `"${(l.property_title || '').replace(/"/g, '""')}"`
          const agentName = `"${(l.agent_name || '').replace(/"/g, '""')}"`
          csv += `"${l.id}","${dateStr}","${l.source_page || ''}","${l.locality || ''}",${propTitle},${agentName},"${l.agent_phone || ''}",${msg},"${l.phone || ''}","${l.status || ''}",${notes}\n`
        })
        return new Response(csv, {
          headers: {
            'Content-Type': 'text/csv; charset=utf-8',
            'Content-Disposition': 'attachment; filename="propertypass_whatsapp_leads.csv"',
            'Access-Control-Allow-Origin': '*'
          }
        })
      }

      const cleanLeads = leads.map(({ _id, ...l }) => l)
      return handleCORS(NextResponse.json({ leads: cleanLeads, total: cleanLeads.length }))
    }

    // PUT /api/admin/whatsapp-leads/[id] (Update status & notes)
    if (route.match(/^\/admin\/whatsapp-leads\/[^/]+$/) && method === 'PUT') {
      const session = await getAdminSession(cookieStore, db)
      if (!session) {
        return handleCORS(NextResponse.json({ error: 'Unauthorized' }, { status: 401 }))
      }

      const id = path[2]
      const updates = await safeJson(request)
      updates.updated_at = new Date().toISOString()

      await db.collection('whatsapp_leads').updateOne({ id }, { $set: updates })
      return handleCORS(NextResponse.json({ success: true }))
    }

    // ═══════ ROOT ════════════════════════════════════════════════════════════
    if (route === '/' && method === 'GET') {
      return handleCORS(NextResponse.json({
        message: 'PropertyPass API',
        version: '1.0.0',
        status: 'running',
      }))
    }

    // ─── 404 ─────────────────────────────────────────────────────────────────
    return handleCORS(NextResponse.json({ error: `Route ${route} not found` }, { status: 404 }))

  } catch (error) {
    console.error('API Error:', error)
    return handleCORS(NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    ))
  }
}

// ─── Export all HTTP methods ─────────────────────────────────────────────────
export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute
