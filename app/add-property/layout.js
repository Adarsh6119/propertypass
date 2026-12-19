// This page is a client component, so its metadata lives in this layout.
const pageUrl = 'https://propertypass.in/add-property'

export const metadata = {
  title: 'List Your Property in Varanasi — Get It Verified | PropertyPass',
  description: 'Agents and owners can list a plot, house or flat in Varanasi on PropertyPass and get it document-verified before it goes live to buyers.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'List Your Property in Varanasi | PropertyPass',
    description: 'Agents and owners can list a plot, house or flat in Varanasi on PropertyPass and get it document-verified before it goes live to buyers.',
    url: pageUrl,
    siteName: 'PropertyPass',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
}

export default function AddPropertyLayout({ children }) {
  return children
}
