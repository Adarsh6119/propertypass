/**
 * Utility to compress images on the client side using HTML5 Canvas.
 * Reduces raw camera photo sizes (5-15MB) down to ~30-60KB before uploading,
 * preventing HTTP 413 "Payload Too Large" errors and ensuring fast page load speeds.
 */

export async function compressImage(input, maxWidth = 800, maxHeight = 800, quality = 0.65) {
  if (!input) return input

  // If string URL (not base64 data URL), return as-is
  if (typeof input === 'string') {
    if (!input.startsWith('data:image/')) return input
    // If base64 string is already very small (< 50KB), return as-is
    if (input.length < 50000) return input
  }

  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'

    img.onload = () => {
      let width = img.width
      let height = img.height

      if (width > maxWidth || height > maxHeight) {
        if (width / height > maxWidth / maxHeight) {
          height = Math.round((height * maxWidth) / width)
          width = maxWidth
        } else {
          width = Math.round((width * maxHeight) / height)
          height = maxHeight
        }
      }

      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const ctx = canvas.getContext('2d')
      
      // Use smooth scaling
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, width, height)

      const compressedDataUrl = canvas.toDataURL('image/jpeg', quality)
      resolve(compressedDataUrl)
    }

    img.onerror = () => {
      // Fallback to original input if image fails to load in canvas
      resolve(input)
    }

    if (typeof input === 'string') {
      img.src = input
    } else if (typeof window !== 'undefined' && (input instanceof File || input instanceof Blob)) {
      const reader = new FileReader()
      reader.onload = (e) => {
        img.src = e.target.result
      }
      reader.onerror = () => resolve(input)
      reader.readAsDataURL(input)
    } else {
      resolve(input)
    }
  })
}

