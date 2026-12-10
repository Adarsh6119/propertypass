'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { v4 as uuidv4 } from 'uuid'
import { localities } from '@/app/data/localities'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Shield, ArrowLeft, Upload, CheckCircle2, FileText,
  MapPin, IndianRupee, Building2, AlertCircle, Loader2, X, Eye,
  Image as ImageIcon, Ruler
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { uploadMediaFile } from '@/lib/mediaUpload'

const DOCUMENT_TYPES = [
  { id: 'sale_deed', name: 'Sale Deed', description: 'Original sale deed document', required: true },
  { id: 'property_tax', name: 'Property Tax Receipt', description: 'Latest property tax payment receipt', required: true },
  { id: 'encumbrance', name: 'Encumbrance Certificate', description: 'EC from sub-registrar office', required: true },
  { id: 'khata', name: 'Khata Certificate', description: 'Khata extract from municipal office', required: false },
  { id: 'rera', name: 'RERA Registration', description: 'RERA registration (if applicable)', required: false }
]

export default function AddPropertyPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [createdPropertyId, setCreatedPropertyId] = useState(null)
  const [uploadingDoc, setUploadingDoc] = useState(null)

  const [formData, setFormData] = useState({
    title: '',
    property_type: 'plot',
    location: '',
    price: '',
    description: '',
    locality: '',
    size: '',
    photos: []
  })

  const [documents, setDocuments] = useState(
    DOCUMENT_TYPES.map(doc => ({
      ...doc,
      uploaded: false,
      file: null,
      fileData: null,
      fileSize: null,
      mimeType: null
    }))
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

  const handleDocumentUpload = async (docId, e) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file
    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      setError(`File too large. Maximum size is 10MB`)
      return
    }

    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg']
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Only PDF, JPG, and PNG are allowed.')
      return
    }

    setUploadingDoc(docId)
    setError('')

    try {
      setDocuments(docs =>
        docs.map(doc =>
          doc.id === docId
            ? {
              ...doc,
              uploaded: true,
              file: file.name,
              rawFile: file,
              fileData: null,
              fileSize: file.size,
              mimeType: file.type
            }
            : doc
        )
      )
    } catch (err) {
      setError('Failed to process file')
    } finally {
      setUploadingDoc(null)
    }
  }

  const handlePhotoUpload = async (e) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    setLoading(true)
    setError('')

    try {
      const newPhotos = await Promise.all(
        files.map(async (file) => {
          if (!file.type.startsWith('image/')) {
            throw new Error(`File ${file.name} is not an image.`)
          }
          const mediaUrl = await uploadMediaFile(file, { folder: 'properties' })
          return {
            id: uuidv4(),
            name: file.name,
            data: mediaUrl,
            size: file.size,
            type: file.type
          }
        })
      )

      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, ...newPhotos]
      }))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
      e.target.value = ''
    }
  }

  const removePhoto = (photoId) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.filter(p => p.id !== photoId)
    }))
  }

  const removeDocument = (docId) => {
    setDocuments(docs =>
      docs.map(doc =>
        doc.id === docId
          ? { ...doc, uploaded: false, file: null, rawFile: null, fileData: null, fileSize: null, mimeType: null }
          : doc
      )
    )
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
      const requiredDocs = documents.filter(d => d.required && !d.uploaded)

      if (uploadedDocs.length < 3) {
        throw new Error('Please upload at least 3 documents for verification')
      }

      if (requiredDocs.length > 0) {
        throw new Error(`Please upload required documents: ${requiredDocs.map(d => d.name).join(', ')}`)
      }

      // Create property first
      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          property_type: formData.property_type,
          location: formData.location,
          price: parseInt(formData.price),
          description: formData.description,
          locality: formData.locality,
          size: formData.size,
          photos: formData.photos.map(p => p.data),
          docs: documents.map(d => ({
            type: d.id,
            name: d.name,
            uploaded: d.uploaded,
            verified: false,
            flagged: false
          }))
        })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create property')
      }

      const propertyId = data.property.id

      // Upload each document to R2 and attach URL to property
      for (const doc of uploadedDocs) {
        let fileUrl = doc.fileData
        if (doc.rawFile) {
          fileUrl = await uploadMediaFile(doc.rawFile, { folder: 'documents', compress: false })
        }
        const docRes = await fetch(`/api/properties/${propertyId}/upload-doc`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            docType: doc.id,
            fileName: doc.file,
            fileUrl,
            fileSize: doc.fileSize,
            mimeType: doc.mimeType
          })
        })
        if (!docRes.ok) {
          const docErr = await docRes.json().catch(() => ({}))
          throw new Error(docErr.error || `Failed to attach document: ${doc.name}`)
        }
      }

      setSuccess(true)
      setCreatedPropertyId(propertyId)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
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
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <div className="max-w-lg w-full text-center space-y-6">
          {/* Large Success Icon */}
          <div className="w-28 h-28 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-bounce">
            <CheckCircle2 className="h-16 w-16 text-green-600" />
          </div>

          {/* Main Message */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Thank you for submitting your documents!
          </h1>

          {/* Sub Messages */}
          <div className="space-y-3">
            <p className="text-lg text-gray-600">
              Our team will verify them.
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-6 py-4 inline-block">
              <p className="text-amber-800 font-semibold text-lg">
                ⏳ It will take up to 48 hours to approve.
              </p>
            </div>
            <p className="text-lg text-gray-600">
              You will get <span className="font-semibold text-green-700">email</span> + <span className="font-semibold text-green-700">WhatsApp</span> once approved.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="pt-4">
            <Button
              className="bg-green-600 hover:bg-green-700 h-14 px-10 text-lg"
              onClick={() => router.push('/dashboard')}
            >
              Go to Dashboard
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pt-20">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-3xl">
        {/* Official Listing Contact Policy Banner */}
        <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
          <Shield className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold text-green-900">
              Official Listing Contact Number: +91 8400565666 (PropertyPass Desk)
            </p>
            <p className="text-green-800 text-xs mt-1">
              Har listing par PropertyPass ka official number (+91 8400565666) hi show hoga. Aapko listing me apna personal number dalne ki zaroorat nahi hai — aapke Agent ID se sabhi buyer leads track hongi aur Admin aapko forward karega.
            </p>
          </div>
        </div>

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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <Label htmlFor="title">Property Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., VDA Approved Plot in Sigra"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="property_type">Property Type *</Label>
                  <select
                    id="property_type"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    value={formData.property_type}
                    onChange={(e) => setFormData({ ...formData, property_type: e.target.value })}
                  >
                    <option value="plot">Plot / Land</option>
                    <option value="flat">Flat / Apartment</option>
                    <option value="house">House / Villa</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="locality">Locality *</Label>
                  <select
                    id="locality"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={formData.locality}
                    onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                    required
                  >
                    <option value="">Select Locality</option>
                    {localities.map(loc => (
                      <option key={loc.slug} value={loc.slug}>
                        {loc.displayName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="size">Property Size (sq.ft) *</Label>
                  <div className="relative">
                    <Ruler className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="size"
                      className="pl-10"
                      placeholder="e.g., 1200"
                      value={formData.size}
                      onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="location">Full Address *</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="location"
                    className="pl-10"
                    placeholder="e.g., Sigra, Varanasi"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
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
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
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
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div>
                <Label>Property Photos (Max 5MB each)</Label>
                <div className="mt-2 grid grid-cols-2 md:grid-cols-4 gap-4">
                  {formData.photos.map((photo) => (
                    <div key={photo.id} className="relative group aspect-video bg-gray-100 rounded-lg overflow-hidden border">
                      <img src={photo.data} alt="Property" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  {formData.photos.length < 10 && (
                    <label className="aspect-video flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                      <ImageIcon className="h-8 w-8 text-gray-400" />
                      <span className="text-xs text-gray-500 mt-2 font-medium">Add Photos</span>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                      />
                    </label>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Documents Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-green-600" />
                Document Upload
              </CardTitle>
              <CardDescription>
                Upload property documents for verification. All documents will be manually reviewed by admin.
                <br />
                <span className="text-orange-600 font-medium">* Required documents must be uploaded</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className={`border-2 rounded-lg p-4 transition-colors ${doc.uploaded
                      ? 'border-green-500 bg-green-50'
                      : doc.required
                        ? 'border-orange-300 bg-orange-50'
                        : 'border-gray-200'
                      }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 flex-1">
                        {doc.uploaded ? (
                          <CheckCircle2 className="h-6 w-6 text-green-600 mt-0.5" />
                        ) : uploadingDoc === doc.id ? (
                          <Loader2 className="h-6 w-6 text-blue-600 animate-spin mt-0.5" />
                        ) : (
                          <div className={`h-6 w-6 border-2 rounded-full mt-0.5 ${doc.required ? 'border-orange-400' : 'border-gray-300'
                            }`} />
                        )}
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-gray-900">{doc.name}</p>
                            {doc.required && (
                              <Badge variant="outline" className="text-orange-600 border-orange-600 text-xs">Required</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-500">{doc.description}</p>

                          {doc.uploaded && doc.file && (
                            <div className="mt-2 flex items-center gap-2">
                              <Badge className="bg-green-100 text-green-700">
                                {doc.file}
                              </Badge>
                              <span className="text-xs text-gray-500">
                                {doc.fileSize && formatFileSize(doc.fileSize)}
                              </span>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 text-gray-400 hover:text-red-500"
                                onClick={() => removeDocument(doc.id)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          )}

                          {doc.uploaded && doc.fileData && doc.mimeType?.startsWith('image/') && (
                            <div className="mt-2">
                              <img
                                src={doc.fileData}
                                alt={doc.name}
                                className="max-w-[200px] max-h-[100px] object-contain rounded border"
                              />
                            </div>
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
                          disabled={uploadingDoc !== null}
                        />
                        <Button
                          type="button"
                          variant={doc.uploaded ? "outline" : "secondary"}
                          size="sm"
                          onClick={() => document.getElementById(`file-${doc.id}`).click()}
                          disabled={uploadingDoc !== null}
                        >
                          {uploadingDoc === doc.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <>
                              <Upload className="h-4 w-4 mr-2" />
                              {doc.uploaded ? 'Replace' : 'Upload'}
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Upload Guidelines:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Accepted formats: PDF, JPG, PNG</li>
                  <li>• Maximum file size: 10MB per document</li>
                  <li>• Ensure documents are clear and readable</li>
                  <li>• All pages of multi-page documents should be included</li>
                </ul>
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm">
                <Badge variant="secondary">
                  {documents.filter(d => d.uploaded).length}/5 documents uploaded
                </Badge>
                {documents.filter(d => d.uploaded).length >= 5 && (
                  <Badge className="bg-green-500 text-white">All documents uploaded!</Badge>
                )}
                {documents.filter(d => d.required && !d.uploaded).length > 0 && (
                  <Badge variant="outline" className="text-orange-600 border-orange-600">
                    {documents.filter(d => d.required && !d.uploaded).length} required docs missing
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg flex items-center gap-2">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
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
              disabled={loading || uploadingDoc !== null}
            >
              {loading ? (
                <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Submitting...</>
              ) : (
                <>Submit for Verification</>
              )}
            </Button>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  )
}
