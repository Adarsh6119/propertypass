// The portfolio page is a client component, so its canonical lives in this layout.
export async function generateMetadata({ params }) {
  const slug = params?.slug || ''
  return {
    title: 'Verified Property Agent in Varanasi | PropertyPass',
    description: 'Verified agent portfolio on PropertyPass — browse document-checked listings in Varanasi and request a callback.',
    alternates: { canonical: `https://propertypass.in/agent/${slug}` },
  }
}

export default function AgentPortfolioLayout({ children }) {
  return children
}
