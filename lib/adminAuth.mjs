// Admin authentication helpers. Pure Web Crypto, so the same code runs on
// Cloudflare Workers, in Node and in scripts/hash-admin-password.mjs.
//
// The admin password is never stored: only a salted PBKDF2-SHA256 hash is,
// in the form "pbkdf2:<iterations>:<salt hex>:<hash hex>" (no "$", which
// .env loaders would try to expand).
//
// Admin sessions are random tokens. The browser cookie holds the token and the
// database holds only its SHA-256, so a session cannot be forged by editing
// the cookie and cannot be replayed from a database dump.

export const ADMIN_SESSION_COLLECTION = 'admin_sessions'
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 24
const DEFAULT_ITERATIONS = 10000

function toHex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

function fromHex(hex) {
  if (typeof hex !== 'string' || hex.length % 2 !== 0 || /[^0-9a-f]/i.test(hex)) return null
  const bytes = new Uint8Array(hex.length / 2)
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16)
  return bytes
}

async function derive(password, salt, iterations) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256)
  return new Uint8Array(bits)
}

function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i]
  return diff === 0
}

export async function hashAdminPassword(password, iterations = DEFAULT_ITERATIONS) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const hash = await derive(String(password), salt, iterations)
  return `pbkdf2:${iterations}:${toHex(salt)}:${toHex(hash)}`
}

export async function verifyAdminPassword(password, stored) {
  if (typeof password !== 'string' || !password || typeof stored !== 'string') return false
  const [scheme, iterText, saltHex, hashHex] = stored.split(':')
  const iterations = Number.parseInt(iterText, 10)
  const salt = fromHex(saltHex)
  const expected = fromHex(hashHex)
  if (scheme !== 'pbkdf2' || !Number.isInteger(iterations) || iterations < 1 || !salt || !expected) return false
  const actual = await derive(password, salt, iterations)
  return constantTimeEqual(actual, expected)
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return toHex(new Uint8Array(digest))
}

const TOKEN_PATTERN = /^[0-9a-f]{64}$/

// Creates a session row and returns the token to put in the cookie.
export async function createAdminSession(db, email) {
  const token = toHex(crypto.getRandomValues(new Uint8Array(32)))
  const now = Date.now()
  await db.collection(ADMIN_SESSION_COLLECTION).insertOne({
    id: await sha256Hex(token),
    email,
    created_at: new Date(now).toISOString(),
    expires_at: new Date(now + ADMIN_SESSION_TTL_SECONDS * 1000).toISOString(),
  })
  return token
}

// Returns { isAdmin, email, loginAt } for a valid, unexpired token; otherwise null.
export async function readAdminSession(db, token) {
  if (typeof token !== 'string' || !TOKEN_PATTERN.test(token)) return null
  const id = await sha256Hex(token)
  const row = await db.collection(ADMIN_SESSION_COLLECTION).findOne({ id })
  if (!row) return null
  if (!row.expires_at || Date.parse(row.expires_at) <= Date.now()) {
    await db.collection(ADMIN_SESSION_COLLECTION).deleteOne({ id }).catch(() => {})
    return null
  }
  return { isAdmin: true, email: row.email, loginAt: row.created_at }
}

export async function destroyAdminSession(db, token) {
  if (typeof token !== 'string' || !TOKEN_PATTERN.test(token)) return
  await db.collection(ADMIN_SESSION_COLLECTION).deleteOne({ id: await sha256Hex(token) }).catch(() => {})
}
