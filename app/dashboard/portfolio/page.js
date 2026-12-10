'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
    ArrowLeft, Save, Copy, ExternalLink, Plus, Trash2, User, Camera,
    Building2, MapPin, Phone, MessageSquare, FileText, Star, Check, X,
    Globe, ShieldCheck, Sparkles, Layout
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { uploadMediaFile } from '@/lib/mediaUpload'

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

    const handlePhotoUpload = async (e) => {
        const file = e.target.files?.[0]
        if (!file) return
        if (file.size > 5 * 1024 * 1024) {
            alert('Photo must be under 5MB')
            return
        }
        setPhotoUploading(true)
        try {
            const url = await uploadMediaFile(file, { folder: 'profiles', maxWidth: 800, maxHeight: 800, quality: 0.85 })
            setProfilePhoto(url)
        } catch (err) {
            alert(err.message || 'Failed to upload photo')
        } finally {
            setPhotoUploading(false)
            e.target.value = ''
        }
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
            <div className="min-h-screen flex items-center justify-center bg-slate-950">
                <div className="flex flex-col items-center gap-4">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-500/20 border-t-emerald-500"></div>
                    <p className="text-emerald-500 font-medium animate-pulse">Loading Workspace...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 py-8 mt-20">
                <div className="max-w-6xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                        <div>
                            <Button
                                variant="ghost"
                                className="mb-4 text-emerald-500 hover:text-emerald-400 hover:bg-emerald-500/10 -ml-2"
                                onClick={() => router.push('/dashboard')}
                            >
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Back to Dashboard
                            </Button>
                            <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
                                <Globe className="h-10 w-10 text-emerald-500" />
                                Agent Portfolio
                            </h1>
                            <p className="text-slate-400 mt-2 text-lg">Build a premium, high-converting public profile in seconds.</p>
                        </div>

                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                className="border-slate-800 bg-slate-900/50 text-white hover:bg-slate-800 h-12 px-6 rounded-2xl"
                                onClick={() => window.open(portfolioUrl, '_blank')}
                                disabled={!portfolioUrl}
                            >
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Preview Site
                            </Button>
                            <Button
                                className="bg-emerald-500 hover:bg-emerald-600 h-12 px-8 rounded-2xl font-bold shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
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
                                {saving ? 'Saving...' : saveSuccess ? 'Saved Successfully' : 'Save Changes'}
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Editor Side */}
                        <div className="lg:col-span-8 space-y-8">

                            {/* Slug / Handle Section */}
                            <Card className="bg-slate-900 border-slate-800 rounded-[2rem] overflow-hidden">
                                <CardHeader className="border-b border-slate-800/50 pb-6">
                                    <CardTitle className="text-xl flex items-center gap-3 text-white">
                                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                            <Sparkles className="h-5 w-5 text-emerald-400" />
                                        </div>
                                        Personalize Your URL
                                    </CardTitle>
                                    <CardDescription className="text-slate-400">Choose a professional handle for your portfolio link.</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-8">
                                    <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800">
                                        <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3 ml-1">Your Portfolio Link</label>
                                        <div className="flex items-center gap-2 group">
                                            <div className="flex-1 flex items-center bg-slate-900 rounded-2xl border border-slate-800 transition-all focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 px-4 py-3">
                                                <span className="text-slate-500 font-medium select-none">propertypass.in/agent/</span>
                                                <input
                                                    type="text"
                                                    value={slug}
                                                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
                                                    placeholder="your-name"
                                                    className="flex-1 bg-transparent border-none outline-none text-emerald-400 font-bold ml-0.5 placeholder:text-slate-700"
                                                />
                                            </div>
                                            <Button
                                                variant="outline"
                                                className="h-14 w-14 rounded-2xl border-slate-800 bg-slate-900 text-slate-400 hover:text-emerald-500 hover:border-emerald-500 flex-shrink-0"
                                                onClick={copyUrl}
                                            >
                                                {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                                            </Button>
                                        </div>
                                        <p className="text-xs text-slate-500 mt-4 flex items-center gap-2">
                                            <Globe className="h-3 w-3" />
                                            Live URL will update automatically after you save.
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Identity Section */}
                            <Card className="bg-slate-900 border-slate-800 rounded-[2rem]">
                                <CardHeader className="border-b border-slate-800/50 pb-6">
                                    <CardTitle className="text-xl flex items-center gap-3 text-white">
                                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                                            <User className="h-5 w-5 text-blue-400" />
                                        </div>
                                        Public Identity
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-8 space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Firm / Agency Name</label>
                                                <input
                                                    type="text"
                                                    value={firmName}
                                                    onChange={(e) => setFirmName(e.target.value)}
                                                    placeholder="e.g. Kashi Realtors"
                                                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:border-emerald-500 outline-none transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Specialist Areas</label>
                                                <input
                                                    type="text"
                                                    value={specialties}
                                                    onChange={(e) => setSpecialties(e.target.value)}
                                                    placeholder="Lanka, Sigra, Sarnath"
                                                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:border-emerald-500 outline-none transition-all"
                                                />
                                                <p className="text-xs text-slate-500 mt-2 ml-1">Comma separated areas for SEO.</p>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-3 ml-1">Profile Photo</label>
                                            <div className="relative group w-full h-44 rounded-3xl overflow-hidden bg-slate-950 border-2 border-dashed border-slate-800 hover:border-emerald-500/50 transition-all flex items-center justify-center">
                                                {profilePhoto ? (
                                                    <div className="relative w-full h-full">
                                                        <img src={profilePhoto} alt="Profile" className="w-full h-full object-cover" />
                                                        <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                                                            <Button variant="destructive" size="sm" onClick={removePhoto} className="rounded-xl">
                                                                <Trash2 className="h-4 w-4 mr-2" /> Remove
                                                            </Button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                                                        {photoUploading ? (
                                                            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-500" />
                                                        ) : (
                                                            <>
                                                                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center mb-3">
                                                                    <Camera className="h-6 w-6 text-slate-500" />
                                                                </div>
                                                                <span className="text-sm text-slate-400 font-bold">Recommended: 800x800 px</span>
                                                                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                                                            </>
                                                        )}
                                                    </label>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Your Bio / Elevator Pitch</label>
                                        <textarea
                                            value={bio}
                                            onChange={(e) => setBio(e.target.value)}
                                            placeholder="Write a compelling description about your services and experience..."
                                            rows={4}
                                            className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:border-emerald-500 outline-none transition-all resize-none"
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Contact & Stats Section */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <Card className="bg-slate-900 border-slate-800 rounded-[2rem]">
                                    <CardHeader>
                                        <CardTitle className="text-xl flex items-center gap-3 text-white">
                                            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                                <Phone className="h-5 w-5 text-emerald-400" />
                                            </div>
                                            Contact Methods
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-5">
                                        <div>
                                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">WhatsApp Number</label>
                                            <input
                                                type="tel"
                                                value={whatsapp}
                                                onChange={(e) => setWhatsapp(e.target.value)}
                                                placeholder="919876543210"
                                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:border-emerald-500 outline-none transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Office Address</label>
                                            <input
                                                type="text"
                                                value={officeAddress}
                                                onChange={(e) => setOfficeAddress(e.target.value)}
                                                placeholder="Location in Varanasi"
                                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:border-emerald-500 outline-none transition-all"
                                            />
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="bg-slate-900 border-slate-800 rounded-[2rem]">
                                    <CardHeader>
                                        <CardTitle className="text-xl flex items-center gap-3 text-white">
                                            <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                                                <Star className="h-5 w-5 text-yellow-400" />
                                            </div>
                                            Trust Indicators
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-5">
                                        <div>
                                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Happy Buyers</label>
                                            <input
                                                type="number"
                                                value={happyBuyers}
                                                onChange={(e) => setHappyBuyers(e.target.value)}
                                                placeholder="Counting..."
                                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:border-emerald-500 outline-none transition-all"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2 ml-1">Years Experience</label>
                                            <input
                                                type="number"
                                                value={yearsExperience}
                                                onChange={(e) => setYearsExperience(e.target.value)}
                                                placeholder="Years..."
                                                className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:border-emerald-500 outline-none transition-all"
                                            />
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4 space-y-6">

                            {/* Live Status Card */}
                            <Card className="bg-slate-900 border-emerald-500/30 rounded-[2rem] overflow-hidden sticky top-32 group">
                                <div className="h-2 bg-emerald-500 group-hover:bg-emerald-400 transition-colors" />
                                <CardHeader className="pb-4">
                                    <CardTitle className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                        Portfolio Status
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex items-center gap-4">
                                        <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <ShieldCheck className="h-6 w-6 text-emerald-500" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-white">Identity Verified</p>
                                            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-0.5">PropertyPass Standard</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-400">Mobile Responsive</span>
                                            <Check className="h-4 w-4 text-emerald-500" />
                                        </div>
                                        <div className="flex justify-between items-center text-sm border-t border-slate-800 pt-4">
                                            <span className="text-slate-400">SEO Optimized</span>
                                            <Check className="h-4 w-4 text-emerald-500" />
                                        </div>
                                        <div className="flex justify-between items-center text-sm border-t border-slate-800 pt-4">
                                            <span className="text-slate-400">Direct WhatsApp</span>
                                            <Check className="h-4 w-4 text-emerald-500" />
                                        </div>
                                    </div>

                                    <Button
                                        className="w-full bg-slate-800 hover:bg-slate-700 text-white rounded-2xl h-14 font-black flex items-center justify-center gap-2"
                                        onClick={() => window.open(portfolioUrl, '_blank')}
                                    >
                                        <Layout className="h-5 w-5" />
                                        Visit Live Site
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card className="bg-slate-900 border-slate-800 rounded-[2rem] overflow-hidden">
                                <CardHeader>
                                    <CardTitle className="text-sm text-slate-400 uppercase tracking-widest font-black">Design Tips</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-5">
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center flex-shrink-0">
                                            <Sparkles className="h-5 w-5 text-emerald-500" />
                                        </div>
                                        <p className="text-xs text-slate-300"><b>High-Quality Photo:</b> Profiles with professional headshots see 3x more callback requests.</p>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center flex-shrink-0">
                                            <Globe className="h-5 w-5 text-blue-500" />
                                        </div>
                                        <p className="text-xs text-slate-300"><b>Specialty Areas:</b> Be specific (e.g., "Assi Ghat luxury plots") to rank better in local searches.</p>
                                    </div>
                                </CardContent>
                            </Card>

                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
