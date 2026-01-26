'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Shield, QrCode, FileText, Building2, Users, ArrowRight, Mail, Lock, User, Phone } from 'lucide-react'

export default function HomePage() {
  const router = useRouter()
  const [authMode, setAuthMode] = useState('signin')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(true)
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  })

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/user')
      if (res.ok) {
        const data = await res.json()
        if (data.user) {
          setUser(data.user)
          router.push('/dashboard')
        }
      }
    } catch (err) {
      console.error('Auth check failed:', err)
    } finally {
      setCheckingAuth(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const endpoint = authMode === 'signin' ? '/api/auth/signin' : '/api/auth/signup'
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed')
      }

      router.push('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white">
        <div className="container mx-auto px-4 py-6">
          <nav className="flex justify-between items-center mb-12">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8" />
              <span className="text-2xl font-bold">PropertyPass</span>
              <Badge variant="secondary" className="bg-white/20 text-white ml-2">Varanasi</Badge>
            </div>
          </nav>

          <div className="grid lg:grid-cols-2 gap-12 items-center py-12">
            <div>
              <Badge className="bg-green-500 text-white mb-4">🏠 Trusted by 500+ Agents</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Verify Properties.
                <br />
                <span className="text-green-200">Build Trust.</span>
              </h1>
              <p className="text-xl text-green-100 mb-8">
                Give your property listings the green verified badge. Generate QR codes, 
                let buyers verify documents instantly, and close deals faster.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-300" />
                  <span>Document Verification</span>
                </div>
                <div className="flex items-center gap-2">
                  <QrCode className="h-5 w-5 text-green-300" />
                  <span>QR Code Stickers</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-green-300" />
                  <span>Instant Reports</span>
                </div>
              </div>
            </div>

            {/* Auth Card */}
            <Card className="bg-white text-gray-900 shadow-2xl">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">
                  {authMode === 'signin' ? 'Welcome Back' : 'Get Started'}
                </CardTitle>
                <CardDescription>
                  {authMode === 'signin' 
                    ? 'Sign in to manage your verified properties' 
                    : 'Create your agent account - ₹1499/month'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {authMode === 'signup' && (
                    <>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <Input
                          placeholder="Full Name"
                          className="pl-10"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          required
                        />
                      </div>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                        <Input
                          placeholder="Phone Number"
                          className="pl-10"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          required
                        />
                      </div>
                    </>
                  )}
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      type="email"
                      placeholder="Email Address"
                      className="pl-10"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      type="password"
                      placeholder="Password"
                      className="pl-10"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      required
                      minLength={6}
                    />
                  </div>

                  {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                      {error}
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    disabled={loading}
                  >
                    {loading ? 'Please wait...' : (authMode === 'signin' ? 'Sign In' : 'Create Account')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <button
                    type="button"
                    className="text-green-600 hover:underline text-sm"
                    onClick={() => {
                      setAuthMode(authMode === 'signin' ? 'signup' : 'signin')
                      setError('')
                    }}
                  >
                    {authMode === 'signin' 
                      ? "Don't have an account? Sign up" 
                      : 'Already have an account? Sign in'}
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge className="bg-green-100 text-green-700 mb-4">How It Works</Badge>
          <h2 className="text-3xl font-bold text-gray-900">Three Simple Steps</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center border-2 hover:border-green-500 transition-colors">
            <CardContent className="pt-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Upload Documents</h3>
              <p className="text-gray-600">
                Upload 5 key documents: Sale Deed, Tax Receipt, Encumbrance, Khata & RERA
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-2 hover:border-green-500 transition-colors">
            <CardContent className="pt-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Get Verified</h3>
              <p className="text-gray-600">
                Our system verifies documents and assigns a green verified badge
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-2 hover:border-green-500 transition-colors">
            <CardContent className="pt-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <QrCode className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Print & Share</h3>
              <p className="text-gray-600">
                Print QR stickers, paste on property boards. Buyers scan to verify!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-green-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-green-600">500+</div>
              <div className="text-gray-600">Verified Properties</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600">150+</div>
              <div className="text-gray-600">Trusted Agents</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600">₹50Cr+</div>
              <div className="text-gray-600">Property Value</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600">99%</div>
              <div className="text-gray-600">Trust Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-6 w-6" />
            <span className="text-xl font-bold">PropertyPass Varanasi</span>
          </div>
          <p className="text-gray-400">© 2025 PropertyPass. All rights reserved.</p>
          <p className="text-gray-500 text-sm mt-2">propertypass.in</p>
        </div>
      </footer>
    </div>
  )
}
