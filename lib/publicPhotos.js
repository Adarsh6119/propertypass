// Legacy properties still hold their photos as base64 data URLs inside the
// database row. Rendering those inline put ~3 MB of image data into every
// listing page's HTML (and again into the RSC payload). Public pages now get a
// small cacheable URL instead; /api/property-photo/[id]/[index] serves the bytes.

const DATA_URL_PREFIX = 'data:image/'

export function isInlinePhoto(value) {
  return typeof value === 'string' && value.trimStart().startsWith(DATA_URL_PREFIX)
}

// Cheap fingerprint so the URL changes whenever the stored photo changes,
// which lets the photo route send an immutable cache header.
function photoVersion(dataUrl) {
  let hash = 0
  const step = Math.max(1, Math.floor(dataUrl.length / 512))
  for (let i = 0; i < dataUrl.length; i += step) {
    hash = (hash * 31 + dataUrl.charCodeAt(i)) >>> 0
  }
  return `${dataUrl.length.toString(36)}${hash.toString(36)}`
}

export function toPublicPhotoUrl(propertyId, index, photo) {
  if (!isInlinePhoto(photo) || !propertyId) return photo
  return `/api/property-photo/${encodeURIComponent(String(propertyId))}/${index}?v=${photoVersion(photo)}`
}

export function withPublicPhotoUrls(prop) {
  if (!prop || !Array.isArray(prop.photos)) return prop
  return {
    ...prop,
    photos: prop.photos.map((photo, index) => toPublicPhotoUrl(prop.id, index, photo)),
  }
}
