import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const LOCALITY_IMAGES = {
  pindra: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=75&w=800&auto=format&fit=crop",
  shivpur: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=75&w=800&auto=format&fit=crop",
  babatpur: "https://images.unsplash.com/photo-1500076656116-558758c991c1?q=75&w=800&auto=format&fit=crop",
  sarnath: "https://images.unsplash.com/photo-1592595896551-12b371d546d5?q=75&w=800&auto=format&fit=crop",
  harahua: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=75&w=800&auto=format&fit=crop",
  "sigra-varanasi": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=75&w=800&auto=format&fit=crop",
  "lanka-varanasi": "https://images.unsplash.com/photo-1524813686514-a57563d77965?q=75&w=800&auto=format&fit=crop",
  "mahmoorganj-varanasi": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=75&w=800&auto=format&fit=crop",
  "sunderpur-varanasi": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=75&w=800&auto=format&fit=crop",
  default: "https://images.unsplash.com/photo-1524813686514-a57563d77965?q=75&w=800&auto=format&fit=crop"
};

export function getDefaultPropertyImage(localitySlug) {
  if (!localitySlug) return LOCALITY_IMAGES.default;
  const clean = String(localitySlug).toLowerCase().replace('-varanasi', '').trim();
  return LOCALITY_IMAGES[clean] || LOCALITY_IMAGES[localitySlug.toLowerCase()] || LOCALITY_IMAGES.default;
}

