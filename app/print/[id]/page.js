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
                <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2"><Printer className="h-4 w-4" /> Print Instructions</h3>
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
            className="bg-white shadow-2xl rounded-lg overflow-hidden aspect-auto sm:aspect-[1/1.414] print:w-[210mm] print:h-[297mm] print:aspect-auto"
            style={{
              maxHeight: '297mm'
            }}
          >
            <div className="h-full flex flex-col p-4 sm:p-8 print:p-[40px]">
              {/* Header */}
              <div className="text-center border-b-4 print:border-b-[6px] border-green-500 pb-4 mb-4 sm:pb-6 sm:mb-6 print:pb-[30px] print:mb-[30px]">
                <div className="flex items-center justify-center gap-2 sm:gap-3 print:gap-[16px] mb-1 sm:mb-2 print:mb-[16px]">
                  <Shield className="h-8 w-8 sm:h-12 sm:w-12 print:h-[60px] print:w-[60px] text-green-600" />
                  <span className="text-3xl sm:text-4xl print:text-[48px] font-bold text-gray-900 leading-none">PropertyPass</span>
                </div>
                <Badge className="bg-green-500 text-white text-base sm:text-lg print:text-[24px] px-4 py-1 print:px-[24px] print:py-[8px]">VARANASI</Badge>
              </div>

              {/* Verified Badge */}
              <div className="text-center mb-4 sm:mb-6 print:mb-[40px]">
                <div className="inline-flex items-center justify-center flex-wrap gap-2 sm:gap-3 print:gap-[16px] bg-green-100 px-4 sm:px-8 print:px-[40px] py-2 sm:py-4 print:py-[24px] rounded-xl sm:rounded-2xl print:rounded-[32px] mx-auto max-w-full">
                  <CheckCircle2 className="h-6 w-6 sm:h-10 sm:w-10 print:h-[48px] print:w-[48px] text-green-600 flex-shrink-0" />
                  <span className="text-xl sm:text-3xl print:text-[36px] font-bold text-green-700 text-center leading-tight">VERIFIED PROPERTY</span>
                </div>
              </div>

              {/* Property Info */}
              <div className="text-center mb-4 sm:mb-6 print:mb-[40px]">
                <h2 className="text-xl sm:text-2xl print:text-[32px] font-bold text-gray-900 mb-1 sm:mb-2 print:mb-[16px]">{property.title}</h2>
                <div className="flex items-center justify-center gap-2 text-gray-600 print:mb-[24px]">
                  <MapPin className="h-4 w-4 sm:h-5 sm:w-5 print:h-[28px] print:w-[28px]" />
                  <span className="text-base sm:text-lg print:text-[24px]">{property.location}</span>
                </div>
                <div className="mt-2 sm:mt-4 print:mt-[32px]">
                  <span className="text-4xl sm:text-5xl lg:text-6xl print:text-[72px] font-black text-green-600 tracking-tight leading-none">
                    {formatPrice(property.price)}
                  </span>
                </div>
              </div>

              {/* QR Code */}
              <div className="flex-1 flex flex-col items-center justify-center min-h-0 print:min-h-auto">
                <div className="bg-white p-3 sm:p-6 print:p-[24px] rounded-2xl print:rounded-[32px] border-4 print:border-[8px] border-green-500 shadow-lg mx-auto inline-block">
                  {qrDataUrl && (
                    <img
                      src={qrDataUrl}
                      alt="Scan to Verify"
                      className="w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 print:w-[320px] print:h-[320px] object-contain mx-auto block"
                    />
                  )}
                </div>
                <div className="mt-2 sm:mt-4 print:mt-[32px] text-center w-full">
                  <p className="text-lg sm:text-xl print:text-[32px] font-bold text-gray-800 print:mb-[8px]">SCAN TO VERIFY</p>
                  <p className="text-gray-500 text-xs sm:text-sm print:text-[20px]">Point your phone camera at the QR code</p>
                </div>
              </div>

              {/* Footer */}
              <div className="text-center pt-4 sm:pt-6 print:pt-[32px] border-t-2 print:border-t-[4px] border-gray-200 mt-auto print:mt-auto">
                <p className="text-gray-600 text-sm sm:text-base print:text-[20px]">Documents Verified ✓ Agent Verified ✓</p>
                <p className="text-green-600 font-semibold mt-1 print:text-[24px]">propertypass.in</p>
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
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            width: 210mm !important;
            height: 297mm !important;
          }
          .no-print {
            display: none !important;
          }
          main {
            padding: 0 !important;
            margin: 0 !important;
          }
          main > div {
            max-width: none !important;
            width: 100% !important;
          }
          /* Force container to fit EXACTLY one page */
          .bg-white.shadow-2xl {
            box-shadow: none !important;
            width: 210mm !important;
            height: 297mm !important;
            max-height: none !important;
            page-break-after: avoid !important;
            page-break-before: avoid !important;
            page-break-inside: avoid !important;
            margin: 0 !important;
            border-radius: 0 !important;
          }
        }
      `}</style>
    </div>
  )
}
