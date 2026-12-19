// This page is a client component, so its metadata lives in this layout.
const pageUrl = 'https://propertypass.in/tools/document-checklist'

export const metadata = {
  title: 'Property Document Checklist Varanasi 2026 — Papers to Check Before Buying a Plot | PropertyPass',
  description: 'Free checklist of documents to verify before buying a plot in Varanasi: sale deed, khatauni, encumbrance certificate, VDA approval and more — by plot type and buying stage.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Property Document Checklist — Varanasi 2026',
    description: 'Free checklist of documents to verify before buying a plot in Varanasi: sale deed, khatauni, encumbrance certificate, VDA approval and more — by plot type and buying stage.',
    url: pageUrl,
    siteName: 'PropertyPass',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
}

export default function DocumentChecklistLayout({ children }) {
  return children
}
