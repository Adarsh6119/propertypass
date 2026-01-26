'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  Shield, ArrowLeft, Upload, CheckCircle2, FileText, 
  MapPin, IndianRupee, Building2, AlertCircle, Loader2
} from 'lucide-react'

const DOCUMENT_TYPES = [
  { id: 'sale_deed', name: 'Sale Deed', description: 'Original sale deed document' },
  { id: 'property_tax', name: 'Property Tax Receipt', description: 'Latest property tax payment receipt' },
  { id: 'encumbrance', name: 'Encumbrance Certificate', description: 'EC from sub-registrar office' },
  { id: 'khata', name: 'Khata Certificate', description: 'Khata extract from municipal office' },
  { id: 'rera', name: 'RERA Registration', description: 'RERA registration (if applicable)' }
]

export default function AddPropertyPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [createdPropertyId, setCreatedPropertyId] = useState(null)
  
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    description: ''
  })
  
  const [documents, setDocuments] = useState(
    DOCUMENT_TYPES.map(doc => ({ ...doc, uploaded: false, file: null }))
  )

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/user')
      if (!res.ok) {
        router.push('/')
        return
      }
      const data = await res.json()
      if (!data.user) {
        router.push('/')
        return
      }
    } catch (err) {
      router.push('/')
    } finally {
      setChecking(false)
    }
  }

  const handleDocumentUpload = (docId, e) => {
    const file = e.target.files?.[0]
    if (file) {
      setDocuments(docs => 
        docs.map(doc => 
          doc.id === docId 
            ? { ...doc, uploaded: true, file: file.name }
            : doc
        )
      )
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Validate
      if (!formData.title || !formData.location || !formData.price) {
        throw new Error('Please fill all required fields')
      }

      const uploadedDocs = documents.filter(d => d.uploaded)
      if (uploadedDocs.length < 3) {
        throw new Error('Please upload at least 3 documents')
      }

      // Submit property
      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          location: formData.location,
          price: parseInt(formData.price),
          description: formData.description,
          docs: documents.map(d => ({
            type: d.id,
            name: d.name,
            uploaded: d.uploaded,
            file: d.file
          }))
        })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create property')
      }

      setSuccess(true)
      setCreatedPropertyId(data.property.id)

      // Verify the property
      await fetch(`/api/properties/${data.property.id}/verify`, {
        method: 'POST'
      })

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Property Added!</h2>
            <p className="text-gray-600 mb-6">
              Your property has been submitted for verification. 
              You'll receive the verified badge once documents are reviewed.
            </p>
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => router.push('/dashboard')}
              >
                Go to Dashboard
              </Button>
              <Button 
                className="flex-1 bg-green-600 hover:bg-green-700"
                onClick={() => router.push(`/verify/${createdPropertyId}`)}
              >
                View Property
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.push('/dashboard')}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-900">Add Property</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Property Details Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-green-600" />
                Property Details
              </CardTitle>
              <CardDescription>Enter the basic property information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Property Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., 3BHK Apartment in Sigra"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="location">Location *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="location"
                    className="pl-10"
                    placeholder="e.g., Sigra, Varanasi"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    required
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="price">Price (₹) *</Label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="price"
                    type="number"
                    className="pl-10"
                    placeholder="e.g., 5000000"
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Additional details about the property..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Documents Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-600" />
                Document Verification
              </CardTitle>
              <CardDescription>
                Upload at least 3 documents to get verified. More documents = higher trust score.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {documents.map((doc) => (
                  <div 
                    key={doc.id}
                    className={`border rounded-lg p-4 transition-colors ${
                      doc.uploaded ? 'border-green-500 bg-green-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {doc.uploaded ? (
                          <CheckCircle2 className="h-6 w-6 text-green-600" />
                        ) : (
                          <div className="h-6 w-6 border-2 border-gray-300 rounded-full" />
                        )}
                        <div>
                          <p className="font-medium text-gray-900">{doc.name}</p>
                          <p className="text-sm text-gray-500">{doc.description}</p>
                          {doc.file && (
                            <p className="text-xs text-green-600 mt-1">{doc.file}</p>
                          )}
                        </div>
                      </div>
                      <div>
                        <input
                          type="file"
                          id={`file-${doc.id}`}
                          className="hidden"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleDocumentUpload(doc.id, e)}
                        />
                        <Button
                          type="button"
                          variant={doc.uploaded ? "outline" : "secondary"}
                          size="sm"
                          onClick={() => document.getElementById(`file-${doc.id}`).click()}
                        >
                          <Upload className="h-4 w-4 mr-2" />
                          {doc.uploaded ? 'Replace' : 'Upload'}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 flex items-center gap-2 text-sm">
                <Badge variant="secondary">
                  {documents.filter(d => d.uploaded).length}/5 documents uploaded
                </Badge>
                {documents.filter(d => d.uploaded).length >= 5 && (
                  <Badge className="bg-green-500 text-white">All documents uploaded!</Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              {error}
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-4">
            <Button 
              type="button" 
              variant="outline" 
              className="flex-1"
              onClick={() => router.push('/dashboard')}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1 bg-green-600 hover:bg-green-700"
              disabled={loading}
            >
              {loading ? (
                <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Processing...</>
              ) : (
                <>Submit for Verification</>  
              )}
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}
