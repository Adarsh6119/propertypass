'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
    ArrowLeft, Save, Copy, ExternalLink, Plus, Trash2, User, Camera,
    Building2, MapPin, Phone, MessageSquare, FileText, Star, Check, X
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function PortfolioSettingsPage() {
    const router = useRouter()
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [copied, setCopied] = useState(false)
    const [saveSuccess, setSaveSuccess] = useState(false)
    const [photoUploading, setPhotoUploading] = useState(false)

    // Form state
    const [firmName, setFirmName] = useState('')
    const [specialties, setSpecialties] = useState('')
    const [bio, setBio] = useState('')
    const [whatsapp, setWhatsapp] = useState('')
    const [officeAddress, setOfficeAddress] = useState('')
    const [profilePhoto, setProfilePhoto] = useState('')
    const [happyBuyers, setHappyBuyers] = useState('')
    const [yearsExperience, setYearsExperience] = useState('')
    const [testimonials, setTestimonials] = useState([{ name: '', text: '' }])
    const [slug, setSlug] = useState('')
    const [portfolioUrl, setPortfolioUrl] = useState('')

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        try {
            const authRes = await fetch('/api/auth/user')
            if (!authRes.ok) { router.push('/'); return }
            const authData = await authRes.json()
            if (!authData.user) { router.push('/'); return }
            setUser(authData.user)

            // Load existing portfolio
            const portfolioRes = await fetch('/api/portfolio')
            if (portfolioRes.ok) {
                const portfolioData = await portfolioRes.json()
                if (portfolioData.portfolio) {
                    const p = portfolioData.portfolio
                    setFirmName(p.firm_name || '')
                    setSpecialties(p.specialties || '')
                    setBio(p.bio || '')
                    setWhatsapp(p.whatsapp || '')
                    setOfficeAddress(p.office_address || '')
                    setProfilePhoto(p.profile_photo || '')
                    setHappyBuyers(p.happy_buyers?.toString() || '')
                    setYearsExperience(p.years_experience?.toString() || '')
                    setTestimonials(p.testimonials?.length ? p.testimonials : [{ name: '', text: '' }])
                    setSlug(p.slug || '')
                    setPortfolioUrl(p.portfolio_url || '')
                }
            }

            // Set default URL if not set
            if (!portfolioUrl) {
                const baseUrl = window.location.origin
                setPortfolioUrl(`${baseUrl}/agent/${authData.user.id}`)
            }
        } catch (err) {
            console.error('Failed to load:', err)
            router.push('/')
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async () => {
        setSaving(true)
        setSaveSuccess(false)
        try {
            const res = await fetch('/api/portfolio', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    firm_name: firmName,
                    specialties,
                    bio,
                    whatsapp,
                    office_address: officeAddress,
                    profile_photo: profilePhoto,
                    happy_buyers: happyBuyers,
                    years_experience: yearsExperience,
                    testimonials: testimonials.filter(t => t.name && t.text),
                    slug: slug,
                }),
            })

            if (res.ok) {
                const data = await res.json()
                setPortfolioUrl(data.portfolio?.portfolio_url || portfolioUrl)
                setSaveSuccess(true)
                setTimeout(() => setSaveSuccess(false), 3000)
            }
        } catch (err) {
            console.error('Save failed:', err)
        } finally {
            setSaving(false)
        }
    }

    const copyUrl = () => {
        navigator.clipboard.writeText(portfolioUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0]
        if (!file) return
        if (file.size > 2 * 1024 * 1024) {
            alert('Photo must be under 2MB')
            return
        }
        setPhotoUploading(true)
        const reader = new FileReader()
        reader.onloadend = () => {
            setProfilePhoto(reader.result)
            setPhotoUploading(false)
        }
        reader.onerror = () => setPhotoUploading(false)
        reader.readAsDataURL(file)
    }

    const removePhoto = () => {
        setProfilePhoto('')
    }

    const addTestimonial = () => {
        setTestimonials([...testimonials, { name: '', text: '' }])
    }

    const removeTestimonial = (index) => {
        setTestimonials(testimonials.filter((_, i) => i !== index))
    }

    const updateTestimonial = (index, field, value) => {
        const updated = [...testimonials]
        updated[index][field] = value
        setTestimonials(updated)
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
                {/* Back Button */}
                <Button
                    variant="ghost"
                    className="mb-6"
                    onClick={() => router.push('/dashboard')}
                >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Dashboard
                </Button>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Column: Form */}
                    <div className="flex-1 space-y-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">My Portfolio</h1>
                            <p className="text-gray-600 mt-1">Create your verified agent portfolio page to share with clients</p>
                        </div>

                        {/* Basic Info */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Building2 className="h-5 w-5 text-green-600" />
                                    Business Details
                                </CardTitle>
                                <CardDescription>Your firm and professional information</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Portfolio Handle (URL Name)</label>
                                    <div className="flex items-center">
                                        <span className="bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg px-3 py-2.5 text-sm text-gray-500">
                                            /agent/
                                        </span>
                                        <input
                                            type="text"
                                            value={slug}
                                            onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                                            placeholder="your-name"
                                            className="flex-1 rounded-r-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                                        />
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">Leave empty to use your ID. Only letters, numbers, and hyphens.</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Firm / Agency Name</label>
                                    <input
                                        type="text"
                                        value={firmName}
                                        onChange={(e) => setFirmName(e.target.value)}
                                        placeholder="e.g. Kashi Realtors"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Specialist Areas</label>
                                    <input
                                        type="text"
                                        value={specialties}
                                        onChange={(e) => setSpecialties(e.target.value)}
                                        placeholder="e.g. Lanka, Sigra, Sarnath"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Separate areas with commas</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">About You / Bio</label>
                                    <textarea
                                        value={bio}
                                        onChange={(e) => setBio(e.target.value)}
                                        placeholder="Tell potential clients about your experience and expertise..."
                                        rows={3}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none resize-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Profile Photo</label>
                                    {profilePhoto ? (
                                        <div className="flex items-center gap-4">
                                            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-green-500 flex-shrink-0">
                                                <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                                            </div>
                                            <div className="space-y-2">
                                                <p className="text-sm text-green-600 font-medium">✓ Photo uploaded</p>
                                                <Button variant="outline" size="sm" onClick={removePhoto} className="text-red-600 border-red-200 hover:bg-red-50">
                                                    <X className="h-3 w-3 mr-1" /> Remove
                                                </Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-green-400 hover:bg-green-50 transition-colors">
                                            {photoUploading ? (
                                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600" />
                                            ) : (
                                                <>
                                                    <Camera className="h-8 w-8 text-gray-400 mb-2" />
                                                    <span className="text-sm text-gray-500">Click to upload photo</span>
                                                    <span className="text-xs text-gray-400 mt-1">JPG, PNG — Max 2MB</span>
                                                </>
                                            )}
                                            <input
                                                type="file"
                                                accept="image/jpeg,image/png,image/webp"
                                                onChange={handlePhotoUpload}
                                                className="hidden"
                                            />
                                        </label>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Contact Info */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Phone className="h-5 w-5 text-green-600" />
                                    Contact Information
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
                                    <input
                                        type="tel"
                                        value={whatsapp}
                                        onChange={(e) => setWhatsapp(e.target.value)}
                                        placeholder="e.g. 919876543210"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                                    />
                                    <p className="text-xs text-gray-500 mt-1">Include country code without +</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Office Address</label>
                                    <input
                                        type="text"
                                        value={officeAddress}
                                        onChange={(e) => setOfficeAddress(e.target.value)}
                                        placeholder="Your office address in Varanasi"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Stats */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Star className="h-5 w-5 text-green-600" />
                                    Your Stats
                                </CardTitle>
                                <CardDescription>Numbers that build trust with clients</CardDescription>
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Happy Buyers</label>
                                    <input
                                        type="number"
                                        value={happyBuyers}
                                        onChange={(e) => setHappyBuyers(e.target.value)}
                                        placeholder="e.g. 120"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience</label>
                                    <input
                                        type="number"
                                        value={yearsExperience}
                                        onChange={(e) => setYearsExperience(e.target.value)}
                                        placeholder="e.g. 8"
                                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* Testimonials */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <MessageSquare className="h-5 w-5 text-green-600" />
                                    Client Testimonials
                                </CardTitle>
                                <CardDescription>Add reviews from your happy clients</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {testimonials.map((t, i) => (
                                    <div key={i} className="p-4 rounded-lg border border-gray-200 bg-gray-50 space-y-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-medium text-gray-700">Testimonial #{i + 1}</span>
                                            {testimonials.length > 1 && (
                                                <Button variant="ghost" size="sm" onClick={() => removeTestimonial(i)}>
                                                    <Trash2 className="h-4 w-4 text-red-500" />
                                                </Button>
                                            )}
                                        </div>
                                        <input
                                            type="text"
                                            value={t.name}
                                            onChange={(e) => updateTestimonial(i, 'name', e.target.value)}
                                            placeholder="Client Name (e.g. Rajesh Kumar, Lanka)"
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
                                        />
                                        <textarea
                                            value={t.text}
                                            onChange={(e) => updateTestimonial(i, 'text', e.target.value)}
                                            placeholder="What did they say about your service?"
                                            rows={2}
                                            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none resize-none"
                                        />
                                    </div>
                                ))}
                                <Button variant="outline" onClick={addTestimonial} className="w-full">
                                    <Plus className="h-4 w-4 mr-2" />
                                    Add Testimonial
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Save Button */}
                        <div className="flex gap-4">
                            <Button
                                className="bg-green-600 hover:bg-green-700 flex-1 py-6 text-lg"
                                onClick={handleSave}
                                disabled={saving}
                            >
                                {saving ? (
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                                ) : saveSuccess ? (
                                    <Check className="h-5 w-5 mr-2" />
                                ) : (
                                    <Save className="h-5 w-5 mr-2" />
                                )}
                                {saving ? 'Saving...' : saveSuccess ? 'Saved!' : 'Save Portfolio'}
                            </Button>
                        </div>
                    </div>

                    {/* Right Column: Preview & Link */}
                    <div className="lg:w-80 space-y-6">
                        <Card className="border-green-200 bg-green-50 sticky top-24">
                            <CardHeader>
                                <CardTitle className="text-green-800">Your Portfolio Link</CardTitle>
                                <CardDescription className="text-green-700">Share this with your clients</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <div className="p-3 bg-white rounded-lg border border-green-200 text-sm text-gray-700 break-all">
                                    {portfolioUrl || 'Save your portfolio to generate a link'}
                                </div>
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        className="flex-1 border-green-300 text-green-700 hover:bg-green-100"
                                        onClick={copyUrl}
                                        disabled={!portfolioUrl}
                                    >
                                        {copied ? <Check className="h-4 w-4 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
                                        {copied ? 'Copied!' : 'Copy'}
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="flex-1 border-green-300 text-green-700 hover:bg-green-100"
                                        onClick={() => window.open(portfolioUrl, '_blank')}
                                        disabled={!portfolioUrl}
                                    >
                                        <ExternalLink className="h-4 w-4 mr-1" />
                                        Preview
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm">💡 Tips</CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-gray-600 space-y-2">
                                <p>• Add a professional photo to build trust</p>
                                <p>• List 3-5 specialty areas you serve</p>
                                <p>• Client testimonials boost conversions by 40%</p>
                                <p>• Your verified properties will appear automatically</p>
                                <p>• Share your portfolio link on WhatsApp, business cards, etc.</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
