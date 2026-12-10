'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Shield, Users, Building2, FileText, CheckCircle2, Clock, XCircle,
  LogOut, TrendingUp, IndianRupee, AlertCircle, Eye, Check, X,
  Search, Filter, MoreVertical, Mail, Phone, Calendar, MapPin,
  Flag, AlertTriangle, FileWarning, Download, ExternalLink, Loader2,
  Plus, Trash2, Edit, FilePlus2, Megaphone, CreditCard, Code, Type,
  MessageCircle, Scale, MessageSquareText, ArrowUpDown, Hash,
  ChevronRight, LayoutDashboard, Layers, Settings, Menu,
  KeyRound, EyeOff, Copy, RefreshCw, UserPlus, Lock
} from 'lucide-react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

import { localities as allLocalitiesData } from '@/app/data/localities'
import { compressImage } from '@/lib/imageCompressor'
import { uploadMediaFile } from '@/lib/mediaUpload'
import BuyerLeadsCRM from '@/components/admin/BuyerLeadsCRM'

// Clean and deduplicate locality list for admin dropdown (240+ localities)
const ALL_LOCALITIES_LIST = Array.from(
  new Map(
    (allLocalitiesData || []).map(loc => {
      const cleanSlug = (loc.slug || '').replace('-varanasi', '').trim()
      return [cleanSlug, { slug: cleanSlug, name: loc.name || cleanSlug }]
    })
  ).values()
).filter(item => item.slug).sort((a, b) => a.name.localeCompare(b.name))

// Import Jodit Editor dynamically to avoid SSR issues
const JoditEditor = dynamic(() => import('jodit-react'), {
  ssr: false,
  loading: () => <div className="h-[300px] bg-slate-800 animate-pulse rounded-lg" />
})

export default function AdminDashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)
  const [agents, setAgents] = useState([])
  const [properties, setProperties] = useState([])
  const [flaggedProperties, setFlaggedProperties] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [documentViewer, setDocumentViewer] = useState(null)
  const [loadingDoc, setLoadingDoc] = useState(false)
  const [flagDialog, setFlagDialog] = useState(null)
  const [flagReason, setFlagReason] = useState('')
  const [flagSeverity, setFlagSeverity] = useState('medium')
  const [adminNotes, setAdminNotes] = useState('')

  // Blog states
  const [blogPosts, setBlogPosts] = useState([])
  const [blogEditorOpen, setBlogEditorOpen] = useState(false)
  const [editingPost, setEditingPost] = useState(null)
  const [isHtmlMode, setIsHtmlMode] = useState(false)
  const [blogFormData, setBlogFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    coverImage: '',
    category: 'Property Tips',
    tags: '',
    status: 'draft'
  })
  const [blogLoading, setBlogLoading] = useState(false)

  // Buyer leads state
  const [buyerLeads, setBuyerLeads] = useState([])
  const [buyerSearchTerm, setBuyerSearchTerm] = useState('')
  const [buyerStatusFilter, setBuyerStatusFilter] = useState('all')
  const [buyerLocalityFilter, setBuyerLocalityFilter] = useState('all')

  const loadBuyerLeads = async () => {
    try {
      const res = await fetch('/api/admin/buyer-leads')
      if (res.ok) {
        const data = await res.json()
        setBuyerLeads(data.leads || [])
      }
    } catch (err) {
      console.error('Failed to load buyer leads:', err)
    }
  }

  const handleUpdateBuyerLead = async (leadId, patchData) => {
    // Optimistic state update so UI responds instantly
    setBuyerLeads(prev => prev.map(l => {
      if (l.id === leadId) {
        const updated = { ...l, ...patchData }
        if (patchData.new_call_log) {
          updated.call_logs = [patchData.new_call_log, ...(Array.isArray(l.call_logs) ? l.call_logs : [])]
        }
        return updated
      }
      return l
    }))

    try {
      const res = await fetch(`/api/admin/buyer-leads/${leadId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patchData)
      })
      if (!res.ok) {
        console.error('Failed to update buyer lead on server:', await res.text())
        loadBuyerLeads()
      }
    } catch (err) {
      console.error('Failed to update buyer lead:', err)
      loadBuyerLeads()
    }
  }

  const handleUpdateBuyerLeadStatus = async (leadId, newStatus, notes, priority, followUpDate) => {
    return handleUpdateBuyerLead(leadId, {
      status: newStatus,
      admin_notes: notes,
      priority: priority,
      follow_up_date: followUpDate
    })
  }

  // Global Delete/Confirm Dialog State
  const [confirmDialog, setConfirmDialog] = useState(null)

  // Admin Agent Creation & Password Reset States
  const [agentModalOpen, setAgentModalOpen] = useState(false)
  const [agentLoading, setAgentLoading] = useState(false)
  const [agentFormError, setAgentFormError] = useState('')
  const [showAgentPassword, setShowAgentPassword] = useState(true)
  const [createdAgentCredentials, setCreatedAgentCredentials] = useState(null)
  const [copiedCreds, setCopiedCreds] = useState(false)
  const [agentFormData, setAgentFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    agency_name: '',
    subscription_status: 'active'
  })

  const [resetPasswordAgent, setResetPasswordAgent] = useState(null)
  const [resetPasswordValue, setResetPasswordValue] = useState('')
  const [showResetPassword, setShowResetPassword] = useState(true)
  const [resetPasswordLoading, setResetPasswordLoading] = useState(false)
  const [resetPasswordError, setResetPasswordError] = useState('')
  const [resetPasswordSuccess, setResetPasswordSuccess] = useState(null)
  const [copiedResetCreds, setCopiedResetCreds] = useState(false)

  // Admin Property Create/Edit States
  const [propertyModalOpen, setPropertyModalOpen] = useState(false)
  const [editingProperty, setEditingProperty] = useState(null)
  const [propertyLoading, setPropertyLoading] = useState(false)
  const [propertyTypeFilter, setPropertyTypeFilter] = useState('all')
  const [localityFilter, setLocalityFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [agentFilter, setAgentFilter] = useState('all')
  const [uploadingPhotos, setUploadingPhotos] = useState(false)
  const [propertyFormData, setPropertyFormData] = useState({
    title: '',
    property_type: 'plot',
    price: '',
    size: '',
    location: '',
    locality: 'pindra',
    description: '',
    bedrooms: '',
    bathrooms: '',
    vda_approval_number: '',
    verification_status: 'verified',
    is_published: true,
    is_featured: false,
    photos: '',
    owner_contact: ''
  })
  
  // WhatsApp Leads State
  const [whatsappLeads, setWhatsappLeads] = useState([])
  const [waSourceFilter, setWaSourceFilter] = useState('all')
  const [waStatusFilter, setWaStatusFilter] = useState('all')
  const [waSearchTerm, setWaSearchTerm] = useState('')
  const [circleRateSearch, setCircleRateSearch] = useState('')

  // Custom COLORS for Pie Chart
  const COLORS = ['#10b981', '#3b82f6', '#ef4444', '#f59e0b', '#8b5cf6']

  useEffect(() => {
    checkAdminAuth()
  }, [])

  const checkAdminAuth = async () => {
    try {
      const res = await fetch('/api/admin/auth')
      if (!res.ok) {
        router.push('/admin/login')
        return
      }
      loadDashboardData()
    } catch (err) {
      router.push('/admin/login')
    }
  }

  const loadWhatsAppLeads = async () => {
    try {
      const res = await fetch('/api/admin/whatsapp-leads')
      if (res.ok) {
        const data = await res.json()
        setWhatsappLeads(data.leads || [])
      }
    } catch (err) {
      console.error('Failed to load WhatsApp leads:', err)
    }
  }

  const handleUpdateWaLeadStatus = async (leadId, newStatus, notes) => {
    try {
      const res = await fetch(`/api/admin/whatsapp-leads/${leadId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, admin_notes: notes })
      })
      if (res.ok) {
        loadWhatsAppLeads()
      }
    } catch (err) {
      console.error('Failed to update lead status:', err)
    }
  }

  const loadDashboardData = async () => {
    try {
      const [statsRes, agentsRes, propertiesRes, flaggedRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/agents'),
        fetch('/api/admin/properties'),
        fetch('/api/admin/flagged-properties')
      ])

      if (statsRes.ok) {
        const statsData = await statsRes.json()
        setStats(statsData)
      }
      if (agentsRes.ok) {
        const agentsData = await agentsRes.json()
        setAgents(agentsData.agents || [])
      }
      if (propertiesRes.ok) {
        const propertiesData = await propertiesRes.json()
        setProperties(propertiesData.properties || [])
      }
      if (flaggedRes.ok) {
        const flaggedData = await flaggedRes.json()
        setFlaggedProperties(flaggedData.properties || [])
      }

      // Load blog posts & WhatsApp leads
      loadBlogPosts()
      loadWhatsAppLeads()

      // Load buyer leads
      try {
        const buyerLeadsRes = await fetch('/api/admin/buyer-leads')
        if (buyerLeadsRes.ok) {
          const buyerLeadsData = await buyerLeadsRes.json()
          setBuyerLeads(buyerLeadsData.leads || [])
        }
      } catch (err) {
        console.error('Failed to load buyer leads:', err)
      }
    } catch (err) {
      console.error('Failed to load data:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const handleAgentAction = async (agentId, action) => {
    try {
      const res = await fetch(`/api/admin/agents/${agentId}/${action}`, {
        method: 'POST'
      })
      if (res.ok) {
        loadDashboardData()
      }
    } catch (err) {
      console.error('Action failed:', err)
    }
  }

  const handleAgentSubscription = async (agentId, status) => {
    try {
      const res = await fetch(`/api/admin/agents/${agentId}/subscription`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscription_status: status })
      })
      if (res.ok) {
        loadDashboardData()
      }
    } catch (err) {
      console.error('Subscription change failed:', err)
    }
  }

  const generateRandomPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
    let suffix = ''
    for (let i = 0; i < 6; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return `PP@${suffix}`
  }

  const generateAgentIdFromName = (name) => {
    const slug = String(name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '.')
      .replace(/(^\.|\.$)/g, '')
    const rand = Math.floor(10 + Math.random() * 90)
    return `${slug || 'agent'}${rand}@propertypass.in`
  }

  const handleOpenCreateAgentModal = () => {
    setAgentFormData({
      name: '',
      email: '',
      password: generateRandomPassword(),
      phone: '',
      agency_name: '',
      subscription_status: 'active'
    })
    setAgentFormError('')
    setCreatedAgentCredentials(null)
    setCopiedCreds(false)
    setShowAgentPassword(true)
    setAgentModalOpen(true)
  }

  const handleCreateAgent = async (e) => {
    e.preventDefault()
    setAgentFormError('')

    if (!agentFormData.name.trim() || !agentFormData.email.trim() || !agentFormData.phone.trim() || !agentFormData.password) {
      setAgentFormError('Please fill Agent Name, Login ID/Email, Phone Number, and Password.')
      return
    }
    if (agentFormData.password.length < 6) {
      setAgentFormError('Password must be at least 6 characters.')
      return
    }

    setAgentLoading(true)
    try {
      const res = await fetch('/api/admin/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(agentFormData)
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setAgentFormError(data.error || 'Failed to create agent account')
        return
      }

      setCreatedAgentCredentials({
        name: agentFormData.name.trim(),
        email: data.agent?.email || agentFormData.email.trim().toLowerCase(),
        password: agentFormData.password,
        phone: agentFormData.phone.trim(),
        agency_name: agentFormData.agency_name.trim(),
        subscription_status: agentFormData.subscription_status
      })
      loadDashboardData()
    } catch (err) {
      setAgentFormError(err.message || 'Network error while creating agent')
    } finally {
      setAgentLoading(false)
    }
  }

  const handleOpenResetPassword = (agent) => {
    setResetPasswordAgent(agent)
    setResetPasswordValue(generateRandomPassword())
    setResetPasswordError('')
    setResetPasswordSuccess(null)
    setCopiedResetCreds(false)
    setShowResetPassword(true)
  }

  const handleResetAgentPassword = async (e) => {
    e.preventDefault()
    if (!resetPasswordAgent) return
    setResetPasswordError('')

    if (!resetPasswordValue || resetPasswordValue.length < 6) {
      setResetPasswordError('Password must be at least 6 characters.')
      return
    }

    setResetPasswordLoading(true)
    try {
      const res = await fetch(`/api/admin/agents/${resetPasswordAgent.id}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: resetPasswordValue })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setResetPasswordError(data.error || 'Failed to update password')
        return
      }

      setResetPasswordSuccess({
        name: resetPasswordAgent.name,
        email: resetPasswordAgent.email,
        password: resetPasswordValue,
        phone: resetPasswordAgent.phone
      })
    } catch (err) {
      setResetPasswordError(err.message || 'Network error while updating password')
    } finally {
      setResetPasswordLoading(false)
    }
  }

  const buildCredentialsMessage = (creds) => {
    const loginUrl = typeof window !== 'undefined' ? `${window.location.origin}/agent/login` : 'https://propertypass.in/agent/login'
    return [
      `Namaste ${creds.name || 'Partner'},`,
      `Your PropertyPass Agent Portal account is ready!`,
      ``,
      `Login URL: ${loginUrl}`,
      `Login ID: ${creds.email}`,
      `Password: ${creds.password}`,
      ``,
      `Please sign in and change/keep your password safe.`
    ].join('\n')
  }

  const handleCopyCredentials = async (creds, isReset = false) => {
    try {
      await navigator.clipboard.writeText(buildCredentialsMessage(creds))
      if (isReset) {
        setCopiedResetCreds(true)
        setTimeout(() => setCopiedResetCreds(false), 2500)
      } else {
        setCopiedCreds(true)
        setTimeout(() => setCopiedCreds(false), 2500)
      }
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const getWhatsAppCredentialsUrl = (creds) => {
    const digits = String(creds.phone || '').replace(/\D/g, '').slice(-10)
    const msg = encodeURIComponent(buildCredentialsMessage(creds))
    return digits.length === 10
      ? `https://wa.me/91${digits}?text=${msg}`
      : `https://wa.me/?text=${msg}`
  }

  const handleDelete = async (endpoint, itemDesc) => {
    if (!confirmDialog) return
    try {
      const res = await fetch(endpoint, {
        method: 'DELETE'
      })
      if (res.ok) {
        loadDashboardData()
        setConfirmDialog(null)
        // If the selected property was deleted, clear it
        if (selectedProperty && confirmDialog.type === 'property' && selectedProperty.id === confirmDialog.id) {
          setSelectedProperty(null)
        }
      }
    } catch (err) {
      console.error(`Failed to delete ${itemDesc}:`, err)
    }
  }

  const handlePropertyVerification = async (propertyId, status) => {
    try {
      const res = await fetch(`/api/admin/properties/${propertyId}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      })
      if (res.ok) {
        loadDashboardData()
        setSelectedProperty(null)
      }
    } catch (err) {
      console.error('Verification failed:', err)
    }
  }

  const handleDocVerification = async (propertyId, docType, verified) => {
    try {
      const res = await fetch(`/api/admin/properties/${propertyId}/verify-doc`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ docType, verified, adminNotes })
      })
      if (res.ok) {
        loadDashboardData()
        // Refresh selected property
        const propRes = await fetch(`/api/admin/properties/${propertyId}`)
        if (propRes.ok) {
          const data = await propRes.json()
          setSelectedProperty(data.property)
        }
      }
    } catch (err) {
      console.error('Doc verification failed:', err)
    }
  }

  const handleFlagDocument = async () => {
    if (!flagDialog || !flagReason) return

    try {
      const res = await fetch(`/api/admin/properties/${flagDialog.propertyId}/flag-doc`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          docType: flagDialog.docType,
          flagReason,
          severity: flagSeverity
        })
      })
      if (res.ok) {
        loadDashboardData()
        setFlagDialog(null)
        setFlagReason('')
        setFlagSeverity('medium')
        if (selectedProperty) {
          const propRes = await fetch(`/api/admin/properties/${flagDialog.propertyId}`)
          if (propRes.ok) {
            const data = await propRes.json()
            setSelectedProperty(data.property)
          }
        }
      }
    } catch (err) {
      console.error('Flag failed:', err)
    }
  }

  const viewDocument = async (propertyId, docType) => {
    setLoadingDoc(true)
    try {
      const res = await fetch(`/api/admin/properties/${propertyId}/doc/${docType}`)
      if (res.ok) {
        const data = await res.json()
        setDocumentViewer(data.document)
      }
    } catch (err) {
      console.error('Failed to load document:', err)
    } finally {
      setLoadingDoc(false)
    }
  }

  const loadBlogPosts = async () => {
    try {
      const res = await fetch('/api/admin/blog/posts')
      if (res.ok) {
        const data = await res.json()
        setBlogPosts(data.posts || [])
      }
    } catch (err) {
      console.error('Failed to load blog posts:', err)
    }
  }

  const handleOpenBlogEditor = (post = null) => {
    setIsHtmlMode(false)
    if (post) {
      setEditingPost(post)
      setBlogFormData({
        title: post.title,
        slug: post.slug || '',
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        category: post.category,
        tags: post.tags?.join(', '),
        status: post.status
      })
    } else {
      setEditingPost(null)
      setBlogFormData({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        coverImage: '',
        category: 'Property Tips',
        tags: '',
        status: 'draft'
      })
    }
    setBlogEditorOpen(true)
  }

  const handleSavePost = async (e) => {
    e.preventDefault()
    setBlogLoading(true)
    try {
      const url = editingPost
        ? `/api/admin/blog/posts/${editingPost.id}`
        : '/api/admin/blog/posts'
      const method = editingPost ? 'PUT' : 'POST'

      const payload = {
        ...blogFormData,
        tags: blogFormData.tags.split(',').map(t => t.trim()).filter(t => t)
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        setBlogEditorOpen(false)
        loadBlogPosts()
      }
    } catch (err) {
      console.error('Failed to save post:', err)
    } finally {
      setBlogLoading(false)
    }
  }

  const handleEditorImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const url = await uploadMediaFile(file, { folder: 'blog' })
      setBlogFormData(prev => ({
        ...prev,
        content: prev.content + `<br/><img src="${url}" style="max-width: 100%; border-radius: 8px;"/><br/>`
      }))
    } catch (err) {
      alert(err.message || 'Failed to upload blog image')
    }
  }

  const handleCoverImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const url = await uploadMediaFile(file, { folder: 'blog' })
      setBlogFormData(prev => ({ ...prev, coverImage: url }))
    } catch (err) {
      alert(err.message || 'Failed to upload cover image')
    }
  }

  const handleDeletePost = async (id) => {
    if (!confirm('Are you sure you want to delete this post?')) return
    try {
      const res = await fetch(`/api/admin/blog/posts/${id}`, {
        method: 'DELETE'
      })
      if (res.ok) {
        loadBlogPosts()
      }
    } catch (err) {
      console.error('Failed to delete post:', err)
    }
  }

  const formatDate = (date) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatPrice = (price) => {
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
    if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
    return `₹${price?.toLocaleString('en-IN')}`
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-green-500 text-white"><CheckCircle2 className="h-3 w-3 mr-1" />Verified</Badge>
      case 'pending':
        return <Badge className="bg-yellow-500 text-white"><Clock className="h-3 w-3 mr-1" />Pending</Badge>
      case 'rejected':
        return <Badge className="bg-red-500 text-white"><XCircle className="h-3 w-3 mr-1" />Rejected</Badge>
      case 'flagged':
        return <Badge className="bg-orange-500 text-white"><AlertTriangle className="h-3 w-3 mr-1" />Flagged</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getSubscriptionBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-500 text-white">Active</Badge>
      case 'trial':
        return <Badge className="bg-blue-500 text-white">Trial</Badge>
      case 'expired':
        return <Badge className="bg-red-500 text-white">Expired</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getSeverityBadge = (severity) => {
    switch (severity) {
      case 'critical':
        return <Badge className="bg-red-600 text-white">Critical</Badge>
      case 'high':
        return <Badge className="bg-orange-500 text-white">High</Badge>
      case 'medium':
        return <Badge className="bg-yellow-500 text-white">Medium</Badge>
      case 'low':
        return <Badge className="bg-blue-500 text-white">Low</Badge>
      default:
        return <Badge variant="secondary">{severity}</Badge>
    }
  }

  const handlePhotoFileUpload = async (e) => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return

    setUploadingPhotos(true)
    try {
      for (const file of files) {
        try {
          const mediaUrl = await uploadMediaFile(file, { folder: 'properties' })
          setPropertyFormData(prev => {
            const currentPhotos = Array.isArray(prev.photos)
              ? prev.photos
              : (prev.photos ? prev.photos.split(',').map(s => s.trim()).filter(Boolean) : [])
            return {
              ...prev,
              photos: [...currentPhotos, mediaUrl]
            }
          })
        } catch (err) {
          console.error('Failed to upload photo to R2:', err)
          alert(`Photo upload failed (${file.name}): ${err.message}`)
        }
      }
    } finally {
      setUploadingPhotos(false)
      e.target.value = ''
    }
  }

  const handleRemovePhoto = (indexToRemove) => {
    setPropertyFormData(prev => {
      const currentPhotos = Array.isArray(prev.photos)
        ? prev.photos
        : (prev.photos ? prev.photos.split(',').map(s => s.trim()).filter(Boolean) : [])
      return {
        ...prev,
        photos: currentPhotos.filter((_, idx) => idx !== indexToRemove)
      }
    })
  }

  const handleOpenPropertyModal = (prop = null) => {
    if (prop) {
      setEditingProperty(prop)
      setPropertyFormData({
        title: prop.title || '',
        property_type: prop.property_type || 'plot',
        price: prop.price || '',
        size: prop.size || '',
        location: prop.location || '',
        locality: prop.locality || 'pindra',
        description: prop.description || '',
        bedrooms: prop.bedrooms || '',
        bathrooms: prop.bathrooms || '',
        vda_approval_number: prop.vda_approval_number || '',
        verification_status: prop.verification_status || 'verified',
        is_published: prop.is_published !== false,
        is_featured: prop.is_featured === true,
        photos: Array.isArray(prop.photos)
          ? prop.photos
          : (prop.photos ? prop.photos.split(',').map(s => s.trim()).filter(Boolean) : []),
        owner_contact: prop.owner_contact || ''
      })
    } else {
      setEditingProperty(null)
      setPropertyFormData({
        title: '',
        property_type: 'plot',
        price: '',
        size: '',
        location: '',
        locality: 'pindra',
        description: '',
        bedrooms: '',
        bathrooms: '',
        vda_approval_number: '',
        verification_status: 'verified',
        is_published: true,
        is_featured: false,
        photos: [],
        owner_contact: '8400565666'
      })
    }
    setPropertyModalOpen(true)
  }

  const handleSaveProperty = async (e) => {
    e.preventDefault()
    setPropertyLoading(true)
    try {
      const url = editingProperty
        ? `/api/admin/properties/${editingProperty.id}`
        : '/api/admin/properties'
      const method = editingProperty ? 'PUT' : 'POST'

      const photosArray = Array.isArray(propertyFormData.photos)
        ? propertyFormData.photos
        : (propertyFormData.photos ? propertyFormData.photos.split(',').map(s => s.trim()).filter(Boolean) : [])

      // Automatically compress any large photos before sending payload
      const compressedPhotos = await Promise.all(
        photosArray.map(photo => compressImage(photo))
      )

      const payload = {
        ...propertyFormData,
        price: parseInt(propertyFormData.price) || 0,
        photos: compressedPhotos
      }

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (res.ok) {
        setPropertyModalOpen(false)
        loadDashboardData()
      } else {
        let errorMsg = 'Failed to save property'
        if (res.status === 413) {
          errorMsg = 'Property photos are too large for server payload limits. Please remove some photos or choose smaller files.'
        } else {
          try {
            const errData = await res.json()
            errorMsg = errData.error || errorMsg
          } catch (e) {
            errorMsg = `Server error (${res.status}). Please try again.`
          }
        }
        alert(errorMsg)
      }
    } catch (err) {
      console.error('Failed to save property:', err)
      alert('Error saving property: ' + (err.message || 'Unknown error'))
    } finally {
      setPropertyLoading(false)
    }
  }

  const filteredAgents = agents.filter(agent =>
    agent.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.agency_name?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredProperties = properties.filter(prop => {
    const matchesSearch =
      prop.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.locality?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.vda_approval_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.agent_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.agent_phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prop.agent_agency?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = propertyTypeFilter === 'all' || (prop.property_type || 'plot').toLowerCase() === propertyTypeFilter.toLowerCase()
    const matchesLocality = localityFilter === 'all' || (prop.locality || '').toLowerCase().includes(localityFilter.toLowerCase())
    const matchesStatus = statusFilter === 'all' || (prop.verification_status || 'pending').toLowerCase() === statusFilter.toLowerCase()
    const matchesAgent = agentFilter === 'all' || (prop.agent_id || 'admin') === agentFilter

    return matchesSearch && matchesType && matchesLocality && matchesStatus && matchesAgent
  })

  const pendingProperties = properties.filter(p => p.verification_status === 'pending')

  // Helper: switch tab & close mobile sidebar
  const navigateTo = (tab) => {
    setActiveTab(tab)
    setSidebarOpen(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-green-500"></div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}
      {/* ═══════════════════════════════════════════════════════════ */}
      {/* LEFT SIDEBAR NAVIGATION (Dark Navy Style) */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <aside className={`w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between h-screen shrink-0 z-50 transition-transform duration-300 fixed md:sticky top-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-5 space-y-6 overflow-y-auto">
          {/* Brand Logo & Header */}
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/30">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-white leading-none">PropertyPass</h1>
              <span className="text-[10px] uppercase font-bold tracking-widest text-red-400">Admin Control</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-6">
            {/* Main Overview */}
            <div>
              <button
                onClick={() => navigateTo('overview')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold text-sm transition-all ${
                  activeTab === 'overview'
                    ? 'bg-slate-800 text-white shadow-inner border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <LayoutDashboard className="h-4 w-4 text-red-500" />
                <span>Dashboard</span>
              </button>
            </div>

            {/* Core Operations Group */}
            <div className="space-y-1">
              <p className="px-3 text-[10px] uppercase font-black text-slate-500 tracking-widest">Core Operations</p>
              <button
                onClick={() => navigateTo('properties')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'properties'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Building2 className="h-4 w-4 text-purple-400" />
                  <span>All Properties</span>
                </div>
                <Badge className="bg-slate-800 text-slate-400 border border-slate-700 text-[10px] px-1.5 py-0">
                  {properties.length}
                </Badge>
              </button>

              <button
                onClick={() => navigateTo('agents')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'agents'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-blue-400" />
                  <span>Agents & Sellers</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">{agents.length}</span>
              </button>
            </div>

            {/* Leads & CRM Group */}
            <div className="space-y-1">
              <p className="px-3 text-[10px] uppercase font-black text-slate-500 tracking-widest">Leads & CRM</p>
              <button
                onClick={() => navigateTo('buyer-leads')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'buyer-leads'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-cyan-400" />
                  <span>Buyer Leads</span>
                </div>
                {buyerLeads.length > 0 && (
                  <Badge className="bg-cyan-500/20 text-cyan-300 border-none text-[10px] px-2 py-0.5">
                    {buyerLeads.length}
                  </Badge>
                )}
              </button>

              <button
                onClick={() => navigateTo('whatsapp-leads')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'whatsapp-leads'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-green-400" />
                  <span>WhatsApp CRM</span>
                </div>
                {whatsappLeads.length > 0 && (
                  <Badge className="bg-green-500/20 text-green-300 border-none text-[10px] px-2 py-0.5">
                    {whatsappLeads.length}
                  </Badge>
                )}
              </button>
            </div>

            {/* Verifications & Audit Group */}
            <div className="space-y-1">
              <p className="px-3 text-[10px] uppercase font-black text-slate-500 tracking-widest">Verifications</p>
              <button
                onClick={() => navigateTo('verification')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'verification'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-yellow-400" />
                  <span>Verification Queue</span>
                </div>
                {pendingProperties.length > 0 && (
                  <span className="w-5 h-5 bg-yellow-500 text-slate-950 font-black text-[10px] rounded-full flex items-center justify-center">
                    {pendingProperties.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => navigateTo('flagged')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'flagged'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <AlertTriangle className="h-4 w-4 text-orange-400" />
                  <span>Flagged Listings</span>
                </div>
                {flaggedProperties.length > 0 && (
                  <span className="w-5 h-5 bg-orange-500 text-white font-black text-[10px] rounded-full flex items-center justify-center">
                    {flaggedProperties.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => navigateTo('circle-rates')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'circle-rates'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Scale className="h-4 w-4 text-amber-400" />
                  <span>Circle Rate Master</span>
                </div>
              </button>
            </div>

            {/* Setup & Content */}
            <div className="space-y-1">
              <p className="px-3 text-[10px] uppercase font-black text-slate-500 tracking-widest">Setup & Tools</p>
              <button
                onClick={() => navigateTo('blog')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'blog'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-indigo-400" />
                  <span>Blog Articles</span>
                </div>
              </button>
            </div>
          </nav>
        </div>

        {/* Sidebar Footer User Info */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/80">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-white">System Administrator</p>
              <p className="text-[10px] text-slate-400">Admin Account</p>
            </div>
            <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-400 h-8 w-8" onClick={handleLogout} title="Log Out">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* MAIN CONTENT WRAPPER */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Navbar */}
        <header className="bg-slate-900 border-b border-slate-800 px-4 md:px-6 py-4 sticky top-0 z-30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-slate-300 hover:text-white h-9 w-9"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="text-lg md:text-xl font-bold text-white tracking-tight">
              {activeTab === 'overview' && 'Overview & Analytics'}
              {activeTab === 'properties' && 'Property Management (Plots & Flats)'}
              {activeTab === 'agents' && 'Agent & Seller Management'}
              {activeTab === 'buyer-leads' && 'Buyer Leads CRM'}
              {activeTab === 'whatsapp-leads' && 'WhatsApp & Telemetry CRM'}
              {activeTab === 'verification' && 'Verification Queue'}
              {activeTab === 'flagged' && 'Flagged Properties'}
              {activeTab === 'circle-rates' && 'Circle Rate & Price Master'}
              {activeTab === 'blog' && 'Blog Content Manager'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Button
              className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs h-9 px-4 rounded-xl gap-2 shadow-lg shadow-red-600/20"
              onClick={() => {
                setActiveTab('properties')
                handleOpenPropertyModal(null)
              }}
            >
              <Plus className="h-4 w-4" /> Upload Plot / Flat
            </Button>
            <Button
              variant="outline"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white text-xs h-9 px-4 rounded-xl gap-2"
              onClick={handleLogout}
            >
              <LogOut className="h-3.5 w-3.5 text-red-400" /> Log Out
            </Button>
          </div>
        </header>

        {/* Main Body */}
        <main className="p-6 md:p-8 flex-1">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="hidden">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="properties">Properties</TabsTrigger>
              <TabsTrigger value="agents">Agents</TabsTrigger>
              <TabsTrigger value="buyer-leads">Buyer Leads</TabsTrigger>
              <TabsTrigger value="whatsapp-leads">WhatsApp Leads</TabsTrigger>
              <TabsTrigger value="verification">Verification</TabsTrigger>
              <TabsTrigger value="flagged">Flagged</TabsTrigger>
              <TabsTrigger value="circle-rates">Circle Rates</TabsTrigger>
              <TabsTrigger value="blog">Blog</TabsTrigger>
            </TabsList>

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* Overview Tab — Executive Command Center (Ref UI Style) */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <TabsContent value="overview" className="space-y-6">
            {/* Top 4 Stat Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="bg-slate-900 border-slate-800 p-5 rounded-2xl shadow-sm hover:border-slate-700 transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Total Agents</p>
                    <h3 className="text-3xl font-extrabold text-white mt-2">{stats?.totalAgents || 0}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
                    <Users className="h-6 w-6" />
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-900 border-slate-800 p-5 rounded-2xl shadow-sm hover:border-slate-700 transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Total Properties</p>
                    <h3 className="text-3xl font-extrabold text-white mt-2">{stats?.totalProperties || 0}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                    <Building2 className="h-6 w-6" />
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-900 border-slate-800 p-5 rounded-2xl shadow-sm hover:border-slate-700 transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Active Leads</p>
                    <h3 className="text-3xl font-extrabold text-white mt-2">{buyerLeads.length + whatsappLeads.length}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
                    <Phone className="h-6 w-6" />
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-900 border-slate-800 p-5 rounded-2xl shadow-sm hover:border-slate-700 transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Platform Revenue</p>
                    <h3 className="text-3xl font-extrabold text-emerald-400 mt-2">₹{((stats?.activeSubscriptions || 0) * 899).toLocaleString()}</h3>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 font-bold text-lg">
                    ₹
                  </div>
                </div>
              </Card>
            </div>

            {/* Middle 3 Soft Accent Pending Cards Row (Matches Reference UI) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Pending Verifications */}
              <Card className="bg-amber-500/10 border border-amber-500/30 p-5 rounded-2xl relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">Pending Property Verifications</p>
                    <h4 className="text-4xl font-black text-amber-400 mt-2">{pendingProperties.length}</h4>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-300 flex items-center justify-center border border-amber-500/40">
                    <AlertCircle className="h-6 w-6" />
                  </div>
                </div>
              </Card>

              {/* Pending Vehicle / Flagged Docs */}
              <Card className="bg-cyan-500/10 border border-cyan-500/30 p-5 rounded-2xl relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-cyan-300 uppercase tracking-wider">Flagged Listings Require Review</p>
                    <h4 className="text-4xl font-black text-cyan-400 mt-2">{flaggedProperties.length}</h4>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center border border-cyan-500/40">
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                </div>
              </Card>

              {/* Pending Future / WhatsApp Leads */}
              <Card className="bg-purple-500/10 border border-purple-500/30 p-5 rounded-2xl relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-purple-300 uppercase tracking-wider">New WhatsApp Enquiries</p>
                    <h4 className="text-4xl font-black text-purple-400 mt-2">{whatsappLeads.filter(l => l.status === 'new' || !l.status).length}</h4>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-500/40">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                </div>
              </Card>
            </div>

            {/* Split Content Area (2/3 Main Tables + 1/3 Quick Actions Side Panel) */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Left Column (2/3 Width) — Tables */}
              <div className="lg:col-span-2 space-y-6">
                {/* Recent Buyer Leads Card */}
                <Card className="bg-slate-900 border-slate-800 rounded-2xl overflow-hidden">
                  <CardHeader className="p-5 pb-3 border-b border-slate-800 flex flex-row items-center justify-between">
                    <CardTitle className="text-base font-bold text-white flex items-center gap-2">
                      <Phone className="h-4 w-4 text-cyan-400" /> Recent Buyer Leads
                    </CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 text-xs h-8 px-3 rounded-xl"
                      onClick={() => setActiveTab('buyer-leads')}
                    >
                      View All <ChevronRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-slate-800 hover:bg-slate-900">
                          <TableHead className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Ref #</TableHead>
                          <TableHead className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Customer</TableHead>
                          <TableHead className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Locality</TableHead>
                          <TableHead className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Budget / Req</TableHead>
                          <TableHead className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {buyerLeads.length === 0 ? (
                          <TableRow className="border-slate-800">
                            <TableCell colSpan={5} className="text-center text-slate-500 py-8 text-xs">
                              No buyer leads submitted yet.
                            </TableCell>
                          </TableRow>
                        ) : (
                          buyerLeads.slice(0, 5).map((lead, i) => (
                            <TableRow key={lead.id || i} className="border-slate-800 hover:bg-slate-800/40">
                              <TableCell className="font-mono text-xs text-blue-400 font-bold">
                                BL-{(lead.id || '101').substring(0, 6).toUpperCase()}
                              </TableCell>
                              <TableCell className="text-xs font-bold text-white">
                                {lead.fullName}
                                <span className="block text-[10px] text-slate-500 font-mono">+91 {lead.mobile}</span>
                              </TableCell>
                              <TableCell className="text-xs text-slate-300">
                                <Badge className="bg-slate-800 text-slate-300 border border-slate-700 text-[10px]">
                                  {lead.locality}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-xs text-slate-300 max-w-[140px] truncate">
                                {lead.sizeBudget}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <Badge className={
                                    lead.status === 'converted' ? 'bg-emerald-500/20 text-emerald-400 border-none text-[10px]' :
                                    lead.status === 'contacted' ? 'bg-blue-500/20 text-blue-400 border-none text-[10px]' :
                                    lead.status === 'site_visit' ? 'bg-purple-500/20 text-purple-300 border-none text-[10px]' :
                                    'bg-amber-500/20 text-amber-300 border-none text-[10px]'
                                  }>
                                    {lead.status ? lead.status.toUpperCase() : 'NEW'}
                                  </Badge>
                                  {lead.priority === 'hot' && (
                                    <Badge className="bg-rose-500/20 text-rose-300 border-rose-500/30 text-[9px] px-1 py-0">
                                      🔥 HOT
                                    </Badge>
                                  )}
                                  {lead.priority === 'important' && (
                                    <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 text-[9px] px-1 py-0">
                                      ⭐ VIP
                                    </Badge>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>

                {/* Recent Property Approvals */}
                <Card className="bg-slate-900 border-slate-800 rounded-2xl overflow-hidden">
                  <CardHeader className="p-5 pb-3 border-b border-slate-800 flex flex-row items-center justify-between">
                    <CardTitle className="text-base font-bold text-white flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-emerald-400" /> Property Listings Overview
                    </CardTitle>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 text-xs h-8 px-3 rounded-xl"
                      onClick={() => setActiveTab('properties')}
                    >
                      View All <ChevronRight className="h-3.5 w-3.5 ml-1" />
                    </Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="border-slate-800 hover:bg-slate-900">
                          <TableHead className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Property</TableHead>
                          <TableHead className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Type</TableHead>
                          <TableHead className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Price</TableHead>
                          <TableHead className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {properties.slice(0, 5).map(prop => (
                          <TableRow key={prop.id} className="border-slate-800 hover:bg-slate-800/40">
                            <TableCell className="text-xs font-bold text-white max-w-[200px] truncate">
                              {prop.title}
                              <span className="block text-[10px] text-slate-500 truncate">{prop.location}</span>
                            </TableCell>
                            <TableCell>
                              <Badge className="bg-slate-800 text-slate-300 border border-slate-700 text-[10px] uppercase">
                                {prop.property_type || 'plot'}
                              </Badge>
                            </TableCell>
                            <TableCell className="text-xs font-bold text-emerald-400">
                              {formatPrice(prop.price)}
                            </TableCell>
                            <TableCell>
                              {getStatusBadge(prop.verification_status)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </div>

              {/* Right Column (1/3 Width) — Quick Actions Panel & Chart */}
              <div className="space-y-6">
                {/* ⚡ Quick Actions Panel (Matches Reference Screenshot Pill Buttons) */}
                <Card className="bg-slate-900 border-slate-800 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      ⚡ Quick Actions
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      onClick={() => {
                        setActiveTab('properties')
                        handleOpenPropertyModal(null)
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center font-bold">
                          +
                        </div>
                        <span className="text-xs font-bold text-slate-200 group-hover:text-white">Upload New Plot / Flat</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-white transition-colors" />
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab('agents')
                        handleOpenCreateAgentModal()
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                          <UserPlus className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-xs font-bold text-slate-200 group-hover:text-white">Create Agent ID &amp; Password</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-white transition-colors" />
                    </button>

                    <button
                      onClick={() => setActiveTab('whatsapp-leads')}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center">
                          <MessageCircle className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-xs font-bold text-slate-200 group-hover:text-white">Open WhatsApp CRM</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-white transition-colors" />
                    </button>

                    <button
                      onClick={() => setActiveTab('circle-rates')}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                          <Scale className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-xs font-bold text-slate-200 group-hover:text-white">Check Circle Rate Master</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-white transition-colors" />
                    </button>

                    <button
                      onClick={() => setActiveTab('verification')}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-xs font-bold text-slate-200 group-hover:text-white">Review Pending Approvals</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-500 group-hover:text-white transition-colors" />
                    </button>
                  </div>
                </Card>

                {/* Agent Subscriptions Breakdown */}
                <Card className="bg-slate-900 border-slate-800 rounded-2xl p-5">
                  <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                    <Users className="h-4 w-4 text-blue-400" /> Agent Subscriptions
                  </h3>
                  <div className="h-[200px]">
                    {agents.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: 'Active Paid', value: agents.filter(a => a.subscription_status === 'active').length },
                              { name: 'Trialing', value: agents.filter(a => a.subscription_status === 'trial').length },
                              { name: 'Expired', value: agents.filter(a => a.subscription_status === 'expired').length }
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={45}
                            outerRadius={75}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            <Cell fill="#10b981" />
                            <Cell fill="#3b82f6" />
                            <Cell fill="#ef4444" />
                          </Pie>
                          <Tooltip
                            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px', color: '#fff' }}
                          />
                          <Legend verticalAlign="bottom" height={30} />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-500 text-xs">No agent data available</div>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Verification Queue Tab */}
          <TabsContent value="verification">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <FileText className="h-5 w-5 text-yellow-500" />
                  Document Verification Queue
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Review and verify property documents. Click on a document to view it.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {pendingProperties.map(prop => (
                    <div key={prop.id} className="bg-slate-800/50 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-white">{prop.title}</h3>
                          <p className="text-slate-400 flex items-center gap-1">
                            <MapPin className="h-4 w-4" />{prop.location}
                          </p>
                          <p className="text-green-500 font-medium mt-1">{formatPrice(prop.price)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-emerald-300 text-sm font-semibold">
                            Agent: {prop.agent_name || 'Unknown'}
                          </p>
                          {prop.agent_phone && (
                            <p className="text-cyan-300 text-xs font-mono">{prop.agent_phone}</p>
                          )}
                          <p className="text-slate-500 text-xs">{formatDate(prop.created_at)}</p>
                        </div>
                      </div>

                      {/* Documents Grid */}
                      <div className="grid md:grid-cols-5 gap-3 mb-4">
                        {prop.docs?.map((doc, i) => (
                          <div
                            key={i}
                            className={`p-4 rounded-lg border-2 transition-all ${doc.flagged
                              ? 'bg-orange-500/20 border-orange-500'
                              : doc.verified
                                ? 'bg-green-500/20 border-green-500'
                                : doc.uploaded
                                  ? 'bg-yellow-500/20 border-yellow-500 cursor-pointer hover:border-yellow-300'
                                  : 'bg-slate-700/50 border-slate-700'
                              }`}
                            onClick={() => doc.uploaded && viewDocument(prop.id, doc.type)}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs text-slate-300 font-medium">{doc.name}</span>
                              {doc.flagged ? (
                                <AlertTriangle className="h-4 w-4 text-orange-500" />
                              ) : doc.verified ? (
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                              ) : doc.uploaded ? (
                                <Clock className="h-4 w-4 text-yellow-500" />
                              ) : (
                                <XCircle className="h-4 w-4 text-slate-500" />
                              )}
                            </div>

                            {doc.uploaded && (
                              <p className="text-xs text-slate-400 mb-2 truncate">
                                {doc.fileName || 'Uploaded'}
                              </p>
                            )}

                            {doc.flagged && doc.flagReason && (
                              <p className="text-xs text-orange-400 mb-2">{doc.flagReason}</p>
                            )}

                            {doc.uploaded && !doc.verified && !doc.flagged && (
                              <div className="flex gap-1 mt-2">
                                <Button
                                  size="sm"
                                  className="flex-1 h-8 text-xs bg-green-600 hover:bg-green-700"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    handleDocVerification(prop.id, doc.type, true)
                                  }}
                                >
                                  <Check className="h-3 w-3" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="flex-1 h-8 text-xs border-orange-500 text-orange-400 hover:bg-orange-500/20"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setFlagDialog({ propertyId: prop.id, docType: doc.type, docName: doc.name })
                                  }}
                                >
                                  <Flag className="h-3 w-3" />
                                </Button>
                              </div>
                            )}

                            {doc.uploaded && (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="w-full h-7 text-xs text-slate-400 hover:text-white mt-1"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  viewDocument(prop.id, doc.type)
                                }}
                              >
                                <Eye className="h-3 w-3 mr-1" /> View Doc
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-3 pt-4 border-t border-slate-700">
                        <Button
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handlePropertyVerification(prop.id, 'verified')}
                          disabled={prop.docs?.filter(d => d.verified).length < 3}
                        >
                          <CheckCircle2 className="h-4 w-4 mr-2" />
                          Approve Property
                        </Button>
                        <Button
                          variant="destructive"
                          onClick={() => handlePropertyVerification(prop.id, 'rejected')}
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject Property
                        </Button>
                        <Button
                          variant="outline"
                          className="border-slate-700 text-slate-300 hover:bg-slate-800"
                          onClick={() => setSelectedProperty(prop)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                  {pendingProperties.length === 0 && (
                    <div className="text-center py-12">
                      <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-white mb-2">All Caught Up!</h3>
                      <p className="text-slate-400">No properties pending verification</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Flagged Tab */}
          <TabsContent value="flagged">
            <Card className="bg-slate-900 border-orange-500/50">
              <CardHeader>
                <CardTitle className="text-orange-400 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Flagged Properties
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Properties with suspicious or problematic documents requiring attention
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {flaggedProperties.map(prop => (
                    <div key={prop.id} className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-bold text-white">{prop.title}</h3>
                            <Badge className="bg-orange-500 text-white">FLAGGED</Badge>
                          </div>
                          <p className="text-slate-400 flex items-center gap-1">
                            <MapPin className="h-4 w-4" />{prop.location}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-slate-400 text-sm">Agent: {prop.agent_name}</p>
                        </div>
                      </div>

                      {/* Flagged Documents */}
                      <div className="space-y-3 mb-4">
                        {prop.docs?.filter(d => d.flagged).map((doc, i) => (
                          <div key={i} className="bg-slate-900 p-4 rounded-lg border border-orange-500/50">
                            <div className="flex items-center justify-between">
                              <div>
                                <div className="flex items-center gap-2">
                                  <FileWarning className="h-5 w-5 text-orange-500" />
                                  <span className="font-medium text-white">{doc.name}</span>
                                  {doc.flagSeverity && getSeverityBadge(doc.flagSeverity)}
                                </div>
                                <p className="text-orange-400 text-sm mt-1">
                                  Reason: {doc.flagReason || 'Not specified'}
                                </p>
                                <p className="text-slate-500 text-xs mt-1">
                                  Flagged: {formatDate(doc.flaggedAt)}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-slate-700 text-slate-300"
                                  onClick={() => viewDocument(prop.id, doc.type)}
                                >
                                  <Eye className="h-4 w-4 mr-1" /> View
                                </Button>
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700"
                                  onClick={() => handleDocVerification(prop.id, doc.type, true)}
                                >
                                  <Check className="h-4 w-4 mr-1" /> Clear Flag
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <Button
                          variant="destructive"
                          onClick={() => handlePropertyVerification(prop.id, 'rejected')}
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          Reject Property
                        </Button>
                        <Button
                          variant="outline"
                          className="border-slate-700 text-slate-300"
                          onClick={() => setSelectedProperty(prop)}
                        >
                          View All Docs
                        </Button>
                      </div>
                    </div>
                  ))}
                  {flaggedProperties.length === 0 && (
                    <div className="text-center py-12">
                      <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-white mb-2">No Flagged Properties</h3>
                      <p className="text-slate-400">All clear - no suspicious documents found</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Agents Tab */}
          <TabsContent value="agents">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Users className="h-5 w-5 text-blue-400" />
                      Agent Management
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      Create agent login IDs &amp; passwords directly, reset passwords, or manage agent subscriptions.
                    </CardDescription>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <div className="relative w-full sm:w-64">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                      <Input
                        placeholder="Search name, ID, phone..."
                        className="pl-9 bg-slate-800 border-slate-700 text-white"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <Button
                      className="bg-green-600 hover:bg-green-700 text-white font-bold"
                      onClick={handleOpenCreateAgentModal}
                    >
                      <UserPlus className="h-4 w-4 mr-2" />
                      Create Agent ID &amp; Password
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-700">
                      <TableHead className="text-slate-400">Agent &amp; Login ID</TableHead>
                      <TableHead className="text-slate-400">Contact</TableHead>
                      <TableHead className="text-slate-400">Properties</TableHead>
                      <TableHead className="text-slate-400">Subscription</TableHead>
                      <TableHead className="text-slate-400">Joined</TableHead>
                      <TableHead className="text-slate-400 text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAgents.length === 0 ? (
                      <TableRow className="border-slate-700">
                        <TableCell colSpan={6} className="text-center text-slate-500 py-10">
                          No agents found. Click &quot;Create Agent ID &amp; Password&quot; to add an agent.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredAgents.map(agent => (
                        <TableRow key={agent.id} className="border-slate-700">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold shrink-0">
                                {agent.name?.charAt(0)?.toUpperCase() || 'A'}
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <p className="font-medium text-white">{agent.name || 'Unknown'}</p>
                                  {agent.created_by_admin && (
                                    <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 text-[10px] px-1.5 py-0">
                                      Admin Created
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-xs text-slate-400 font-mono">{agent.email}</p>
                                {agent.agency_name && (
                                  <p className="text-[11px] text-slate-500">{agent.agency_name}</p>
                                )}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <p className="text-slate-300 flex items-center gap-1">
                              <Phone className="h-3 w-3" />{agent.phone || 'N/A'}
                            </p>
                          </TableCell>
                          <TableCell>
                            <span className="text-white font-medium">{agent.property_count || 0}</span>
                          </TableCell>
                          <TableCell>
                            {getSubscriptionBadge(agent.subscription_status)}
                          </TableCell>
                          <TableCell>
                            <span className="text-slate-400 text-sm">{formatDate(agent.created_at)}</span>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-amber-500/40 text-amber-300 hover:bg-amber-500/10 text-xs h-8"
                                onClick={() => handleOpenResetPassword(agent)}
                                title="Set / Reset Agent Password"
                              >
                                <KeyRound className="h-3.5 w-3.5 mr-1" />
                                Reset Pass
                              </Button>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="bg-slate-900 border-slate-800">
                                  <div className="px-2 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Credentials</div>
                                  <DropdownMenuItem
                                    className="text-amber-300 focus:bg-slate-800"
                                    onClick={() => handleOpenResetPassword(agent)}
                                  >
                                    <KeyRound className="h-4 w-4 mr-2" />
                                    Reset / Change Password
                                  </DropdownMenuItem>
                                  <div className="h-px bg-slate-800 my-1" />
                                  <div className="px-2 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Subscription</div>
                                  <DropdownMenuItem
                                    className="text-slate-300 focus:bg-slate-800"
                                    onClick={() => handleAgentSubscription(agent.id, 'trial')}
                                  >
                                    <Clock className="h-4 w-4 mr-2 text-blue-500" />
                                    Set Trial
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    className="text-slate-300 focus:bg-slate-800"
                                    onClick={() => handleAgentSubscription(agent.id, 'active')}
                                  >
                                    <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />
                                    Set Paid
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    className="text-slate-300 focus:bg-slate-800"
                                    onClick={() => handleAgentSubscription(agent.id, 'expired')}
                                  >
                                    <XCircle className="h-4 w-4 mr-2 text-orange-500" />
                                    Set Expired
                                  </DropdownMenuItem>
                                  <div className="h-px bg-slate-800 my-1" />
                                  <div className="px-2 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">Danger Zone</div>
                                  <DropdownMenuItem
                                    className="text-red-400 focus:bg-red-500/10 focus:text-red-300"
                                    onClick={() => setConfirmDialog({
                                      type: 'agent',
                                      id: agent.id,
                                      title: 'Delete Agent',
                                      description: `Are you sure you want to delete ${agent.name}? This will permanently delete their account, all their properties, portfolio leads, and data. This action cannot be undone.`,
                                      endpoint: `/api/admin/agents/${agent.id}`
                                    })}
                                  >
                                    <Trash2 className="h-4 w-4 mr-2" />
                                    Delete Agent
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* All Properties Tab */}
          <TabsContent value="properties">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-green-500" />
                      Property Management (Plots & Flats)
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      Add, edit, or manage property listings. Uploaded properties appear live on public pages.
                    </CardDescription>
                  </div>
                  <Button
                    className="bg-green-600 hover:bg-green-700 text-white font-bold"
                    onClick={() => handleOpenPropertyModal(null)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Upload New Plot / Flat
                  </Button>
                </div>

                {/* Filter Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 pt-4 border-t border-slate-700 mt-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <Input
                      placeholder="Search title, agent, location..."
                      className="pl-9 bg-slate-800 border-slate-700 text-white"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  <Select value={agentFilter} onValueChange={setAgentFilter}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Added By (Agent)" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white max-h-[280px]">
                      <SelectItem value="all">All Agents &amp; Admin</SelectItem>
                      <SelectItem value="admin">Admin Direct</SelectItem>
                      {agents.map(ag => (
                        <SelectItem key={ag.id} value={ag.id}>
                          {ag.name || ag.email} {ag.phone ? `(${ag.phone})` : ''}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={propertyTypeFilter} onValueChange={setPropertyTypeFilter}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Property Type" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="plot">Plot / Land</SelectItem>
                      <SelectItem value="flat">Flat / Apartment</SelectItem>
                      <SelectItem value="house">House / Villa</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={localityFilter} onValueChange={setLocalityFilter}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Locality" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                      <SelectItem value="all">All Localities</SelectItem>
                      <SelectItem value="pindra">Pindra</SelectItem>
                      <SelectItem value="shivpur">Shivpur</SelectItem>
                      <SelectItem value="babatpur">Babatpur</SelectItem>
                      <SelectItem value="sarnath">Sarnath</SelectItem>
                      <SelectItem value="ring-road">Ring Road</SelectItem>
                      <SelectItem value="mughalsarai">Mughalsarai</SelectItem>
                      <SelectItem value="sigra">Sigra</SelectItem>
                      <SelectItem value="lanka">Lanka</SelectItem>
                      <SelectItem value="mahmoorganj">Mahmoorganj</SelectItem>
                      <SelectItem value="sunderpur">Sunderpur</SelectItem>
                      <SelectItem value="paharia">Paharia</SelectItem>
                      <SelectItem value="rohania">Rohania</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="verified">Verified</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="flagged">Flagged</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>

              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-700">
                      <TableHead className="text-slate-400">Property & Location</TableHead>
                      <TableHead className="text-slate-400">Added By (Agent)</TableHead>
                      <TableHead className="text-slate-400">Type & Locality</TableHead>
                      <TableHead className="text-slate-400">Price & Size</TableHead>
                      <TableHead className="text-slate-400">VDA / Docs</TableHead>
                      <TableHead className="text-slate-400">Status</TableHead>
                      <TableHead className="text-slate-400 text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProperties.length === 0 ? (
                      <TableRow className="border-slate-700">
                        <TableCell colSpan={7} className="text-center text-slate-500 py-8">
                          No properties found matching your filters. Click "Upload New Plot / Flat" to add one!
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredProperties.map(prop => (
                        <TableRow key={prop.id} className="border-slate-700">
                          <TableCell>
                            <div>
                              <p className="font-bold text-white flex items-center gap-2">
                                {prop.title}
                                {prop.is_published !== false && (
                                  <span className="text-[10px] bg-green-500/20 text-green-400 border border-green-500/30 px-1.5 py-0.5 rounded">
                                    Live
                                  </span>
                                )}
                              </p>
                              <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                                <MapPin className="h-3 w-3 text-red-400 flex-shrink-0" />{prop.location}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            {prop.agent_id === 'admin' ? (
                              <Badge className="bg-slate-700 text-slate-200 text-[10px]">Admin Direct</Badge>
                            ) : (
                              <div className="space-y-0.5">
                                <p className="text-xs font-bold text-emerald-300">
                                  {prop.agent_name || 'Unknown Agent'}
                                </p>
                                {prop.agent_agency && (
                                  <p className="text-[10px] text-slate-400">{prop.agent_agency}</p>
                                )}
                                {prop.agent_phone && (
                                  <div className="flex items-center gap-1.5 pt-0.5">
                                    <span className="text-[11px] font-mono text-cyan-300">{prop.agent_phone}</span>
                                    <a
                                      href={`https://wa.me/91${prop.agent_phone.replace(/\D/g, '').slice(-10)}?text=${encodeURIComponent(`Hi ${prop.agent_name || 'Partner'}, update regarding your property listing: ${prop.title} (PP-${prop.id?.substring(0, 8).toUpperCase()})`)}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-[10px] bg-green-600/20 text-green-400 border border-green-500/30 px-1.5 py-0.5 rounded hover:bg-green-600/30"
                                      title="WhatsApp Agent"
                                    >
                                      WA
                                    </a>
                                  </div>
                                )}
                              </div>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col gap-1">
                              <Badge className={prop.property_type === 'flat' ? 'bg-blue-600 text-white w-fit' : 'bg-emerald-600 text-white w-fit'}>
                                {prop.property_type ? prop.property_type.toUpperCase() : 'PLOT'}
                              </Badge>
                              <span className="text-xs text-slate-400 capitalize">{prop.locality || 'General'}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="text-green-400 font-bold">{formatPrice(prop.price)}</p>
                              <p className="text-xs text-slate-400">{prop.size || 'N/A'}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {prop.vda_approval_number ? (
                                <p className="text-xs font-mono text-green-400 bg-green-950/50 px-1.5 py-0.5 rounded border border-green-800/40 w-fit">
                                  VDA: {prop.vda_approval_number}
                                </p>
                              ) : (
                                <p className="text-xs text-slate-500">No VDA No.</p>
                              )}
                              <div className="text-xs text-slate-400">
                                Docs: {prop.docs?.filter(d => d.verified).length || 0}/{prop.docs?.length || 0}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(prop.verification_status)}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-blue-500/50 text-blue-400 hover:bg-blue-500/10"
                                onClick={() => handleOpenPropertyModal(prop)}
                                title="Edit Property"
                              >
                                <Edit className="h-4 w-4 mr-1" />
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-slate-700 text-slate-300 hover:bg-slate-800"
                                onClick={() => setSelectedProperty(prop)}
                                title="View Details"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:text-red-300"
                                onClick={() => setConfirmDialog({
                                  type: 'property',
                                  id: prop.id,
                                  title: 'Delete Property',
                                  description: `Are you sure you want to delete "${prop.title}"? This will permanently remove the property from the database and public pages.`,
                                  endpoint: `/api/admin/properties/${prop.id}`
                                })}
                                title="Delete Property"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Buyer Leads Tab — Full CRM Pipeline & Direct Management */}
          <TabsContent value="buyer-leads">
            <BuyerLeadsCRM
              leads={buyerLeads}
              agents={agents}
              onRefresh={loadBuyerLeads}
              onUpdateLead={handleUpdateBuyerLead}
              onDeleteLead={(lead) => setConfirmDialog({
                type: 'lead',
                id: lead.id,
                title: 'Delete Buyer Lead',
                description: `Are you sure you want to delete lead for ${lead.fullName}?`,
                endpoint: `/api/admin/buyer-leads/${lead.id}`
              })}
              localitiesList={ALL_LOCALITIES_LIST}
            />
          </TabsContent>

          {/* Blog Tab */}
          <TabsContent value="blog">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Megaphone className="h-5 w-5 text-emerald-500" />
                      Blog Management
                    </CardTitle>
                    <CardDescription className="text-slate-400">
                      Create and manage professional blog posts for PropertyPass.
                    </CardDescription>
                  </div>
                  <Button
                    className="bg-green-600 hover:bg-green-700 font-semibold"
                    onClick={() => handleOpenBlogEditor()}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    New Post
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-slate-700">
                        <TableHead className="text-slate-400">Post Title</TableHead>
                        <TableHead className="text-slate-400">Category</TableHead>
                        <TableHead className="text-slate-400">Status</TableHead>
                        <TableHead className="text-slate-400">Date</TableHead>
                        <TableHead className="text-slate-400 text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {blogPosts.map(post => (
                        <TableRow key={post.id} className="border-slate-700">
                          <TableCell className="font-medium text-white max-w-[300px] truncate">
                            {post.title}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="border-emerald-500 text-emerald-400">
                              {post.category}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {post.status === 'published' ? (
                              <Badge className="bg-green-500 text-white">Published</Badge>
                            ) : (
                              <Badge className="bg-slate-700 text-white">Draft</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-slate-400 text-sm">
                            {formatDate(post.created_at)}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-slate-700 text-slate-300 h-8"
                                onClick={() => handleOpenBlogEditor(post)}
                              >
                                <Edit className="h-3.5 w-3.5 mr-1" /> Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-red-500/50 text-red-400 hover:bg-red-500/10 h-8"
                                onClick={() => handleDeletePost(post.id)}
                              >
                                <Trash2 className="h-3.5 w-3.5 mr-1" /> Delete
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                      {blogPosts.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center py-12 text-slate-500">
                            No blog posts found. Create your first post!
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* WhatsApp & Circle Rate Leads CRM Tab */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <TabsContent value="whatsapp-leads" className="space-y-6">
            {/* Lead Stats Cards */}
            {(() => {
              const totalLeads = whatsappLeads.length
              const circleRateLeads = whatsappLeads.filter(l => (l.source_page || '').toLowerCase().includes('circle')).length
              const calculatorLeads = whatsappLeads.filter(l => (l.source_page || '').toLowerCase().includes('calculator')).length
              const newLeads = whatsappLeads.filter(l => l.status === 'new' || !l.status).length
              const convertedLeads = whatsappLeads.filter(l => l.status === 'converted').length
              const todayLeads = whatsappLeads.filter(l => {
                const d = new Date(l.created_at)
                const t = new Date()
                return d.toDateString() === t.toDateString()
              }).length

              return (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    <Card className="bg-gradient-to-br from-green-900/60 to-slate-950 border-green-700/50">
                      <CardContent className="p-4 text-center">
                        <MessageCircle className="h-7 w-7 mx-auto text-green-400 mb-2" />
                        <p className="text-2xl font-black text-white">{totalLeads}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-green-400/70 mt-1">Total WhatsApp Leads</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-blue-900/60 to-slate-950 border-blue-700/50">
                      <CardContent className="p-4 text-center">
                        <Scale className="h-7 w-7 mx-auto text-blue-400 mb-2" />
                        <p className="text-2xl font-black text-white">{circleRateLeads}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-blue-400/70 mt-1">Circle Rate Guide</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-purple-900/60 to-slate-950 border-purple-700/50">
                      <CardContent className="p-4 text-center">
                        <IndianRupee className="h-7 w-7 mx-auto text-purple-400 mb-2" />
                        <p className="text-2xl font-black text-white">{calculatorLeads}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400/70 mt-1">Calculator Leads</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-yellow-900/60 to-slate-950 border-yellow-700/50">
                      <CardContent className="p-4 text-center">
                        <AlertCircle className="h-7 w-7 mx-auto text-yellow-400 mb-2" />
                        <p className="text-2xl font-black text-white">{newLeads}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-yellow-400/70 mt-1">New / Uncontacted</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-emerald-900/60 to-slate-950 border-emerald-700/50">
                      <CardContent className="p-4 text-center">
                        <CheckCircle2 className="h-7 w-7 mx-auto text-emerald-400 mb-2" />
                        <p className="text-2xl font-black text-white">{convertedLeads}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400/70 mt-1">Converted</p>
                      </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-cyan-900/60 to-slate-950 border-cyan-700/50">
                      <CardContent className="p-4 text-center">
                        <TrendingUp className="h-7 w-7 mx-auto text-cyan-400 mb-2" />
                        <p className="text-2xl font-black text-white">{todayLeads}</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-cyan-400/70 mt-1">Today&apos;s Leads</p>
                      </CardContent>
                    </Card>
                  </div>
                </>
              )
            })()}

            {/* Search, Filter & Export Bar */}
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row gap-3 items-center">
                  <div className="relative flex-1 w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="Search by phone, locality, intent message..."
                      className="pl-10 bg-slate-950 border-slate-700 text-white placeholder:text-slate-500"
                      value={waSearchTerm}
                      onChange={(e) => setWaSearchTerm(e.target.value)}
                    />
                  </div>
                  <Select value={waSourceFilter} onValueChange={setWaSourceFilter}>
                    <SelectTrigger className="w-full md:w-[200px] bg-slate-950 border-slate-700 text-white">
                      <SelectValue placeholder="Filter by Source" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                      <SelectItem value="all">All Sources</SelectItem>
                      <SelectItem value="circle-rate-guide">Circle Rate Guide</SelectItem>
                      <SelectItem value="calculator">Circle Rate Calculator</SelectItem>
                      <SelectItem value="locality">Locality Listing</SelectItem>
                      <SelectItem value="floating-cta">Floating CTA</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={waStatusFilter} onValueChange={setWaStatusFilter}>
                    <SelectTrigger className="w-full md:w-[180px] bg-slate-950 border-slate-700 text-white">
                      <SelectValue placeholder="Filter by Status" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="new">🟡 New</SelectItem>
                      <SelectItem value="in_progress">🔵 In Progress</SelectItem>
                      <SelectItem value="converted">🟢 Converted</SelectItem>
                      <SelectItem value="archived">⚫ Archived</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    className="border-green-600 text-green-400 hover:bg-green-600/20 whitespace-nowrap gap-2"
                    onClick={() => {
                      window.open('/api/admin/whatsapp-leads?format=csv', '_blank')
                    }}
                  >
                    <Download className="h-4 w-4" /> Export CSV
                  </Button>
                  <Button
                    variant="ghost"
                    className="text-slate-400 hover:text-white"
                    onClick={loadWhatsAppLeads}
                  >
                    <Loader2 className="h-4 w-4 mr-1" /> Refresh
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Leads Table */}
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-slate-700 hover:bg-slate-900">
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Date & Time</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Source Page</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Property &amp; Agent</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Locality</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Intent / Message</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Phone</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Status</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Admin Notes</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {whatsappLeads
                        .filter(lead => {
                          const search = waSearchTerm.toLowerCase()
                          const matchSearch = !search || 
                            (lead.phone || '').toLowerCase().includes(search) ||
                            (lead.locality || '').toLowerCase().includes(search) ||
                            (lead.intent_message || lead.message || '').toLowerCase().includes(search) ||
                            (lead.property_title || '').toLowerCase().includes(search) ||
                            (lead.agent_name || '').toLowerCase().includes(search) ||
                            (lead.agent_phone || '').toLowerCase().includes(search) ||
                            (lead.source_page || '').toLowerCase().includes(search)
                          
                          let matchSource = true
                          if (waSourceFilter === 'circle-rate-guide') matchSource = (lead.source_page || '').toLowerCase().includes('circle rate guide')
                          else if (waSourceFilter === 'calculator') matchSource = (lead.source_page || '').toLowerCase().includes('calculator')
                          else if (waSourceFilter === 'locality') matchSource = (lead.source_page || '').toLowerCase().includes('locality')
                          else if (waSourceFilter === 'floating-cta') matchSource = (lead.source_page || '').toLowerCase().includes('floating')

                          let matchStatus = true
                          if (waStatusFilter !== 'all') matchStatus = (lead.status || 'new') === waStatusFilter

                          return matchSearch && matchSource && matchStatus
                        })
                        .map((lead, idx) => {
                          const sourceBadgeColor = (lead.source_page || '').toLowerCase().includes('circle rate guide')
                            ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                            : (lead.source_page || '').toLowerCase().includes('calculator')
                            ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                            : (lead.source_page || '').toLowerCase().includes('locality')
                            ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                            : 'bg-green-500/20 text-green-300 border-green-500/30'
                          
                          const statusColor = {
                            'new': 'bg-yellow-500/20 text-yellow-300',
                            'in_progress': 'bg-blue-500/20 text-blue-300',
                            'converted': 'bg-green-500/20 text-green-300',
                            'archived': 'bg-slate-500/20 text-slate-400'
                          }

                          return (
                            <TableRow key={lead.id || idx} className="border-slate-700 hover:bg-slate-800/50">
                              <TableCell className="text-xs text-slate-300 whitespace-nowrap">
                                <div className="flex items-center gap-1.5">
                                  <Calendar className="h-3 w-3 text-slate-500" />
                                  {new Date(lead.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: '2-digit' })}
                                </div>
                                <span className="text-[10px] text-slate-500 ml-4.5">
                                  {new Date(lead.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </TableCell>
                              <TableCell>
                                <Badge variant="outline" className={`text-[10px] font-bold uppercase tracking-wider ${sourceBadgeColor}`}>
                                  {lead.source_page || 'Unknown'}
                                </Badge>
                              </TableCell>
                              <TableCell className="max-w-[190px]">
                                {lead.property_title || lead.agent_name ? (
                                  <div className="space-y-0.5">
                                    {lead.property_title && (
                                      <p className="text-xs font-bold text-white line-clamp-1" title={lead.property_title}>
                                        {lead.property_title}
                                      </p>
                                    )}
                                    {lead.agent_name && (
                                      <p className="text-[11px] text-emerald-300 font-semibold">
                                        Agent: {lead.agent_name}
                                        {lead.agent_phone ? ` (${lead.agent_phone})` : ''}
                                      </p>
                                    )}
                                  </div>
                                ) : (
                                  <span className="text-xs text-slate-500">—</span>
                                )}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-1 text-xs text-slate-300">
                                  <MapPin className="h-3 w-3 text-green-500 flex-shrink-0" />
                                  <span className="truncate max-w-[120px]">{lead.locality || '—'}</span>
                                </div>
                              </TableCell>
                              <TableCell className="max-w-[200px]">
                                <p className="text-xs text-slate-300 line-clamp-2">{lead.intent_message || lead.message || '—'}</p>
                              </TableCell>
                              <TableCell>
                                {(() => {
                                  const p = (lead.phone || '').trim()
                                  const isAdminNum = p.includes('8400565666')
                                  const isUncaptured = !p || p === 'Not Captured' || p === '—'
                                  if (isUncaptured || isAdminNum) {
                                    return (
                                      <span className="text-xs font-mono text-amber-400/80 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/40" title={isAdminNum ? "Logged before phone-capture modal was added" : "Visitor clicked WhatsApp without entering phone"}>
                                        {isAdminNum ? '⚠️ Admin (Old)' : '⚠️ Not Captured'}
                                      </span>
                                    )
                                  }
                                  return (
                                    <div className="flex flex-col">
                                      {lead.visitor_name && <span className="text-[11px] font-bold text-slate-200">{lead.visitor_name}</span>}
                                      <span className="text-xs font-mono font-bold text-green-400">{p}</span>
                                    </div>
                                  )
                                })()}
                              </TableCell>
                              <TableCell>
                                <Select 
                                  value={lead.status || 'new'} 
                                  onValueChange={(val) => handleUpdateWaLeadStatus(lead.id, val, lead.admin_notes)}
                                >
                                  <SelectTrigger className={`w-[130px] h-7 text-[10px] font-bold uppercase border-none ${statusColor[lead.status || 'new'] || statusColor['new']}`}>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-slate-900 border-slate-800 text-white">
                                    <SelectItem value="new">🟡 New</SelectItem>
                                    <SelectItem value="in_progress">🔵 In Progress</SelectItem>
                                    <SelectItem value="converted">🟢 Converted</SelectItem>
                                    <SelectItem value="archived">⚫ Archived</SelectItem>
                                  </SelectContent>
                                </Select>
                              </TableCell>
                              <TableCell className="max-w-[180px]">
                                <Input
                                  className="bg-slate-950 border-slate-700 text-xs text-slate-300 h-7 placeholder:text-slate-600"
                                  placeholder="Add notes..."
                                  defaultValue={lead.admin_notes || ''}
                                  onBlur={(e) => {
                                    if (e.target.value !== (lead.admin_notes || '')) {
                                      handleUpdateWaLeadStatus(lead.id, lead.status || 'new', e.target.value)
                                    }
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      handleUpdateWaLeadStatus(lead.id, lead.status || 'new', e.target.value)
                                      e.target.blur()
                                    }
                                  }}
                                />
                              </TableCell>
                              <TableCell className="text-right">
                                {(() => {
                                  const p = (lead.phone || '').trim()
                                  const isAdminNum = p.includes('8400565666')
                                  const isUncaptured = !p || p === 'Not Captured' || p === '—'
                                  const disabled = isUncaptured || isAdminNum
                                  const cleanPhone = p.replace(/\D/g, '')

                                  return (
                                    <div className="flex items-center justify-end gap-1.5">
                                      {lead.agent_phone && (
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          className="border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/20 h-7 text-[10px] gap-1 font-bold"
                                          title={`Forward lead to ${lead.agent_name || 'Agent'}`}
                                          onClick={() => {
                                            const agPhone = lead.agent_phone.replace(/\D/g, '').slice(-10)
                                            const forwardMsg = `Hi ${lead.agent_name || 'Partner'}, new buyer enquiry from PropertyPass for your listing "${lead.property_title || lead.locality}":\nBuyer: ${lead.visitor_name || 'Interested Buyer'}\nPhone: ${lead.phone || 'Enquired via WhatsApp'}\nMessage: ${lead.intent_message || lead.message || 'Wants details'}\nPlease follow up and update status.`
                                            window.open(`https://wa.me/91${agPhone}?text=${encodeURIComponent(forwardMsg)}`, '_blank')
                                          }}
                                        >
                                          <ExternalLink className="h-3 w-3" /> Send to Agent
                                        </Button>
                                      )}
                                      <Button
                                        size="sm"
                                        disabled={disabled}
                                        className={`${disabled ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white'} h-7 text-[10px] gap-1 font-bold`}
                                        onClick={() => {
                                          if (disabled) return
                                          window.open(`https://wa.me/${cleanPhone.startsWith('91') ? cleanPhone : '91' + cleanPhone}`, '_blank')
                                        }}
                                      >
                                        <MessageCircle className="h-3 w-3" /> Chat
                                      </Button>
                                    </div>
                                  )
                                })()}
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      {whatsappLeads.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={9} className="text-center py-16">
                            <MessageSquareText className="h-12 w-12 mx-auto text-slate-600 mb-3" />
                            <p className="text-slate-400 font-bold">No WhatsApp leads yet</p>
                            <p className="text-slate-500 text-xs mt-1">Leads will appear here when users click any WhatsApp CTA on the site</p>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ═══════════════════════════════════════════════════════════ */}
          {/* Circle Rates & Price Guide Tab */}
          {/* ═══════════════════════════════════════════════════════════ */}
          <TabsContent value="circle-rates" className="space-y-6">
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Scale className="h-5 w-5 text-green-400" />
                      Varanasi Circle Rate Master Reference (2025-26)
                    </CardTitle>
                    <CardDescription className="text-slate-400 mt-1">
                      Official circle rates per sq. metre for all Varanasi localities — used in stamp duty calculations
                    </CardDescription>
                  </div>
                  <div className="relative w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <Input
                      placeholder="Search locality name..."
                      className="pl-10 bg-slate-950 border-slate-700 text-white placeholder:text-slate-500"
                      value={circleRateSearch}
                      onChange={(e) => setCircleRateSearch(e.target.value)}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
                  <Table>
                    <TableHeader className="sticky top-0 bg-slate-900 z-10">
                      <TableRow className="border-slate-700">
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">#</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Locality / Area</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest text-right">Residential (₹/sq.m)</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest text-right">Commercial (₹/sq.m)</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest text-right">Residential (₹/sq.ft)</TableHead>
                        <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest text-center">Zone</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {[
                        { area: 'Sigra', resM: 42000, comM: 56000, zone: 'A' },
                        { area: 'Lanka', resM: 38000, comM: 50000, zone: 'A' },
                        { area: 'Bhelupur', resM: 36000, comM: 48000, zone: 'A' },
                        { area: 'Mahmoorganj', resM: 35000, comM: 46000, zone: 'A' },
                        { area: 'Nadesar', resM: 34000, comM: 45000, zone: 'A' },
                        { area: 'Cantonment (Cantt)', resM: 40000, comM: 55000, zone: 'A' },
                        { area: 'Godowlia', resM: 45000, comM: 60000, zone: 'A+' },
                        { area: 'Dashashwamedh', resM: 44000, comM: 58000, zone: 'A+' },
                        { area: 'Kabir Chaura', resM: 30000, comM: 42000, zone: 'B' },
                        { area: 'Sarnath', resM: 22000, comM: 30000, zone: 'B' },
                        { area: 'Pandeypur', resM: 28000, comM: 38000, zone: 'B' },
                        { area: 'Parao', resM: 18000, comM: 25000, zone: 'C' },
                        { area: 'Manduadih', resM: 26000, comM: 36000, zone: 'B' },
                        { area: 'Shivpur', resM: 20000, comM: 28000, zone: 'B' },
                        { area: 'Ramnagar', resM: 14000, comM: 20000, zone: 'C' },
                        { area: 'Pindra', resM: 8000, comM: 12000, zone: 'D' },
                        { area: 'Cholapur', resM: 9000, comM: 13000, zone: 'D' },
                        { area: 'Arajiline', resM: 10000, comM: 15000, zone: 'C' },
                        { area: 'Rohania', resM: 16000, comM: 22000, zone: 'C' },
                        { area: 'Sunderpur', resM: 18000, comM: 24000, zone: 'B' },
                        { area: 'Lohta', resM: 12000, comM: 18000, zone: 'C' },
                        { area: 'Chaukaghat', resM: 32000, comM: 44000, zone: 'A' },
                        { area: 'Maldahiya', resM: 33000, comM: 44000, zone: 'A' },
                        { area: 'Lahartara', resM: 15000, comM: 22000, zone: 'C' },
                        { area: 'Durgakund', resM: 36000, comM: 48000, zone: 'A' },
                        { area: 'Assi Ghat', resM: 38000, comM: 50000, zone: 'A' },
                        { area: 'Tulsi Ghat', resM: 35000, comM: 46000, zone: 'A' },
                        { area: 'Chetganj', resM: 28000, comM: 38000, zone: 'B' },
                        { area: 'Badi Bazaar', resM: 30000, comM: 40000, zone: 'B' },
                        { area: 'Jaitpura', resM: 12000, comM: 18000, zone: 'C' },
                        { area: 'Susuwahi', resM: 20000, comM: 28000, zone: 'B' },
                        { area: 'Harahua', resM: 7000, comM: 10000, zone: 'D' },
                        { area: 'Kashi Vidyapeeth', resM: 25000, comM: 34000, zone: 'B' },
                        { area: 'BHU Campus Area', resM: 36000, comM: 48000, zone: 'A' },
                        { area: 'Orderly Bazaar', resM: 32000, comM: 42000, zone: 'A' },
                        { area: 'Naria', resM: 11000, comM: 16000, zone: 'C' },
                        { area: 'Chandpur', resM: 10000, comM: 15000, zone: 'C' },
                        { area: 'Babatpur', resM: 14000, comM: 20000, zone: 'C' },
                        { area: 'Sewapuri', resM: 7500, comM: 11000, zone: 'D' },
                        { area: 'Badagaon', resM: 8500, comM: 12500, zone: 'D' },
                      ]
                        .filter(r => !circleRateSearch || r.area.toLowerCase().includes(circleRateSearch.toLowerCase()))
                        .map((row, i) => {
                          const zoneColor = {
                            'A+': 'bg-red-500/20 text-red-300',
                            'A': 'bg-amber-500/20 text-amber-300',
                            'B': 'bg-blue-500/20 text-blue-300',
                            'C': 'bg-green-500/20 text-green-300',
                            'D': 'bg-slate-500/20 text-slate-300'
                          }
                          return (
                            <TableRow key={row.area} className="border-slate-700 hover:bg-slate-800/50">
                              <TableCell className="text-xs text-slate-500 font-mono">{i + 1}</TableCell>
                              <TableCell className="text-sm font-bold text-white">{row.area}</TableCell>
                              <TableCell className="text-right text-sm font-bold text-green-400">₹{row.resM.toLocaleString('en-IN')}</TableCell>
                              <TableCell className="text-right text-sm font-bold text-blue-400">₹{row.comM.toLocaleString('en-IN')}</TableCell>
                              <TableCell className="text-right text-xs text-slate-400">₹{Math.round(row.resM / 10.764).toLocaleString('en-IN')}</TableCell>
                              <TableCell className="text-center">
                                <Badge className={`text-[10px] font-black uppercase tracking-wider border-none ${zoneColor[row.zone] || zoneColor['C']}`}>
                                  Zone {row.zone}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          )
                        })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Stamp Duty Reference Card */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <IndianRupee className="h-5 w-5 text-green-400" />
                  Stamp Duty & Registration Fee Structure — Varanasi (UP)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-700">
                      <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest">Category</TableHead>
                      <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest text-right">Stamp Duty</TableHead>
                      <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest text-right">Registration Fee</TableHead>
                      <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-widest text-right">Total Charges</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      { category: 'Male Buyer', stamp: '7%', reg: '1%', total: '8%' },
                      { category: 'Female Buyer', stamp: '6%', reg: '1%', total: '7%' },
                      { category: 'Joint (Male + Female)', stamp: '6.5%', reg: '1%', total: '7.5%' },
                      { category: 'SC/ST Buyer', stamp: '5%', reg: '1%', total: '6%' },
                      { category: 'Agricultural Land', stamp: '7%', reg: '1%', total: '8%' },
                      { category: 'Gift Deed (Family)', stamp: '₹5,000 flat', reg: '1%', total: '₹5,000 + 1%' },
                      { category: 'Power of Attorney (GPA)', stamp: '₹100-500', reg: '₹100', total: '₹200-600' },
                    ].map((row) => (
                      <TableRow key={row.category} className="border-slate-700 hover:bg-slate-800/50">
                        <TableCell className="text-sm font-bold text-white">{row.category}</TableCell>
                        <TableCell className="text-right text-sm font-bold text-green-400">{row.stamp}</TableCell>
                        <TableCell className="text-right text-sm text-blue-400">{row.reg}</TableCell>
                        <TableCell className="text-right text-sm font-black text-amber-400">{row.total}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

        </Tabs>
      </main>
    </div>

      {/* Property Detail Dialog */}
      <Dialog open={!!selectedProperty} onOpenChange={() => setSelectedProperty(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedProperty?.title}
              {getStatusBadge(selectedProperty?.verification_status)}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {selectedProperty?.location} • {formatPrice(selectedProperty?.price)}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Property Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-800/50 rounded-lg space-y-1">
                <p className="text-sm text-slate-400">Added By (Agent)</p>
                <p className="font-bold text-white">{selectedProperty?.agent_name || 'Unknown'}</p>
                {selectedProperty?.agent_agency && (
                  <p className="text-xs text-slate-400">{selectedProperty.agent_agency}</p>
                )}
                {selectedProperty?.agent_phone && (
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={`tel:${selectedProperty.agent_phone}`}
                      className="text-xs font-mono text-cyan-300 hover:underline flex items-center gap-1"
                    >
                      <Phone className="h-3 w-3" /> {selectedProperty.agent_phone}
                    </a>
                    <a
                      href={`https://wa.me/91${selectedProperty.agent_phone.replace(/\D/g, '').slice(-10)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] bg-green-600/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded font-bold"
                    >
                      WhatsApp Agent
                    </a>
                  </div>
                )}
                {selectedProperty?.agent_email && (
                  <p className="text-xs text-slate-400">{selectedProperty.agent_email}</p>
                )}
              </div>
              <div className="p-4 bg-slate-800/50 rounded-lg space-y-1">
                <p className="text-sm text-slate-400">Created &amp; Public Contact</p>
                <p className="font-medium">{formatDate(selectedProperty?.created_at)}</p>
                <p className="text-xs text-emerald-400 font-semibold pt-1">
                  Public Listing Contact: {selectedProperty?.owner_contact || '8400565666'}
                </p>
              </div>
            </div>

            {selectedProperty?.description && (
              <div>
                <p className="text-sm text-slate-400 mb-2">Description</p>
                <p className="text-slate-300">{selectedProperty.description}</p>
              </div>
            )}

            {/* Documents */}
            <div>
              <p className="text-sm text-slate-400 mb-3">Documents</p>
              <div className="space-y-3">
                {selectedProperty?.docs?.map((doc, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-between p-4 rounded-lg border ${doc.flagged
                      ? 'bg-orange-500/20 border-orange-500'
                      : doc.verified
                        ? 'bg-green-500/20 border-green-500'
                        : doc.uploaded
                          ? 'bg-yellow-500/20 border-yellow-500'
                          : 'bg-slate-800/50 border-slate-700'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {doc.flagged ? (
                        <AlertTriangle className="h-5 w-5 text-orange-500" />
                      ) : doc.verified ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      ) : doc.uploaded ? (
                        <Clock className="h-5 w-5 text-yellow-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-slate-500" />
                      )}
                      <div>
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-xs text-slate-400">
                          {doc.flagged
                            ? `Flagged: ${doc.flagReason}`
                            : doc.verified
                              ? 'Verified'
                              : doc.uploaded
                                ? `Uploaded: ${doc.fileName || 'File'}`
                                : 'Not Uploaded'}
                        </p>
                        {doc.uploadedAt && (
                          <p className="text-xs text-slate-500">{formatDate(doc.uploadedAt)}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {doc.uploaded && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-slate-700 text-slate-300"
                          onClick={() => viewDocument(selectedProperty.id, doc.type)}
                        >
                          <Eye className="h-4 w-4 mr-1" /> View
                        </Button>
                      )}
                      {doc.uploaded && !doc.verified && (
                        <>
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleDocVerification(selectedProperty.id, doc.type, true)}
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          {!doc.flagged && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-orange-500 text-orange-400 hover:bg-orange-500/20"
                              onClick={() => setFlagDialog({
                                propertyId: selectedProperty.id,
                                docType: doc.type,
                                docName: doc.name
                              })}
                            >
                              <Flag className="h-4 w-4" />
                            </Button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-slate-700 justify-between items-center">
              <Button
                variant="outline"
                className="border-red-500/50 text-red-500 hover:bg-red-500/10 hover:border-red-500"
                onClick={() => {
                  setConfirmDialog({
                    type: 'property',
                    id: selectedProperty?.id,
                    title: 'Delete Property',
                    description: `Are you sure you want to delete "${selectedProperty?.title}"? This cannot be undone.`,
                    endpoint: `/api/admin/properties/${selectedProperty?.id}`
                  })
                }}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Post
              </Button>
              <div className="flex gap-3">
                <Button
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => handlePropertyVerification(selectedProperty?.id, 'verified')}
                  disabled={selectedProperty?.docs?.filter(d => d.verified).length < 3}
                >
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  Approve Property
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handlePropertyVerification(selectedProperty?.id, 'rejected')}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Reject Property
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Document Viewer Dialog */}
      <Dialog open={!!documentViewer} onOpenChange={() => setDocumentViewer(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {documentViewer?.name} - {documentViewer?.fileName}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              Uploaded: {formatDate(documentViewer?.uploadedAt)} •
              Size: {documentViewer?.fileSize ? `${(documentViewer.fileSize / 1024).toFixed(1)} KB` : 'Unknown'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Document Status */}
            <div className="flex items-center gap-4">
              {documentViewer?.verified ? (
                <Badge className="bg-green-500"><CheckCircle2 className="h-3 w-3 mr-1" />Verified</Badge>
              ) : documentViewer?.flagged ? (
                <Badge className="bg-orange-500"><AlertTriangle className="h-3 w-3 mr-1" />Flagged: {documentViewer.flagReason}</Badge>
              ) : (
                <Badge className="bg-yellow-500"><Clock className="h-3 w-3 mr-1" />Pending Review</Badge>
              )}
            </div>

            {/* Document Preview */}
            <div className="bg-slate-950 rounded-lg p-4 min-h-[400px] flex items-center justify-center">
              {loadingDoc ? (
                <Loader2 className="h-8 w-8 animate-spin text-slate-500" />
              ) : documentViewer?.fileData ? (
                documentViewer.mimeType?.startsWith('image/') ? (
                  <img
                    src={documentViewer.fileData}
                    alt={documentViewer.name}
                    className="max-h-[500px] max-w-full object-contain rounded"
                  />
                ) : documentViewer.mimeType === 'application/pdf' ? (
                  <iframe
                    src={documentViewer.fileData}
                    className="w-full h-[500px] rounded"
                    title={documentViewer.name}
                  />
                ) : (
                  <div className="text-center">
                    <FileText className="h-16 w-16 text-slate-500 mx-auto mb-4" />
                    <p className="text-slate-400">Preview not available for this file type</p>
                    <p className="text-slate-500 text-sm">{documentViewer.mimeType}</p>
                    <Button
                      className="mt-4"
                      onClick={() => {
                        const link = document.createElement('a')
                        link.href = documentViewer.fileData
                        link.download = documentViewer.fileName
                        link.click()
                      }}
                    >
                      <Download className="h-4 w-4 mr-2" /> Download File
                    </Button>
                  </div>
                )
              ) : (
                <div className="text-center">
                  <FileWarning className="h-16 w-16 text-slate-500 mx-auto mb-4" />
                  <p className="text-slate-400">No file data available</p>
                  <p className="text-slate-500 text-sm">Document metadata exists but file was not uploaded</p>
                </div>
              )}
            </div>

            {/* Admin Notes */}
            <div>
              <p className="text-sm text-slate-400 mb-2">Admin Notes</p>
              <Textarea
                placeholder="Add notes about this document..."
                className="bg-slate-800 border-slate-700 text-white"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" className="border-slate-700" onClick={() => setDocumentViewer(null)}>
              Close
            </Button>
            {documentViewer?.fileData && (
              <Button
                variant="outline"
                className="border-slate-700"
                onClick={() => {
                  const link = document.createElement('a')
                  link.href = documentViewer.fileData
                  link.download = documentViewer.fileName || 'document'
                  link.click()
                }}
              >
                <Download className="h-4 w-4 mr-2" /> Download
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Flag Document Dialog */}
      <Dialog open={!!flagDialog} onOpenChange={() => setFlagDialog(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-orange-400">
              <Flag className="h-5 w-5" />
              Flag Document: {flagDialog?.docName}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              Flag this document as suspicious or problematic
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-400 mb-2">Severity</p>
              <Select value={flagSeverity} onValueChange={setFlagSeverity}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-800">
                  <SelectItem value="low">Low - Minor Issue</SelectItem>
                  <SelectItem value="medium">Medium - Needs Review</SelectItem>
                  <SelectItem value="high">High - Suspicious</SelectItem>
                  <SelectItem value="critical">Critical - Potential Fraud</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <p className="text-sm text-slate-400 mb-2">Reason for Flagging *</p>
              <Textarea
                placeholder="Describe why this document is being flagged..."
                className="bg-slate-800 border-slate-700 text-white"
                value={flagReason}
                onChange={(e) => setFlagReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" className="border-slate-700" onClick={() => setFlagDialog(null)}>
              Cancel
            </Button>
            <Button
              className="bg-orange-600 hover:bg-orange-700"
              onClick={handleFlagDocument}
              disabled={!flagReason}
            >
              <Flag className="h-4 w-4 mr-2" />
              Flag Document
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Blog Editor Dialog */}
      <Dialog open={blogEditorOpen} onOpenChange={setBlogEditorOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-emerald-500" />
              {editingPost ? 'Edit Blog Post' : 'Create New Blog Post'}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {editingPost ? 'Update your existing blog post details.' : 'Fill in the details to publish a new professional blog post.'}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSavePost} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-slate-400 block mb-2">Post Title *</label>
                  <Input
                    required
                    placeholder="Enter a catchy title..."
                    className="bg-slate-800 border-slate-700 text-white"
                    value={blogFormData.title}
                    onChange={(e) => setBlogFormData({ ...blogFormData, title: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-400 block mb-2">URL / Slug</label>
                  <Input
                    placeholder="e.g. varanasi-property-guide (optional)"
                    className="bg-slate-800 border-slate-700 text-white"
                    value={blogFormData.slug}
                    onChange={(e) => setBlogFormData({ ...blogFormData, slug: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-400 block mb-2">Category *</label>
                  <Select
                    value={blogFormData.category}
                    onValueChange={(val) => setBlogFormData({ ...blogFormData, category: val })}
                  >
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                      <SelectItem value="Property Tips">Property Tips</SelectItem>
                      <SelectItem value="Market Updates">Market Updates</SelectItem>
                      <SelectItem value="Legal Guide">Legal Guide</SelectItem>
                      <SelectItem value="Investment">Investment</SelectItem>
                      <SelectItem value="Varanasi Real Estate">Varanasi Real Estate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-slate-400 block mb-2">Status</label>
                  <Select
                    value={blogFormData.status}
                    onValueChange={(val) => setBlogFormData({ ...blogFormData, status: val })}
                  >
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-slate-400 block mb-2">Tags (comma separated)</label>
                  <Input
                    placeholder="e.g. varanasi, real estate, plots"
                    className="bg-slate-800 border-slate-700 text-white"
                    value={blogFormData.tags}
                    onChange={(e) => setBlogFormData({ ...blogFormData, tags: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-slate-400 block mb-2">Cover Image URL / Upload</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="https://images.pexels.com/..."
                      className="bg-slate-800 border-slate-700 text-white"
                      value={blogFormData.coverImage}
                      onChange={(e) => setBlogFormData({ ...blogFormData, coverImage: e.target.value })}
                    />
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        id="cover-upload"
                        onChange={handleCoverImageUpload}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        className="border-slate-700"
                        onClick={() => document.getElementById('cover-upload').click()}
                      >
                        <FilePlus2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  {blogFormData.coverImage && (
                    <div className="mt-2 relative group">
                      <img src={blogFormData.coverImage} className="h-20 w-full object-cover rounded border border-slate-700" />
                      <button
                        type="button"
                        className="absolute top-1 right-1 bg-red-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => setBlogFormData({ ...blogFormData, coverImage: '' })}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
                <div>
                  <label className="text-sm text-slate-400 block mb-2">Short Excerpt (Search Results/Cards)</label>
                  <Textarea
                    placeholder="Briefly describe what this post is about..."
                    className="bg-slate-800 border-slate-700 text-white h-[80px]"
                    value={blogFormData.excerpt}
                    onChange={(e) => setBlogFormData({ ...blogFormData, excerpt: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-slate-400 block">Full Content {isHtmlMode ? '(HTML Editor)' : '(Visual Editor)'} *</label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="text-xs text-blue-400 hover:text-blue-300 mr-2"
                    onClick={() => setIsHtmlMode(!isHtmlMode)}
                  >
                    {isHtmlMode ? <Type className="h-3 w-3 mr-1" /> : <Code className="h-3 w-3 mr-1" />}
                    {isHtmlMode ? 'Visual Editor' : 'HTML Editor'}
                  </Button>
                  <input
                    type="file"
                    accept="image/*"
                    id="editor-image-upload"
                    className="hidden"
                    onChange={handleEditorImageUpload}
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="text-xs text-green-400 hover:text-green-300"
                    onClick={() => document.getElementById('editor-image-upload').click()}
                  >
                    <Plus className="h-3 w-3 mr-1" /> Add Image to Content
                  </Button>
                </div>
              </div>
              <div className={`rounded-lg overflow-hidden min-h-[400px] ${isHtmlMode ? 'bg-slate-950 border border-slate-700' : 'bg-white text-gray-900'}`}>
                {isHtmlMode ? (
                  <Textarea
                    className="w-full h-[390px] p-4 bg-transparent text-slate-300 font-mono text-sm border-none focus-visible:ring-0 focus-visible:ring-offset-0 resize-none min-h-[400px]"
                    value={blogFormData.content}
                    onChange={(e) => setBlogFormData({ ...blogFormData, content: e.target.value })}
                    placeholder="<p>Write your raw HTML here...</p>"
                  />
                ) : (
                  <div className="h-[350px] overflow-y-auto w-full">
                    <JoditEditor
                      value={blogFormData.content}
                      config={{
                        readonly: false,
                        height: 350,
                        placeholder: 'Start writing your professional blog post...',
                        style: {
                          background: '#fff',
                          color: '#000'
                        }
                      }}
                      onBlur={(newContent) => setBlogFormData({ ...blogFormData, content: newContent })}
                      onChange={() => {}}
                    />
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="gap-2 pt-4 border-t border-slate-700">
              <Button
                type="button"
                variant="outline"
                className="border-slate-700"
                onClick={() => setBlogEditorOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-green-600 hover:bg-green-700 min-w-[120px]"
                disabled={blogLoading}
              >
                {blogLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                )}
                {editingPost ? 'Update Post' : 'Create Post'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Property Create/Edit Modal */}
      <Dialog open={propertyModalOpen} onOpenChange={setPropertyModalOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-green-500" />
              {editingProperty ? 'Edit Property' : 'Upload New Plot / Flat'}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {editingProperty
                ? 'Update property details below. Changes will reflect on public pages immediately.'
                : 'Fill in the details to upload a new property. It will appear on public locality pages once saved.'}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveProperty} className="space-y-5 pt-2">
            {/* Row 1: Title & Type */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-medium text-slate-300">Property Title *</label>
                <Input
                  required
                  placeholder="e.g. Kashi Greens Ph-3 (VDA Approved Plot)"
                  className="bg-slate-800 border-slate-700 text-white"
                  value={propertyFormData.title}
                  onChange={(e) => setPropertyFormData(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Property Type *</label>
                <Select
                  value={propertyFormData.property_type}
                  onValueChange={(val) => setPropertyFormData(prev => ({ ...prev, property_type: val }))}
                >
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white">
                    <SelectItem value="plot">Plot / Land</SelectItem>
                    <SelectItem value="flat">Flat / Apartment</SelectItem>
                    <SelectItem value="house">House / Villa</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Row 2: Price, Size, VDA */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Price (₹) *</label>
                <Input
                  required
                  type="number"
                  placeholder="e.g. 2500000"
                  className="bg-slate-800 border-slate-700 text-white"
                  value={propertyFormData.price}
                  onChange={(e) => setPropertyFormData(prev => ({ ...prev, price: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Size</label>
                <Input
                  placeholder="e.g. 1200 sq.ft or 1200 - 3500 sq.ft"
                  className="bg-slate-800 border-slate-700 text-white"
                  value={propertyFormData.size}
                  onChange={(e) => setPropertyFormData(prev => ({ ...prev, size: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">VDA Approval No.</label>
                <Input
                  placeholder="e.g. VDA/2026/1234"
                  className="bg-slate-800 border-slate-700 text-white"
                  value={propertyFormData.vda_approval_number}
                  onChange={(e) => setPropertyFormData(prev => ({ ...prev, vda_approval_number: e.target.value }))}
                />
              </div>
            </div>

            {/* Row 3: Location & Locality */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Full Location / Address *</label>
                <Input
                  required
                  placeholder="e.g. Near NH-31 Highway, Pindra, Varanasi"
                  className="bg-slate-800 border-slate-700 text-white"
                  value={propertyFormData.location}
                  onChange={(e) => setPropertyFormData(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-slate-300">Locality (for page display) *</label>
                  <span className="text-[11px] text-green-400 font-mono">({ALL_LOCALITIES_LIST.length} Places Available)</span>
                </div>
                <Select
                  value={propertyFormData.locality}
                  onValueChange={(val) => setPropertyFormData(prev => ({ ...prev, locality: val }))}
                >
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue placeholder="Select Locality" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white max-h-[300px]">
                    {ALL_LOCALITIES_LIST.map((loc) => (
                      <SelectItem key={loc.slug} value={loc.slug}>
                        {loc.name} ({loc.slug})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Row 4: Bedrooms, Bathrooms (for flats) & Owner Contact */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Bedrooms</label>
                <Input
                  placeholder="e.g. 2"
                  className="bg-slate-800 border-slate-700 text-white"
                  value={propertyFormData.bedrooms}
                  onChange={(e) => setPropertyFormData(prev => ({ ...prev, bedrooms: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Bathrooms</label>
                <Input
                  placeholder="e.g. 2"
                  className="bg-slate-800 border-slate-700 text-white"
                  value={propertyFormData.bathrooms}
                  onChange={(e) => setPropertyFormData(prev => ({ ...prev, bathrooms: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Owner / Builder Contact</label>
                <Input
                  placeholder="e.g. +91 98XXX XXXXX"
                  className="bg-slate-800 border-slate-700 text-white"
                  value={propertyFormData.owner_contact}
                  onChange={(e) => setPropertyFormData(prev => ({ ...prev, owner_contact: e.target.value }))}
                />
              </div>
            </div>

            {/* Row 5: Description */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Description</label>
              <Textarea
                placeholder="Describe the property features, amenities, nearby landmarks..."
                className="bg-slate-800 border-slate-700 text-white min-h-[100px]"
                value={propertyFormData.description}
                onChange={(e) => setPropertyFormData(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>

            {/* Row 6: Photos & Image File Upload */}
            <div className="space-y-3 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-white flex items-center gap-2">
                  <span>📷 Property Images / Photos</span>
                </label>
                <span className="text-xs text-slate-400 font-mono">
                  {Array.isArray(propertyFormData.photos) ? propertyFormData.photos.length : 0} photo(s) selected
                </span>
              </div>
              
              {/* File Upload Button */}
              <div className="flex flex-col sm:flex-row gap-3 items-center">
                <label className={`w-full sm:w-auto flex items-center justify-center gap-2 ${uploadingPhotos ? 'bg-green-800 cursor-wait' : 'bg-green-600 hover:bg-green-700 cursor-pointer'} text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-green-600/20`}>
                  {uploadingPhotos ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Uploading to Cloudflare R2...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" /> Upload Image Files from Device
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={uploadingPhotos}
                    className="hidden"
                    onChange={handlePhotoFileUpload}
                  />
                </label>
                <span className="text-xs text-slate-400">or paste image URL below</span>
              </div>

              {/* URL Input */}
              <Input
                placeholder="Or paste image URL (e.g. https://images.pexels.com/...) and press Enter"
                className="bg-slate-800 border-slate-700 text-white text-xs"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    const val = e.target.value.trim()
                    if (val) {
                      setPropertyFormData(prev => ({
                        ...prev,
                        photos: [...(Array.isArray(prev.photos) ? prev.photos : []), val]
                      }))
                      e.target.value = ''
                    }
                  }
                }}
              />

              {/* Photo Thumbnails Grid */}
              {Array.isArray(propertyFormData.photos) && propertyFormData.photos.length > 0 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-2">
                  {propertyFormData.photos.map((photoUrl, idx) => (
                    <div key={idx} className="relative group rounded-xl overflow-hidden border border-slate-600 h-20 bg-slate-900 shadow-inner">
                      <img src={photoUrl} alt={`Property ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        className="absolute top-1 right-1 w-5 h-5 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center text-[10px] font-black shadow-lg transition-transform hover:scale-110"
                        onClick={() => handleRemovePhoto(idx)}
                        title="Remove Image"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Row 7: Status, Published & Homepage Featured Toggle */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Verification Status</label>
                <Select
                  value={propertyFormData.verification_status}
                  onValueChange={(val) => setPropertyFormData(prev => ({ ...prev, verification_status: val }))}
                >
                  <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white">
                    <SelectItem value="verified">✅ Verified</SelectItem>
                    <SelectItem value="pending">⏳ Pending</SelectItem>
                    <SelectItem value="flagged">🚩 Flagged</SelectItem>
                    <SelectItem value="rejected">❌ Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Published (Live on Site)?</label>
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${propertyFormData.is_published ? 'bg-green-600' : 'bg-slate-700'}`}
                    onClick={() => setPropertyFormData(prev => ({ ...prev, is_published: !prev.is_published }))}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${propertyFormData.is_published ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                  <span className={`text-xs font-medium ${propertyFormData.is_published ? 'text-green-400' : 'text-slate-400'}`}>
                    {propertyFormData.is_published ? 'Live on public pages' : 'Hidden'}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-amber-300 flex items-center gap-1">
                  ⭐ Show on Homepage?
                </label>
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${propertyFormData.is_featured ? 'bg-amber-500' : 'bg-slate-700'}`}
                    onClick={() => setPropertyFormData(prev => ({ ...prev, is_featured: !prev.is_featured }))}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${propertyFormData.is_featured ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                  <span className={`text-xs font-medium ${propertyFormData.is_featured ? 'text-amber-400 font-bold' : 'text-slate-400'}`}>
                    {propertyFormData.is_featured ? 'Featured on Homepage' : 'Normal listing'}
                  </span>
                </div>
              </div>
            </div>

            <DialogFooter className="gap-2 pt-4 border-t border-slate-700">
              <Button
                type="button"
                variant="outline"
                className="border-slate-700 text-slate-300 hover:bg-slate-800"
                onClick={() => setPropertyModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={propertyLoading}
                className="bg-green-600 hover:bg-green-700 text-white font-bold"
              >
                {propertyLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                {editingProperty ? 'Update Property' : 'Upload Property'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Create Agent ID & Password Modal */}
      <Dialog open={agentModalOpen} onOpenChange={setAgentModalOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5 text-green-500" />
              {createdAgentCredentials ? 'Agent ID & Password Ready' : 'Create Agent ID & Password'}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {createdAgentCredentials
                ? 'Share these login credentials with the agent. They can sign in immediately at /agent/login.'
                : 'Create an agent account directly without OTP verification and share the login ID & password.'}
            </DialogDescription>
          </DialogHeader>

          {createdAgentCredentials ? (
            <div className="space-y-4 pt-2">
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-green-400 font-semibold text-sm">
                  <CheckCircle2 className="h-4 w-4" />
                  Account created for {createdAgentCredentials.name}
                </div>
                <div className="space-y-2 text-sm bg-slate-950/70 rounded-lg p-3 border border-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">Login Portal:</span>
                    <span className="font-mono text-xs text-blue-300">/agent/login</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">Login ID / Email:</span>
                    <span className="font-mono font-bold text-white select-all">{createdAgentCredentials.email}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">Password:</span>
                    <span className="font-mono font-bold text-emerald-400 select-all">{createdAgentCredentials.password}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 border-slate-700 text-slate-200 hover:bg-slate-800"
                  onClick={() => handleCopyCredentials(createdAgentCredentials, false)}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  {copiedCreds ? 'Copied!' : 'Copy ID & Password'}
                </Button>
                <a
                  href={getWhatsAppCredentialsUrl(createdAgentCredentials)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center rounded-md text-sm font-bold h-10 px-4 bg-green-600 hover:bg-green-700 text-white"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Send on WhatsApp
                </a>
              </div>

              <DialogFooter className="gap-2 pt-2 border-t border-slate-800">
                <Button
                  type="button"
                  variant="outline"
                  className="border-slate-700 text-slate-300"
                  onClick={handleOpenCreateAgentModal}
                >
                  Create Another
                </Button>
                <Button
                  type="button"
                  className="bg-slate-800 hover:bg-slate-700 text-white"
                  onClick={() => setAgentModalOpen(false)}
                >
                  Done
                </Button>
              </DialogFooter>
            </div>
          ) : (
            <form onSubmit={handleCreateAgent} className="space-y-4 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">Agent Full Name *</label>
                  <Input
                    required
                    placeholder="e.g. Rajesh Sharma"
                    className="bg-slate-800 border-slate-700 text-white"
                    value={agentFormData.name}
                    onChange={(e) => setAgentFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">Mobile / WhatsApp *</label>
                  <Input
                    required
                    placeholder="e.g. 9839123456"
                    className="bg-slate-800 border-slate-700 text-white"
                    value={agentFormData.phone}
                    onChange={(e) => setAgentFormData(prev => ({ ...prev, phone: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">Agency / Firm Name</label>
                  <Input
                    placeholder="e.g. Kashi Properties"
                    className="bg-slate-800 border-slate-700 text-white"
                    value={agentFormData.agency_name}
                    onChange={(e) => setAgentFormData(prev => ({ ...prev, agency_name: e.target.value }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">Account Plan</label>
                  <Select
                    value={agentFormData.subscription_status}
                    onValueChange={(val) => setAgentFormData(prev => ({ ...prev, subscription_status: val }))}
                  >
                    <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white">
                      <SelectItem value="active">Active (Paid)</SelectItem>
                      <SelectItem value="trial">Trial</SelectItem>
                      <SelectItem value="expired">Expired</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-300">Agent Login ID / Email *</label>
                  <button
                    type="button"
                    className="text-[11px] text-blue-400 hover:text-blue-300 font-medium"
                    onClick={() => setAgentFormData(prev => ({ ...prev, email: generateAgentIdFromName(prev.name) }))}
                  >
                    Auto-generate ID
                  </button>
                </div>
                <Input
                  required
                  placeholder="e.g. rajesh@propertypass.in or rajesh.vns"
                  className="bg-slate-800 border-slate-700 text-white font-mono"
                  value={agentFormData.email}
                  onChange={(e) => setAgentFormData(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-300">Password (min 6 chars) *</label>
                  <button
                    type="button"
                    className="text-[11px] text-green-400 hover:text-green-300 font-medium flex items-center gap-1"
                    onClick={() => setAgentFormData(prev => ({ ...prev, password: generateRandomPassword() }))}
                  >
                    <RefreshCw className="h-3 w-3" /> Generate Password
                  </button>
                </div>
                <div className="relative">
                  <Input
                    required
                    minLength={6}
                    type={showAgentPassword ? 'text' : 'password'}
                    placeholder="Enter password (min 6 chars)"
                    className="bg-slate-800 border-slate-700 text-white font-mono pr-10"
                    value={agentFormData.password}
                    onChange={(e) => setAgentFormData(prev => ({ ...prev, password: e.target.value }))}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                    onClick={() => setShowAgentPassword(prev => !prev)}
                  >
                    {showAgentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {agentFormError && (
                <div className="bg-red-500/15 border border-red-500/30 text-red-400 p-3 rounded-lg text-xs flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{agentFormError}</span>
                </div>
              )}

              <DialogFooter className="gap-2 pt-2 border-t border-slate-800">
                <Button
                  type="button"
                  variant="outline"
                  className="border-slate-700 text-slate-300"
                  onClick={() => setAgentModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-green-600 hover:bg-green-700 text-white font-bold"
                  disabled={agentLoading}
                >
                  {agentLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  Create Agent ID &amp; Password
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Reset Agent Password Modal */}
      <Dialog open={!!resetPasswordAgent} onOpenChange={(open) => !open && setResetPasswordAgent(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <KeyRound className="h-5 w-5 text-amber-400" />
              {resetPasswordSuccess ? 'Agent Password Updated' : 'Reset Agent Password'}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {resetPasswordSuccess
                ? 'Share the updated login password with the agent.'
                : `Set a new password for ${resetPasswordAgent?.name || 'Agent'} (${resetPasswordAgent?.email || ''}).`}
            </DialogDescription>
          </DialogHeader>

          {resetPasswordSuccess ? (
            <div className="space-y-4 pt-2">
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Login ID:</span>
                  <span className="font-mono font-bold text-white select-all">{resetPasswordSuccess.email}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">New Password:</span>
                  <span className="font-mono font-bold text-amber-300 select-all">{resetPasswordSuccess.password}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 border-slate-700 text-slate-200 hover:bg-slate-800"
                  onClick={() => handleCopyCredentials(resetPasswordSuccess, true)}
                >
                  <Copy className="h-4 w-4 mr-2" />
                  {copiedResetCreds ? 'Copied!' : 'Copy Credentials'}
                </Button>
                <a
                  href={getWhatsAppCredentialsUrl(resetPasswordSuccess)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center rounded-md text-sm font-bold h-10 px-4 bg-green-600 hover:bg-green-700 text-white"
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Send on WhatsApp
                </a>
              </div>

              <DialogFooter className="pt-2 border-t border-slate-800">
                <Button
                  type="button"
                  className="bg-slate-800 hover:bg-slate-700 text-white"
                  onClick={() => setResetPasswordAgent(null)}
                >
                  Done
                </Button>
              </DialogFooter>
            </div>
          ) : (
            <form onSubmit={handleResetAgentPassword} className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-300">New Password (min 6 chars) *</label>
                  <button
                    type="button"
                    className="text-[11px] text-green-400 hover:text-green-300 font-medium flex items-center gap-1"
                    onClick={() => setResetPasswordValue(generateRandomPassword())}
                  >
                    <RefreshCw className="h-3 w-3" /> Generate Password
                  </button>
                </div>
                <div className="relative">
                  <Input
                    required
                    minLength={6}
                    type={showResetPassword ? 'text' : 'password'}
                    placeholder="Enter new password"
                    className="bg-slate-800 border-slate-700 text-white font-mono pr-10"
                    value={resetPasswordValue}
                    onChange={(e) => setResetPasswordValue(e.target.value)}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                    onClick={() => setShowResetPassword(prev => !prev)}
                  >
                    {showResetPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {resetPasswordError && (
                <div className="bg-red-500/15 border border-red-500/30 text-red-400 p-3 rounded-lg text-xs flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{resetPasswordError}</span>
                </div>
              )}

              <DialogFooter className="gap-2 pt-2 border-t border-slate-800">
                <Button
                  type="button"
                  variant="outline"
                  className="border-slate-700 text-slate-300"
                  onClick={() => setResetPasswordAgent(null)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-amber-600 hover:bg-amber-700 text-white font-bold"
                  disabled={resetPasswordLoading}
                >
                  {resetPasswordLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  Save New Password
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Global Confirmation Dialog */}
      <Dialog open={!!confirmDialog} onOpenChange={(open) => !open && setConfirmDialog(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-500">
              <AlertTriangle className="h-5 w-5" />
              {confirmDialog?.title || 'Confirm Action'}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {confirmDialog?.description || 'Are you sure you want to proceed with this action?'}
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="gap-2 mt-4 flex sm:justify-between">
            <Button
              variant="outline"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
              onClick={() => setConfirmDialog(null)}
            >
              Cancel
            </Button>
            <Button
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => handleDelete(confirmDialog.endpoint, confirmDialog.type)}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Yes, Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}






