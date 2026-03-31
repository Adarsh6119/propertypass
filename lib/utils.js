import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Map of locality slugs to their best default image based on VDA Localities and Localities data
const LOCALITY_IMAGES = {
  pindra: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg",
  shivpur: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg",
  babatpur: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
  sarnath: "https://images.pexels.com/photos/161401/pexels-photo-161401.jpeg",
  "sigra-varanasi": "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
  "lanka-varanasi": "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
  "mahmoorganj-varanasi": "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg",
  "sunderpur-varanasi": "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg",
  // Generic high-quality fallback for unknown localities
  default: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg"
};

export function getDefaultPropertyImage(localitySlug) {
  if (!localitySlug) return LOCALITY_IMAGES.default;
  return LOCALITY_IMAGES[localitySlug.toLowerCase()] || LOCALITY_IMAGES.default;
}
