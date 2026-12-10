import { compressImage } from '@/lib/imageCompressor'

/**
 * Convert a base64 data URL (e.g. from compressImage) into a Blob for FormData upload.
 */
function dataUrlToBlob(dataUrl) {
  const [header, base64] = dataUrl.split(',')
  const mimeMatch = header.match(/data:([^;]+);/)
  const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg'
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new Blob([bytes], { type: mimeType })
}

/**
 * Upload an image or PDF File/Blob to Cloudflare R2 via /api/upload.
 * Automatically compresses raster images on the client first for fast uploads.
 * Returns the hosted media URL (e.g. "/api/media/properties/2026/12/uuid.jpg").
 */
export async function uploadMediaFile(
  file,
  { folder = 'properties', compress = true, maxWidth = 1200, maxHeight = 1200, quality = 0.8 } = {}
) {
  if (!file) throw new Error('No file provided')

  let payloadFile = file
  let fileName = file.name || 'upload.jpg'

  if (compress && file.type?.startsWith('image/') && file.type !== 'image/gif') {
    try {
      const compressed = await compressImage(file, maxWidth, maxHeight, quality)
      if (typeof compressed === 'string' && compressed.startsWith('data:image/')) {
        payloadFile = dataUrlToBlob(compressed)
        if (!fileName.toLowerCase().endsWith('.jpg') && !fileName.toLowerCase().endsWith('.jpeg')) {
          fileName = fileName.replace(/\.[^.]+$/, '') + '.jpg'
        }
      }
    } catch {
      // Fallback to original file if canvas compression fails
    }
  }

  const formData = new FormData()
  formData.append('file', payloadFile, fileName)
  formData.append('folder', folder)

  const res = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data?.url) {
    throw new Error(data?.error || `Upload failed (${res.status})`)
  }

  return data.url
}
