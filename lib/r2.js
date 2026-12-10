// ─── Cloudflare R2 Media Storage Adapter (with In-Memory Local Dev Fallback) ───
import { v4 as uuidv4 } from 'uuid'

const ALLOWED_FOLDERS = new Set(['properties', 'documents', 'blog', 'profiles', 'misc'])

const MIME_TO_EXT = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
  'application/pdf': 'pdf',
}

export function sanitizeFolder(folder = 'misc') {
  const clean = String(folder || 'misc').toLowerCase().trim()
  return ALLOWED_FOLDERS.has(clean) ? clean : 'misc'
}

export function getExtensionFromMime(mimeType = '', fileName = '') {
  const normalized = String(mimeType).toLowerCase().split(';')[0].trim()
  if (MIME_TO_EXT[normalized]) return MIME_TO_EXT[normalized]

  const match = String(fileName).toLowerCase().match(/\.([a-z0-9]{2,5})$/)
  if (match && ['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif', 'pdf'].includes(match[1])) {
    return match[1] === 'jpeg' ? 'jpg' : match[1]
  }
  return 'bin'
}

export function buildMediaKey(folder, mimeType, fileName = '') {
  const safeFolder = sanitizeFolder(folder)
  const now = new Date()
  const year = now.getUTCFullYear()
  const month = String(now.getUTCMonth() + 1).padStart(2, '0')
  const ext = getExtensionFromMime(mimeType, fileName)
  return `${safeFolder}/${year}/${month}/${uuidv4()}.${ext}`
}

export function buildMediaUrl(key, publicUrlBase = '') {
  const cleanKey = String(key || '').replace(/^\/+/, '')
  const base = String(publicUrlBase || '').trim().replace(/\/+$/, '')
  if (base) {
    return `${base}/${cleanKey}`
  }
  return `/api/media/${cleanKey}`
}

export function extractMediaKeyFromUrl(url, publicUrlBase = '') {
  if (!url || typeof url !== 'string') return null
  const trimmed = url.trim()
  if (trimmed.startsWith('/api/media/')) {
    return trimmed.slice('/api/media/'.length)
  }
  const base = String(publicUrlBase || '').trim().replace(/\/+$/, '')
  if (base && trimmed.startsWith(`${base}/`)) {
    return trimmed.slice(base.length + 1)
  }
  return null
}

export function dataUrlToBytes(dataUrl) {
  if (!dataUrl || typeof dataUrl !== 'string') return null
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/)
  if (!match) return null

  const contentType = match[1].toLowerCase().trim()
  const base64 = match[2]
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return { bytes, contentType }
}

function getLocalMediaMap() {
  if (!globalThis.__localR2Store) {
    globalThis.__localR2Store = new Map()
  }
  return globalThis.__localR2Store
}

function bytesToBase64(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes)
  let binary = ''
  const chunkSize = 0x4000
  for (let i = 0; i < arr.length; i += chunkSize) {
    binary += String.fromCharCode(...arr.subarray(i, i + chunkSize))
  }
  return btoa(binary)
}

function base64ToBytes(base64) {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

let d1MediaTableEnsured = false
const D1_CHUNK_CHARS = 500000

async function ensureD1MediaTable(d1) {
  if (d1MediaTableEnsured) return
  try {
    await d1.prepare(`
      CREATE TABLE IF NOT EXISTS media_files (
        key TEXT NOT NULL,
        chunk_index INTEGER NOT NULL DEFAULT 0,
        content_type TEXT,
        cache_control TEXT,
        data_base64 TEXT NOT NULL,
        size INTEGER,
        etag TEXT,
        created_at TEXT,
        PRIMARY KEY (key, chunk_index)
      )
    `).run()
    d1MediaTableEnsured = true
  } catch {
    d1MediaTableEnsured = true
  }
}

export async function getMediaStorage() {
  let publicUrlBase = process.env.R2_PUBLIC_URL || process.env.NEXT_PUBLIC_R2_PUBLIC_URL || ''

  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare')
    const cfCtx = await getCloudflareContext({ async: true })
    if (cfCtx?.env?.R2_PUBLIC_URL) {
      publicUrlBase = cfCtx.env.R2_PUBLIC_URL
    }
    const bucket = cfCtx?.env?.MEDIA_BUCKET
    if (bucket) {
      return {
        engine: 'r2',
        publicUrlBase,
        put: async (key, data, { contentType = 'application/octet-stream', cacheControl } = {}) => {
          const isDoc = key.startsWith('documents/')
          const resolvedCache =
            cacheControl || (isDoc ? 'private, max-age=3600' : 'public, max-age=31536000, immutable')
          await bucket.put(key, data, {
            httpMetadata: {
              contentType,
              cacheControl: resolvedCache,
            },
          })
          return buildMediaUrl(key, publicUrlBase)
        },
        get: async (key) => {
          const obj = await bucket.get(key)
          if (!obj) return null
          return {
            body: obj.body,
            contentType: obj.httpMetadata?.contentType || 'application/octet-stream',
            cacheControl:
              obj.httpMetadata?.cacheControl ||
              (key.startsWith('documents/') ? 'private, max-age=3600' : 'public, max-age=31536000, immutable'),
            etag: obj.httpEtag || null,
            size: obj.size,
          }
        },
        delete: async (key) => {
          if (!key) return
          await bucket.delete(key)
        },
      }
    }

    // Persistent Cloudflare D1 media fallback when R2 bucket is not bound
    const d1 = cfCtx?.env?.DB
    if (d1) {
      return {
        engine: 'd1',
        publicUrlBase,
        put: async (key, data, { contentType = 'application/octet-stream', cacheControl } = {}) => {
          await ensureD1MediaTable(d1)
          const bytes = data instanceof Uint8Array ? data : new Uint8Array(data)
          const base64 = bytesToBase64(bytes)
          const isDoc = key.startsWith('documents/')
          const resolvedCache =
            cacheControl || (isDoc ? 'private, max-age=3600' : 'public, max-age=31536000, immutable')
          const etag = `"d1-${bytes.byteLength}"`
          const now = new Date().toISOString()

          await d1.prepare(`DELETE FROM media_files WHERE key = ?`).bind(key).run()

          const totalChunks = Math.max(1, Math.ceil(base64.length / D1_CHUNK_CHARS))
          for (let i = 0; i < totalChunks; i++) {
            const slice = base64.slice(i * D1_CHUNK_CHARS, (i + 1) * D1_CHUNK_CHARS)
            await d1.prepare(`
              INSERT INTO media_files (key, chunk_index, content_type, cache_control, data_base64, size, etag, created_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `).bind(key, i, contentType, resolvedCache, slice, bytes.byteLength, etag, now).run()
          }
          return buildMediaUrl(key, publicUrlBase)
        },
        get: async (key) => {
          await ensureD1MediaTable(d1)
          const { results } = await d1.prepare(
            `SELECT content_type, cache_control, data_base64, etag, size FROM media_files WHERE key = ? ORDER BY chunk_index ASC`
          ).bind(key).all()
          if (!results || results.length === 0) return null

          const first = results[0]
          const fullBase64 = results.map((r) => r.data_base64 || '').join('')
          const bytes = base64ToBytes(fullBase64)
          return {
            body: bytes,
            contentType: first.content_type || 'application/octet-stream',
            cacheControl:
              first.cache_control ||
              (key.startsWith('documents/') ? 'private, max-age=3600' : 'public, max-age=31536000, immutable'),
            etag: first.etag || null,
            size: first.size || bytes.byteLength,
          }
        },
        delete: async (key) => {
          if (!key) return
          await ensureD1MediaTable(d1)
          await d1.prepare(`DELETE FROM media_files WHERE key = ?`).bind(key).run()
        },
      }
    }
  } catch {
    // Not running inside Cloudflare OpenNext runtime
  }

  // Local dev fallback (in-memory store so /api/upload and /api/media/* behave identically)
  const store = getLocalMediaMap()
  return {
    engine: 'in-memory',
    publicUrlBase,
    put: async (key, data, { contentType = 'application/octet-stream', cacheControl } = {}) => {
      const bytes = data instanceof Uint8Array ? data : new Uint8Array(data)
      const isDoc = key.startsWith('documents/')
      store.set(key, {
        bytes,
        contentType,
        cacheControl:
          cacheControl || (isDoc ? 'private, max-age=3600' : 'public, max-age=31536000, immutable'),
        etag: `"local-${bytes.byteLength}"`,
        size: bytes.byteLength,
      })
      return buildMediaUrl(key, publicUrlBase)
    },
    get: async (key) => {
      const entry = store.get(key)
      if (!entry) return null
      return {
        body: entry.bytes,
        contentType: entry.contentType,
        cacheControl: entry.cacheControl,
        etag: entry.etag,
        size: entry.size,
      }
    },
    delete: async (key) => {
      if (!key) return
      store.delete(key)
    },
  }
}
