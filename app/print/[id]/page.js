'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Shield, CheckCircle2, Printer, ArrowLeft, QrCode,
  Download, MapPin, Building2
} from 'lucide-react'
import QRCode from 'qrcode'

export default function PrintQRPage() {
  const params = useParams()
  const router = useRouter()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [qrDataUrl, setQrDataUrl] = useState('')
  const printRef = useRef(null)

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

      // Generate QR code
      const verifyUrl = `${window.location.origin}/verify/${id}`
      const qrUrl = await QRCode.toDataURL(verifyUrl, {
        width: 400,
        margin: 2,
        color: {
          dark: '#166534',
          light: '#ffffff'
        }
      })
      setQrDataUrl(qrUrl)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handlePrint = () => {
    window.print()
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

  if (error || !property) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-8">
            <p className="text-red-500 mb-4">{error || 'Property not found'}</p>
            <Button onClick={() => router.push('/dashboard')}>Go to Dashboard</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header - No Print */}
      <header className="bg-white border-b shadow-sm no-print">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')}>
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div className="flex items-center gap-2">
                <Shield className="h-8 w-8 text-green-600" />
                <span className="text-2xl font-bold text-gray-900">Print QR Sticker</span>
              </div>
            </div>
            <Button className="bg-green-600 hover:bg-green-700" onClick={handlePrint}>
              <Printer className="h-4 w-4 mr-2" />
              Print A4 Sticker
            </Button>
          </div>
        </div>
      </header>

      {/* Print Preview */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-[210mm] mx-auto">
          {/* Instructions - No Print */}
          <div className="mb-6 no-print">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold text-gray-900 mb-2">🖨️ Print Instructions</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Use A4 size paper (recommended: glossy or sticker paper)</li>
                  <li>• Set print quality to "High" for best QR scan results</li>
                  <li>• Cut along the dotted border</li>
                  <li>• Paste on property boards, gates, or windows</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Printable Sticker */}
          <div
            ref={printRef}
            className="bg-white shadow-2xl rounded-lg overflow-hidden aspect-auto sm:aspect-[1/1.414] print:aspect-[1/1.414]"
            style={{
              maxHeight: '297mm'
            }}
          >
            <div className="h-full flex flex-col p-4 sm:p-8">
              {/* Header */}
              <div className="text-center border-b-4 border-green-500 pb-4 mb-4 sm:pb-6 sm:mb-6">
                <div className="flex items-center justify-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                  <Shield className="h-8 w-8 sm:h-12 sm:w-12 text-green-600" />
                  <span className="text-3xl sm:text-4xl font-bold text-gray-900">PropertyPass</span>
                </div>
                <Badge className="bg-green-500 text-white text-base sm:text-lg px-4 py-1">VARANASI</Badge>
              </div>

              {/* Verified Badge */}
              <div className="text-center mb-4 sm:mb-6">
                <div className="inline-flex items-center justify-center flex-wrap gap-2 sm:gap-3 bg-green-100 px-4 sm:px-8 py-2 sm:py-4 rounded-xl sm:rounded-2xl mx-auto max-w-full">
                  <CheckCircle2 className="h-6 w-6 sm:h-10 sm:w-10 text-green-600 flex-shrink-0" />
                  <span className="text-xl sm:text-3xl font-bold text-green-700 text-center">VERIFIED PROPERTY</span>
                </div>
              </div>

              {/* Property Info */}
              <div className="text-center mb-4 sm:mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">{property.title}</h2>
                <div className="flex items-center justify-center gap-2 text-gray-600">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="text-base sm:text-lg">{property.location}</span>
                </div>
                <div className="mt-2 sm:mt-4">
                  <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-green-600 tracking-tight">
                    {formatPrice(property.price)}
                  </span>
                </div>
              </div>

              {/* QR Code */}
              <div className="flex-1 flex flex-col items-center justify-center min-h-0">
                <div className="bg-white p-3 sm:p-6 rounded-2xl border-4 border-green-500 shadow-lg">
                  {qrDataUrl && (
                    <img
                      src={qrDataUrl}
                      alt="Scan to Verify"
                      className="w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 object-contain"
                    />
                  )}
                </div>
                <div className="mt-2 sm:mt-4 text-center">
                  <p className="text-lg sm:text-xl font-bold text-gray-800">📱 SCAN TO VERIFY</p>
                  <p className="text-gray-500 text-xs sm:text-sm">Point your phone camera at the QR code</p>
                </div>
              </div>

              {/* Footer */}
              <div className="text-center pt-4 sm:pt-6 border-t-2 border-gray-200 mt-auto">
                <p className="text-gray-600 text-sm sm:text-base">Documents Verified ✓ Agent Verified ✓</p>
                <p className="text-green-600 font-semibold mt-1">propertypass.in</p>
              </div>
            </div>
          </div>

          {/* Download Button - No Print */}
          <div className="mt-6 text-center no-print">
            <p className="text-gray-500 text-sm">
              Tip: For multiple copies, use your browser's print dialog to select number of copies
            </p>
          </div>
        </div>
      </main>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 0;
          }
          body {
            margin: 0;
            padding: 0;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .no-print {
            display: none !important;
          }
          main {
            padding: 0 !important;
            margin: 0 !important;
          }
          main > div {
            max-width: 100% !important;
          }
          /* Force container to fit EXACTLY one page */
          .bg-white.shadow-2xl {
            box-shadow: none !important;
            height: 100vh !important;
            max-height: 100vh !important;
            page-break-after: avoid;
            page-break-before: avoid;
            page-break-inside: avoid;
            margin: 0 !important;
            border-radius: 0 !important;
          }
          /* Adjust spacing for printing */
          .p-4 { padding: 1rem !important; }
          .p-8 { padding: 1.5rem !important; }
          .mb-6 { margin-bottom: 1rem !important; }
          .pb-6 { padding-bottom: 1rem !important; }
          .pt-6 { padding-top: 1rem !important; }
        }
      `}</style>
    </div>
  )
}
