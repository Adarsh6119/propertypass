'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  CheckCircle2, ArrowRight, Mail, Lock, User, Phone,
  Building2, Loader2, KeyRound, RefreshCw
} from 'lucide-react'

export default function HomeAuthSection({ initialMode = 'signin', standalone = false }) {
  const router = useRouter()
  const [authMode, setAuthMode] = useState(initialMode)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // OTP States
  const [otpStep, setOtpStep] = useState('email') // 'email', 'otp', 'details'
  const [otpSent, setOtpSent] = useState(false)
  const [otpVerified, setOtpVerified] = useState(false)
  const [otp, setOtp] = useState('')
  const [resendTimer, setResendTimer] = useState(0)

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    agency_name: ''
  })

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
    setError('')
    setSuccess('')
  }

  return (
    <section id="auth-section" className={`${standalone ? 'pt-28 pb-20 min-h-screen flex items-center' : 'py-20'} bg-gradient-to-br from-green-600 via-green-700 to-emerald-800`}>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              <Building2 className="h-3.5 w-3.5" />
              Agent Partner Portal
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              {authMode === 'signin' ? 'Partner Login & Agent Portal' : 'Join PropertyPass Partner Network'}
            </h2>
            <p className="text-xl text-green-100 mb-8">
              {authMode === 'signin'
                ? 'Sign in to register & manage your verified property listings. All buyer calls route through PropertyPass (+91 8400565666) and leads are forwarded directly to you.'
                : 'Register as a partner agent, list your properties with document verification, and receive qualified buyer leads forwarded by our team.'}
            </p>
            <div className="space-y-4">
              {[
                'Register properties yourself — zero listing spam',
                'Official PropertyPass number (+91 8400565666) shown on every listing',
                'Your personal number stays private; Admin forwards verified leads to you'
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
                      type="text"
                      placeholder="Email Address or Agent ID"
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
                      placeholder="Your Mobile Number (private, for receiving leads)"
                      className="pl-10 h-12"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <p className="text-[11px] text-gray-500 -mt-2 pl-1">
                    Only visible to Admin for forwarding buyer leads. Public listings show +91 8400565666.
                  </p>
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
  )
}
