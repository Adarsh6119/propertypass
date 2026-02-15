'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  CheckCircle2, Shield, QrCode, FileText, Building2, Users, ArrowRight,
  Mail, Lock, User, Phone, Star, ChevronRight, Play, Smartphone,
  FileCheck, BadgeCheck, Clock, TrendingUp, Award, MessageCircle,
  IndianRupee, Zap, Eye, Printer, MapPin, Loader2, KeyRound, RefreshCw
} from 'lucide-react'

export default function HomePage() {
  const router = useRouter()
  const [authMode, setAuthMode] = useState('signin')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(true)
  const [activeFeature, setActiveFeature] = useState(0)

  // OTP States
  const [otpStep, setOtpStep] = useState('email') // 'email', 'otp', 'details'
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)
  const [otp, setOtp] = useState('')
  const [mockOtp, setMockOtp] = useState('')
  const [resendTimer, setResendTimer] = useState(0)

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    agency_name: ''
  })

  useEffect(() => {
    checkAuth()
  }, [])

  // Resend timer countdown
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendTimer])

  // Helper function for safe JSON parsing
  const safeParseJson = async (res) => {
    const text = await res.text()
    if (!text) return null
    try {
      return JSON.parse(text)
    } catch {
      return null
    }
  }

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/user')
      if (res.ok) {
        const data = await safeParseJson(res)
        if (data?.user) {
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

  const handleSendOtp = async () => {
    if (!formData.email) {
      setError('Please enter your email address')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email })
      })

      const data = await safeParseJson(res)
      if (!data) {
        throw new Error('Server returned an empty response. Please try again.')
      }

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send OTP')
      }

      setOtpSent(true)
      setOtpStep('otp')
      setResendTimer(60)

      // MOCKED: Show OTP for demo
      if (data._mockOtp) {
        setMockOtp(data._mockOtp)
      }

      setSuccess('OTP sent to your email!')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async () => {
    if (!otp || otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const res = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, otp })
      })

      const data = await safeParseJson(res)
      if (!data) {
        throw new Error('Server returned an empty response. Please try again.')
      }

      if (!res.ok) {
        throw new Error(data.error || 'OTP verification failed')
      }

      setOtpVerified(true)
      setOtpStep('details')
      setSuccess('Email verified! Complete your registration.')
      setMockOtp('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    if (resendTimer > 0) return

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/resend-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email })
      })

      const data = await safeParseJson(res)
      if (!data) {
        throw new Error('Server returned an empty response. Please try again.')
      }

      if (!res.ok) {
        throw new Error(data.error || 'Failed to resend OTP')
      }

      setResendTimer(60)
      setOtp('')

      if (data._mockOtp) {
        setMockOtp(data._mockOtp)
      }

      setSuccess('New OTP sent!')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()

    if (!formData.name || !formData.agency_name || !formData.phone || !formData.password) {
      setError('Please fill all fields')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await safeParseJson(res)
      if (!data) {
        throw new Error('Server returned an empty response. Please try again.')
      }

      if (!res.ok) {
        throw new Error(data.error || 'Signup failed')
      }

      router.push('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSignin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, password: formData.password })
      })

      const data = await safeParseJson(res)
      if (!data) {
        throw new Error('Server returned an empty response. Please try again.')
      }

      if (!res.ok) {
        throw new Error(data.error || 'Sign in failed')
      }

      router.push('/dashboard')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const resetSignup = () => {
    setOtpStep('email')
    setOtpSent(false)
    setOtpVerified(false)
    setOtp('')
    setMockOtp('')
    setError('')
    setSuccess('')
  }

  const features = [
    {
      icon: FileCheck,
      title: 'Document Verification',
      description: 'Upload 5 key legal documents - Sale Deed, Tax Receipt, EC, Khata & RERA. Our system validates and creates a trust score.',
      color: 'bg-green-500'
    },
    {
      icon: QrCode,
      title: 'QR Code Generation',
      description: 'Get a unique QR code for each property. Print A4 stickers to paste on property boards, gates, or windows.',
      color: 'bg-blue-500'
    },
    {
      icon: Smartphone,
      title: 'Instant Buyer Verification',
      description: 'Buyers scan the QR code and instantly see verified documents, property details, and agent contact.',
      color: 'bg-purple-500'
    },
    {
      icon: BadgeCheck,
      title: 'Green Verified Badge',
      description: 'Properties with 3+ verified documents get the prestigious green "VERIFIED" badge that builds instant trust.',
      color: 'bg-emerald-500'
    }
  ]

  const reviews = [
    {
      name: 'Rajesh Sharma',
      role: 'Senior Property Consultant',
      location: 'Lanka, Varanasi',
      rating: 5,
      text: 'PropertyPass has transformed my business! Buyers trust my listings now because they can verify documents instantly. My closures increased by 40% in just 2 months.',
      properties: 28,
      image: 'https://images.pexels.com/photos/8469935/pexels-photo-8469935.jpeg'
    },
    {
      name: 'Priya Gupta',
      role: 'Real Estate Agent',
      location: 'Sigra, Varanasi',
      rating: 5,
      text: 'The QR stickers are a game-changer! I put them on all my property boards. Serious buyers contact me directly after scanning. No more time-wasters!',
      properties: 15,
      image: 'https://images.pexels.com/photos/8469936/pexels-photo-8469936.jpeg'
    },
    {
      name: 'Amit Verma',
      role: 'Property Dealer',
      location: 'Cantonment, Varanasi',
      rating: 5,
      text: 'In Varanasi\'s competitive market, PropertyPass gives me an edge. The green verified badge makes my properties stand out. Best investment for my business!',
      properties: 42,
      image: 'https://images.pexels.com/photos/7578863/pexels-photo-7578863.jpeg'
    }
  ]

  const howItWorks = [
    {
      step: '01',
      title: 'Sign Up & Add Property',
      description: 'Create your agent account and add your property listing with basic details like location, price, and description.',
      icon: Building2
    },
    {
      step: '02',
      title: 'Upload Documents',
      description: 'Upload key documents - Sale Deed, Property Tax Receipt, Encumbrance Certificate, Khata, and RERA Registration.',
      icon: FileText
    },
    {
      step: '03',
      title: 'Get Verified Badge',
      description: 'Once 3+ documents are verified, your property gets the green "VERIFIED" badge that builds buyer trust.',
      icon: BadgeCheck
    },
    {
      step: '04',
      title: 'Print QR & Convert',
      description: 'Print A4 QR stickers, paste on property. Buyers scan, verify, and contact you directly via WhatsApp!',
      icon: QrCode
    }
  ]

  const stats = [
    { value: '500+', label: 'Properties Verified', icon: Building2 },
    { value: '150+', label: 'Trusted Agents', icon: Users },
    { value: '₹50Cr+', label: 'Property Value', icon: IndianRupee },
    { value: '40%', label: 'Faster Closures', icon: TrendingUp }
  ]

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-900">PropertyPass</span>
                <Badge variant="secondary" className="ml-2 text-xs">Varanasi</Badge>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-600 hover:text-green-600 transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-green-600 transition-colors">How It Works</a>
              <a href="#reviews" className="text-gray-600 hover:text-green-600 transition-colors">Reviews</a>
              <a href="#pricing" className="text-gray-600 hover:text-green-600 transition-colors">Pricing</a>
            </div>
            <Button className="bg-green-600 hover:bg-green-700" onClick={() => document.getElementById('auth-section').scrollIntoView({ behavior: 'smooth' })}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-green-100 text-green-700 px-4 py-2">
                🏆 #1 Property Verification Platform in Varanasi
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Verify Properties.
                <span className="block text-green-600">Build Trust.</span>
                <span className="block text-gray-700">Close Faster.</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Give your property listings the <span className="text-green-600 font-semibold">green verified badge</span>.
                Upload documents, generate QR codes, and let buyers verify authenticity instantly.
                Join 150+ agents already closing deals faster in Varanasi.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="bg-green-600 hover:bg-green-700 h-14 px-8 text-lg"
                  onClick={() => document.getElementById('auth-section').scrollIntoView({ behavior: 'smooth' })}
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-lg border-gray-300"
                  onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}
                >
                  <Play className="mr-2 h-5 w-5" />
                  See How It Works
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                      {['RS', 'PG', 'AV', 'SK'][i - 1]}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
                    <span className="ml-2 font-semibold">4.9/5</span>
                  </div>
                  <p className="text-sm text-gray-500">from 150+ happy agents</p>
                </div>
              </div>
            </div>

            {/* Hero Image/Visual */}
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-6 border">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                  <img
                    src="https://images.pexels.com/photos/8469931/pexels-photo-8469931.jpeg"
                    alt="Property Verification"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900">3BHK Premium Apartment</h3>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> Lanka, Varanasi
                    </p>
                  </div>
                  <Badge className="bg-green-500 text-white animate-pulse">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    VERIFIED
                  </Badge>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 z-20 animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <QrCode className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">QR Scan</p>
                    <p className="text-xs text-green-600">Instant Verify!</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 z-20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <FileCheck className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">5/5 Docs</p>
                    <p className="text-xs text-blue-600">All Verified</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-green-600">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon className="h-8 w-8 text-green-200 mx-auto mb-2" />
                <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-green-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <Badge className="bg-red-100 text-red-700 mb-4">The Problem</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Property Fraud is Real. Trust is Broken.
            </h2>
            <p className="text-xl text-gray-600">
              In Varanasi alone, property disputes account for 65% of civil cases.
              Buyers are skeptical, and genuine agents lose deals to fraud concerns.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: '😰', title: 'Buyer Skepticism', desc: 'Buyers hesitate to trust property listings without verification' },
              { icon: '📄', title: 'Document Chaos', desc: 'No easy way to showcase legal documents to potential buyers' },
              { icon: '⏰', title: 'Slow Closures', desc: 'Deals take months due to trust issues and verification delays' }
            ].map((item, i) => (
              <Card key={i} className="text-center border-2 border-red-100 bg-white">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution/Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-700 mb-4">The Solution</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              PropertyPass Makes Trust Visible
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Upload documents, get verified, share QR codes. It's that simple.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className={`p-6 rounded-2xl cursor-pointer transition-all ${activeFeature === i
                    ? 'bg-green-50 border-2 border-green-500 shadow-lg'
                    : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                    }`}
                  onClick={() => setActiveFeature(i)}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <feature.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                    <ChevronRight className={`h-5 w-5 text-gray-400 flex-shrink-0 transition-transform ${activeFeature === i ? 'rotate-90' : ''}`} />
                  </div>
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8">
                <img
                  src="https://images.pexels.com/photos/7103150/pexels-photo-7103150.jpeg"
                  alt="Property Verification Process"
                  className="rounded-2xl shadow-xl w-full"
                />
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-4">
                  <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Trust Score</p>
                    <p className="text-2xl font-bold text-green-600">98%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-green-500 text-white mb-4">How It Works</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Four Simple Steps to Verified Success
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              From signup to your first verified property in under 10 minutes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-bold text-green-500/20 absolute -top-4 left-0">{item.step}</div>
                <div className="pt-8">
                  <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-4">
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-8 w-8 text-green-500/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-700 mb-4">Agent Reviews</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Varanasi's Top Agents
            </h2>
            <p className="text-xl text-gray-600">
              See what our verified agents have to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <Card key={i} className="bg-white border-0 shadow-xl hover:shadow-2xl transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
                  <div className="flex items-center gap-4 pt-4 border-t">
                    <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-100">
                      <img
                        src={review.image}
                        alt={review.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{review.name}</p>
                      <p className="text-sm text-gray-500">{review.role}</p>
                      <p className="text-xs text-green-600 flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {review.location}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-600">{review.properties}</p>
                      <p className="text-xs text-gray-500">Properties</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <Badge className="bg-green-100 text-green-700 mb-4">Pricing Plans</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Verified Plots. Trusted Deals. Faster Closures.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the plan that matches your business size.
            </p>
          </div>

          {/* Launch Special Banner */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-300 rounded-2xl p-5 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400"></div>
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-2xl">🚀</span>
                <span className="font-bold text-amber-800 text-lg">Launch Special (First 50 Agents Only)</span>
              </div>
              <p className="text-amber-700 font-medium">
                → Pehle <span className="font-bold">2 plots FREE</span> + Pehle 3 months <span className="font-bold">₹499/month</span> only!
              </p>
            </div>
          </div>

          {/* Annual Toggle Note */}
          <div className="text-center mb-10">
            <Badge className="bg-emerald-100 text-emerald-700 text-sm px-4 py-1.5">💰 Save 25% with Annual Plans</Badge>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <Card className="border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl text-gray-900">Starter</CardTitle>
                <div className="flex items-end justify-center gap-1 mt-4">
                  <span className="text-5xl font-bold text-gray-900">₹599</span>
                  <span className="text-gray-500 mb-2">/month</span>
                </div>
                <CardDescription className="text-green-600 font-medium">First Plot Verification FREE</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {[
                    { text: 'Additional Plot Verification: ₹1,399', highlight: false },
                    { text: 'Unlimited Verified Plots', highlight: false },
                    { text: 'QR Code + Document Hosting', highlight: false },
                    { text: 'Basic Buyer Leads & Analytics', highlight: false },
                    { text: 'Email Support', highlight: false },
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500 text-center mb-1">Best For</p>
                  <p className="text-sm text-gray-700 text-center font-medium">New agents • 1–3 plots</p>
                </div>
                <Button
                  className="w-full mt-6 h-12 text-base bg-gray-900 hover:bg-gray-800"
                  onClick={() => document.getElementById('auth-section').scrollIntoView({ behavior: 'smooth' })}
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Growth Plan - Most Popular */}
            <Card className="border-2 border-green-500 shadow-2xl hover:shadow-3xl transition-shadow relative overflow-hidden scale-[1.03]">
              <div className="absolute top-0 right-0 bg-green-500 text-white px-4 py-1 text-sm font-medium rounded-bl-lg">
                MOST POPULAR
              </div>
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl text-gray-900">Growth</CardTitle>
                <div className="flex items-end justify-center gap-1 mt-4">
                  <span className="text-5xl font-bold text-gray-900">₹999</span>
                  <span className="text-gray-500 mb-2">/month</span>
                </div>
                <CardDescription className="text-green-600 font-medium">First Plot Verification FREE</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {[
                    { text: 'Additional Plot Verification: ₹1,099', highlight: false },
                    { text: 'Unlimited Verified Plots', highlight: false },
                    { text: 'QR Code + Document Hosting', highlight: false },
                    { text: 'Advanced Buyer Leads & Analytics', highlight: true },
                    { text: 'WhatsApp + Call Support', highlight: true },
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`h-5 w-5 flex-shrink-0 mt-0.5 ${feature.highlight ? 'text-green-600' : 'text-green-500'}`} />
                      <span className={`text-sm ${feature.highlight ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-green-100">
                  <p className="text-xs text-gray-500 text-center mb-1">Best For</p>
                  <p className="text-sm text-gray-700 text-center font-medium">Active agents • 4–12 plots</p>
                </div>
                <Button
                  className="w-full mt-6 h-12 text-base bg-green-600 hover:bg-green-700"
                  onClick={() => document.getElementById('auth-section').scrollIntoView({ behavior: 'smooth' })}
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-1 text-sm font-medium rounded-bl-lg">
                BEST VALUE
              </div>
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl text-gray-900">Pro</CardTitle>
                <div className="flex items-end justify-center gap-1 mt-4">
                  <span className="text-5xl font-bold text-gray-900">₹1,799</span>
                  <span className="text-gray-500 mb-2">/month</span>
                </div>
                <CardDescription className="text-green-600 font-medium">First Plot Verification FREE</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {[
                    { text: 'Additional Plot Verification: ₹899', highlight: false },
                    { text: 'Unlimited Verified Plots', highlight: false },
                    { text: 'QR Code + Document Hosting', highlight: false },
                    { text: 'Premium Buyer Leads & Analytics', highlight: true },
                    { text: 'Dedicated Manager Support', highlight: true },
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`h-5 w-5 flex-shrink-0 mt-0.5 ${feature.highlight ? 'text-purple-600' : 'text-green-500'}`} />
                      <span className={`text-sm ${feature.highlight ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500 text-center mb-1">Best For</p>
                  <p className="text-sm text-gray-700 text-center font-medium">Big agents & teams • 15+ plots</p>
                </div>
                <Button
                  className="w-full mt-6 h-12 text-base bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                  onClick={() => document.getElementById('auth-section').scrollIntoView({ behavior: 'smooth' })}
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Why Agents Love Property Pass */}
          <div className="max-w-3xl mx-auto mt-16">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Why Agents Love Property Pass</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: '✅', text: 'Har plot ek baar verify = Lifetime listed (jab tak subscription active hai)' },
                { icon: '🤝', text: 'Trust built before buyer meets you' },
                { icon: '⚡', text: '70–80% faster closures' },
                { icon: '📄', text: 'Zero document tension' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-green-50 rounded-xl p-4">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <span className="text-gray-700 text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Auth Section */}
      <section id="auth-section" className="py-20 bg-gradient-to-br from-green-600 via-green-700 to-emerald-800">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Build Trust with Your Buyers?
              </h2>
              <p className="text-xl text-green-100 mb-8">
                Join 150+ Varanasi agents who are already closing deals faster with PropertyPass verified listings.
              </p>
              <div className="space-y-4">
                {[
                  'Verified badge increases buyer trust by 73%',
                  'Agents report 40% faster deal closures',
                  'QR codes generate 5x more qualified leads'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-green-50">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Auth Card */}
            <Card className="bg-white shadow-2xl">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">
                  {authMode === 'signin'
                    ? 'Welcome Back'
                    : otpStep === 'email'
                      ? 'Create Your Account'
                      : otpStep === 'otp'
                        ? 'Verify Your Email'
                        : 'Complete Registration'}
                </CardTitle>
                <CardDescription>
                  {authMode === 'signin'
                    ? 'Sign in to manage your verified properties'
                    : otpStep === 'email'
                      ? 'Enter your email to get started'
                      : otpStep === 'otp'
                        ? 'Enter the 6-digit OTP sent to your email'
                        : 'Just a few more details to complete signup'}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Sign In Form */}
                {authMode === 'signin' && (
                  <form onSubmit={handleSignin} className="space-y-4">
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        type="email"
                        placeholder="Email Address"
                        className="pl-10 h-12"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        type="password"
                        placeholder="Password"
                        className="pl-10 h-12"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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
                      className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg"
                      disabled={loading}
                    >
                      {loading ? <><Loader2 className="h-5 w-5 animate-spin mr-2" />Please wait...</> : 'Sign In'}
                      {!loading && <ArrowRight className="ml-2 h-5 w-5" />}
                    </Button>
                  </form>
                )}

                {/* Sign Up - Step 1: Email */}
                {authMode === 'signup' && otpStep === 'email' && (
                  <div className="space-y-4">
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        type="email"
                        placeholder="Email Address"
                        className="pl-10 h-12"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    {error && (
                      <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                        {error}
                      </div>
                    )}

                    <Button
                      type="button"
                      className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg"
                      disabled={loading || !formData.email}
                      onClick={handleSendOtp}
                    >
                      {loading ? <><Loader2 className="h-5 w-5 animate-spin mr-2" />Sending OTP...</> : 'Send OTP'}
                      {!loading && <ArrowRight className="ml-2 h-5 w-5" />}
                    </Button>

                    <p className="text-xs text-gray-500 text-center">
                      We'll send a 6-digit code to verify your email
                    </p>
                  </div>
                )}

                {/* Sign Up - Step 2: OTP Verification */}
                {authMode === 'signup' && otpStep === 'otp' && (
                  <div className="space-y-4">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <KeyRound className="h-8 w-8 text-green-600" />
                      </div>
                      <p className="text-gray-600 text-sm">
                        OTP sent to <strong>{formData.email}</strong>
                      </p>
                    </div>

                    {/* MOCKED OTP Display */}
                    {mockOtp && (
                      <div className="bg-yellow-50 border border-yellow-300 p-3 rounded-lg text-center">
                        <p className="text-xs text-yellow-700 mb-1">⚠️ DEMO MODE - OTP shown here:</p>
                        <p className="text-2xl font-bold text-yellow-800 tracking-widest">{mockOtp}</p>
                      </div>
                    )}

                    <div className="relative">
                      <KeyRound className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Enter 6-digit OTP"
                        className="pl-10 h-12 text-center text-xl tracking-widest"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        maxLength={6}
                      />
                    </div>

                    {error && (
                      <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
                        {error}
                      </div>
                    )}

                    {success && (
                      <div className="bg-green-50 text-green-600 p-3 rounded-lg text-sm">
                        {success}
                      </div>
                    )}

                    <Button
                      type="button"
                      className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg"
                      disabled={loading || otp.length !== 6}
                      onClick={handleVerifyOtp}
                    >
                      {loading ? <><Loader2 className="h-5 w-5 animate-spin mr-2" />Verifying...</> : 'Verify OTP'}
                      {!loading && <CheckCircle2 className="ml-2 h-5 w-5" />}
                    </Button>

                    <div className="flex items-center justify-between text-sm">
                      <button
                        type="button"
                        className="text-gray-500 hover:text-gray-700"
                        onClick={resetSignup}
                      >
                        ← Change email
                      </button>
                      <button
                        type="button"
                        className={`flex items-center gap-1 ${resendTimer > 0 ? 'text-gray-400' : 'text-green-600 hover:text-green-700'}`}
                        onClick={handleResendOtp}
                        disabled={resendTimer > 0 || loading}
                      >
                        <RefreshCw className="h-4 w-4" />
                        {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Sign Up - Step 3: Complete Details */}
                {authMode === 'signup' && otpStep === 'details' && (
                  <form onSubmit={handleSignup} className="space-y-4">
                    <div className="bg-green-50 border border-green-200 p-3 rounded-lg flex items-center gap-2 mb-4">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="text-sm font-medium text-green-800">Email Verified!</p>
                        <p className="text-xs text-green-600">{formData.email}</p>
                      </div>
                    </div>

                    <div className="relative">
                      <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        placeholder="Full Name"
                        className="pl-10 h-12"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        placeholder="Agency Name"
                        className="pl-10 h-12"
                        value={formData.agency_name}
                        onChange={(e) => setFormData({ ...formData, agency_name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        placeholder="Phone Number"
                        className="pl-10 h-12"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <Input
                        type="password"
                        placeholder="Create Password"
                        className="pl-10 h-12"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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
                      className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg"
                      disabled={loading}
                    >
                      {loading ? <><Loader2 className="h-5 w-5 animate-spin mr-2" />Creating Account...</> : 'Create Account'}
                      {!loading && <ArrowRight className="ml-2 h-5 w-5" />}
                    </Button>
                  </form>
                )}

                <div className="mt-6 text-center">
                  <button
                    type="button"
                    className="text-green-600 hover:underline text-sm"
                    onClick={() => {
                      setAuthMode(authMode === 'signin' ? 'signup' : 'signin')
                      setError('')
                      setSuccess('')
                      resetSignup()
                    }}
                  >
                    {authMode === 'signin'
                      ? "Don't have an account? Sign up free"
                      : 'Already have an account? Sign in'}
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Your First Verified Property?
          </h2>
          <p className="text-gray-400 mb-8">
            Join PropertyPass today. No credit card required for 7-day trial.
          </p>
          <Button
            size="lg"
            className="bg-green-500 hover:bg-green-600 h-14 px-8 text-lg"
            onClick={() => document.getElementById('auth-section').scrollIntoView({ behavior: 'smooth' })}
          >
            Get Started Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold">PropertyPass</span>
              </div>
              <p className="text-gray-400 text-sm">
                Varanasi's #1 property verification platform for trusted real estate transactions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#features" className="hover:text-green-400">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-green-400">How It Works</a></li>
                <li><a href="#pricing" className="hover:text-green-400">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-green-400">About Us</a></li>
                <li><a href="#reviews" className="hover:text-green-400">Reviews</a></li>
                <li><a href="#" className="hover:text-green-400">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>support@propertypass.in</li>
                <li>+91 98765 43210</li>
                <li>Varanasi, UP, India</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">© 2025 PropertyPass. All rights reserved.</p>
            <p className="text-green-500 font-semibold">propertypass.in</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
