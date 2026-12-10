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
