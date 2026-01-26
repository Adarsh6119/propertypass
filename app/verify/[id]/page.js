'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Shield, CheckCircle2, MapPin, IndianRupee, FileText, 
  Phone, MessageCircle, Building2, Clock, AlertCircle,
  ExternalLink, QrCode, User
} from 'lucide-react'

export default function VerifyPropertyPage() {
  const params = useParams()
  const [property, setProperty] = useState(null)
  const [agent, setAgent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (params.id) {
      loadProperty(params.id)
    }
  }, [params.id])

  const loadProperty = async (id) => {
    try {
      const res = await fetch(`/api/properties/${id}/public`)
      if (!res.ok) {
        throw new Error('Property not found')
      }
      const data = await res.json()
      setProperty(data.property)
      setAgent(data.agent)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (price) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
    if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
    return `₹${price?.toLocaleString('en-IN')}`
  }

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi, I'm interested in this verified property:\n\n` +
      `${property?.title}\n` +
      `Location: ${property?.location}\n` +
      `Price: ${formatPrice(property?.price)}\n\n` +
      `PropertyPass Verified ✅`
    )
    window.open(`https://wa.me/${agent?.phone?.replace(/\D/g, '')}?text=${message}`, '_blank')
  }

  const handleCall = () => {
    window.open(`tel:${agent?.phone}`, '_blank')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-green-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-green-600"></div>
      </div>
    )
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-8">
            <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Not Found</h2>
            <p className="text-gray-600 mb-4">
              This property listing may have been removed or the link is invalid.
            </p>
            <Button onClick={() => window.location.href = '/'}>Go to Home</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const isVerified = property.verification_status === 'verified'

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-center gap-2">
            <Shield className="h-6 w-6 text-green-600" />
            <span className="text-lg font-bold text-gray-900">PropertyPass</span>
            <Badge variant="secondary" className="text-xs">Varanasi</Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-lg">
        {/* Verification Badge - Hero */}
        <div className="text-center mb-6">
          {isVerified ? (
            <div className="inline-flex flex-col items-center">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-3 shadow-lg shadow-green-500/30 animate-pulse">
                <CheckCircle2 className="h-14 w-14 text-white" />
              </div>
              <Badge className="bg-green-500 text-white text-lg px-6 py-2 shadow-md">
                ✓ VERIFIED PROPERTY
              </Badge>
              <p className="text-green-700 mt-2 text-sm font-medium">
                This property has been verified by PropertyPass
              </p>
            </div>
          ) : (
            <div className="inline-flex flex-col items-center">
              <div className="w-24 h-24 bg-yellow-500 rounded-full flex items-center justify-center mb-3 shadow-lg">
                <Clock className="h-14 w-14 text-white" />
              </div>
              <Badge className="bg-yellow-500 text-white text-lg px-6 py-2">
                VERIFICATION PENDING
              </Badge>
              <p className="text-yellow-700 mt-2 text-sm">
                Documents are being reviewed
              </p>
            </div>
          )}
        </div>

        {/* Property Details Card */}
        <Card className="mb-4 border-2 border-green-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl flex items-center gap-2">
              <Building2 className="h-5 w-5 text-green-600" />
              {property.title}
            </CardTitle>
            <CardDescription className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {property.location}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-green-50 rounded-lg p-4 text-center mb-4">
              <p className="text-sm text-green-700 mb-1">Listed Price</p>
              <p className="text-3xl font-bold text-green-700">
                {formatPrice(property.price)}
              </p>
            </div>

            {property.description && (
              <p className="text-gray-600 text-sm mb-4">{property.description}</p>
            )}
          </CardContent>
        </Card>

        {/* Documents Verified Card */}
        <Card className="mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="h-5 w-5 text-green-600" />
              Verified Documents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {property.docs?.map((doc, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-3 p-2 rounded-lg ${
                    doc.uploaded ? 'bg-green-50' : 'bg-gray-50'
                  }`}
                >
                  {doc.uploaded ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                  ) : (
                    <div className="h-5 w-5 border-2 border-gray-300 rounded-full flex-shrink-0" />
                  )}
                  <span className={doc.uploaded ? 'text-green-800' : 'text-gray-500'}>
                    {doc.name}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 text-center">
              <Badge variant="secondary">
                {property.docs?.filter(d => d.uploaded).length || 0}/{property.docs?.length || 5} documents verified
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Agent Card */}
        {agent && (
          <Card className="mb-4 border-green-200 bg-green-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="h-5 w-5 text-green-600" />
                Listed By
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900">{agent.name}</p>
                  <p className="text-sm text-gray-600">Verified Agent</p>
                </div>
                <Badge className="bg-green-600 text-white">Trusted</Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {/* CTA Buttons */}
        <div className="space-y-3">
          <Button 
            className="w-full bg-green-600 hover:bg-green-700 h-14 text-lg shadow-lg"
            onClick={handleWhatsApp}
          >
            <MessageCircle className="h-6 w-6 mr-2" />
            Contact on WhatsApp
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full h-12 border-green-600 text-green-700 hover:bg-green-50"
            onClick={handleCall}
          >
            <Phone className="h-5 w-5 mr-2" />
            Call Agent
          </Button>
        </div>

        {/* Trust Footer */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
            <Shield className="h-4 w-4" />
            <span>Verified by PropertyPass Varanasi</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">propertypass.in</p>
        </div>
      </main>
    </div>
  )
}
