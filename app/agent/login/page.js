import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AuthRedirect from '@/components/AuthRedirect'
import HomeAuthSection from '@/components/HomeAuthSection'

export const metadata = {
  title: 'Agent Login & Property Registration | PropertyPass Varanasi',
  description:
    'Partner agent login portal on PropertyPass.in. Sign in or register to list your properties, upload verification documents, and receive qualified buyer leads.',
  alternates: {
    canonical: 'https://propertypass.in/agent/login',
  },
}

export default function AgentLoginPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <AuthRedirect />
      <Navbar />
      <main className="flex-1">
        <HomeAuthSection standalone />
      </main>
      <Footer />
    </div>
  )
}
