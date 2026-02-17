import './globals.css'

export const metadata = {
  title: 'PropertyPass Varanasi - Verified Real Estate',
  description: 'Trusted property verification for Varanasi real estate agents and buyers',
  verification: {
    google: 'n-H6FOfw1_ULlkVcZQb5J5v42Nr3BrNjF6ZeGncsILo',
  },
  other: {
    'google-site-verification': 'n-H6FOfw1_ULlkVcZQb5J5v42Nr3BrNjF6ZeGncsILo',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}
