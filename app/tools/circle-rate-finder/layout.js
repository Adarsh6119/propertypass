// This page is a client component, so its metadata lives in this layout.
const pageUrl = 'https://propertypass.in/tools/circle-rate-finder'

export const metadata = {
  title: 'Varanasi Circle Rate Finder 2026 — Area-Wise Circle Rate List (240+ Localities) | PropertyPass',
  description: 'Search the 2026 government circle rate for any Varanasi locality — Sigra, Lanka, Shivpur, Sarnath, Babatpur and 240+ more. Residential and commercial rates by tehsil, free to use.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Varanasi Circle Rate Finder 2026 — Area-Wise List',
    description: 'Search the 2026 government circle rate for any Varanasi locality — Sigra, Lanka, Shivpur, Sarnath, Babatpur and 240+ more. Residential and commercial rates by tehsil, free to use.',
    url: pageUrl,
    siteName: 'PropertyPass',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
}

export default function CircleRateFinderLayout({ children }) {
  return children
}
