import './globals.css'

export const metadata = {
  title: 'PropertyPass Varanasi - Verified Real Estate',
  description: 'Trusted property verification for Varanasi real estate agents and buyers',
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
