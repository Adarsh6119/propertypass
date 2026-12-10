'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Shield, Plus, QrCode, Eye, Printer, LogOut, Building2,
  MapPin, IndianRupee, CheckCircle2, Clock, AlertCircle, FileText,
  User, Phone, CreditCard
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ total: 0, verified: 0, pending: 0 })

  useEffect(() => {
    checkAuthAndLoad()
  }, [])

  const checkAuthAndLoad = async () => {
    try {
      // Check auth
      const authRes = await fetch('/api/auth/user')
      if (!authRes.ok) {
        router.push('/')
        return
      }
      const authData = await authRes.json()
      if (!authData.user) {
        router.push('/')
        return
      }
      setUser(authData.user)

      // Load properties
      const propRes = await fetch('/api/properties')
      if (propRes.ok) {
        const propData = await propRes.json()
        setProperties(propData.properties || [])

        // Calculate stats
        const verified = propData.properties?.filter(p => p.verification_status === 'verified').length || 0
        const pending = propData.properties?.filter(p => p.verification_status === 'pending').length || 0
        setStats({
          total: propData.properties?.length || 0,
          verified,
          pending
        })
      }
    } catch (err) {
      console.error('Failed to load:', err)
      router.push('/')
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    try {
      await fetch('/api/auth/signout', { method: 'POST' })
      router.push('/')
    } catch (err) {
      console.error('Sign out failed:', err)
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-green-500 text-white"><CheckCircle2 className="h-3 w-3 mr-1" />Verified</Badge>
      case 'pending':
        return <Badge className="bg-yellow-500 text-white"><Clock className="h-3 w-3 mr-1" />Pending</Badge>
      case 'rejected':
        return <Badge className="bg-red-500 text-white"><AlertCircle className="h-3 w-3 mr-1" />Rejected</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const formatPrice = (price) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
    if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
    return `₹${price?.toLocaleString('en-IN')}`
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-20">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Agent Partner Banner */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-2xl p-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-green-100">
              Partner Agent Portal • {user?.agency_name || 'Verified Partner'}
            </p>
            <h1 className="text-xl md:text-2xl font-bold mt-0.5">
              Welcome, {user?.name || 'Agent'}
            </h1>
            <p className="text-xs text-green-100 mt-1">
              Public listings display PropertyPass Desk (<span className="font-bold text-white">+91 8400565666</span>). All buyer leads for your listings are tracked to you and forwarded to <span className="font-bold text-white">{user?.phone || user?.email}</span>.
            </p>
          </div>
          <Button
            className="bg-white text-green-700 hover:bg-green-50 font-bold shrink-0"
            onClick={() => router.push('/add-property')}
          >
            <Plus className="h-4 w-4 mr-2" />
            Register New Property
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Properties</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <Building2 className="h-10 w-10 text-gray-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Verified</p>
                  <p className="text-3xl font-bold text-green-600">{stats.verified}</p>
                </div>
                <CheckCircle2 className="h-10 w-10 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
                </div>
                <Clock className="h-10 w-10 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-green-50 border-green-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700">Subscription</p>
                  <p className="text-lg font-bold text-green-800">
                    {user?.subscription_status === 'active' ? 'Active' : 'Trial'}
                  </p>
                </div>
                <CreditCard className="h-10 w-10 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Bar */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">My Properties</h2>
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="border-blue-200 text-blue-700 hover:bg-blue-50"
              onClick={() => router.push('/dashboard/portfolio')}
            >
              <FileText className="h-4 w-4 mr-2" />
              My Portfolio
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={() => router.push('/add-property')}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Property
            </Button>
          </div>
        </div>

        {/* Properties Grid */}
        {properties.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <Building2 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Properties Yet</h3>
              <p className="text-gray-500 mb-4">Start by adding your first property to get verified</p>
              <Button
                className="bg-green-600 hover:bg-green-700"
                onClick={() => router.push('/add-property')}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Property
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <Card key={property.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{property.title}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <MapPin className="h-4 w-4" />
                        {property.location}
                      </CardDescription>
                    </div>
                    {getStatusBadge(property.verification_status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Price</span>
                      <span className="text-xl font-bold text-green-600">
                        {formatPrice(property.price)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Documents</span>
                      <span className="font-medium">
                        {property.docs?.filter(d => d.uploaded).length || 0}/5 uploaded
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                      <span className="text-gray-500">Public Contact</span>
                      <span className="font-bold text-green-700">+91 8400565666</span>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => router.push(`/verify/${property.id}`)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      {property.verification_status === 'verified' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => router.push(`/print/${property.id}`)}
                        >
                          <Printer className="h-4 w-4 mr-1" />
                          Print QR
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
