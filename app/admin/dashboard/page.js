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
  Plus, Trash2, Edit, FilePlus2, Megaphone, CreditCard, Code, Type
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

// Import React Quill dynamically to avoid SSR issues
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
  loading: () => <div className="h-[300px] bg-gray-700 animate-pulse rounded-lg" />
})
import 'react-quill/dist/quill.snow.css'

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

  // Global Delete/Confirm Dialog State
  const [confirmDialog, setConfirmDialog] = useState(null)
  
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

      // Load blog posts
      loadBlogPosts()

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

  const handleEditorImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      // In a real app, we would upload to a server/S3
      // For this demo, we can append it to the content or use base64
      // BUT base64 makes the DB huge. Let's stick to a prompt for now or simple base64 for small ones.
      const base64 = reader.result
      setBlogFormData(prev => ({
        ...prev,
        content: prev.content + `<br/><img src="${base64}" style="max-width: 100%; border-radius: 8px;"/><br/>`
      }))
    }
    reader.readAsDataURL(file)
  }

  const handleCoverImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onloadend = () => {
      setBlogFormData(prev => ({ ...prev, coverImage: reader.result }))
    }
    reader.readAsDataURL(file)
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

  const filteredAgents = agents.filter(agent =>
    agent.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.email?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredProperties = properties.filter(prop =>
    prop.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prop.location?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const pendingProperties = properties.filter(p => p.verification_status === 'pending')

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-green-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">PropertyPass Admin</h1>
                <p className="text-xs text-gray-400">Document Verification Portal</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {flaggedProperties.length > 0 && (
                <Badge className="bg-orange-500 text-white animate-pulse">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  {flaggedProperties.length} Flagged
                </Badge>
              )}
              <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-8">
          <Card className="bg-gray-800 border-gray-700 col-span-2 md:col-span-1 lg:col-span-1">
            <CardContent className="pt-6">
              <div className="flex flex-col gap-2">
                <Users className="h-6 w-6 text-blue-500" />
                <p className="text-2xl font-bold text-white">{stats?.totalAgents || 0}</p>
                <p className="text-xs text-gray-400">Total Agents</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700 col-span-2 md:col-span-1 lg:col-span-1">
            <CardContent className="pt-6">
              <div className="flex flex-col gap-2">
                <Building2 className="h-6 w-6 text-purple-500" />
                <p className="text-2xl font-bold text-white">{stats?.totalProperties || 0}</p>
                <p className="text-xs text-gray-400">Total Properties</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700 col-span-2 md:col-span-1 lg:col-span-1">
            <CardContent className="pt-6">
              <div className="flex flex-col gap-2">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                <p className="text-2xl font-bold text-green-500">{stats?.verifiedProperties || 0}</p>
                <p className="text-xs text-gray-400">Verified</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700 col-span-2 md:col-span-1 lg:col-span-1">
            <CardContent className="pt-6">
              <div className="flex flex-col gap-2">
                <Clock className="h-6 w-6 text-yellow-500" />
                <p className="text-2xl font-bold text-yellow-500">{stats?.pendingProperties || 0}</p>
                <p className="text-xs text-gray-400">Pending</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-orange-500/50 col-span-2 md:col-span-1 lg:col-span-1">
            <CardContent className="pt-6">
              <div className="flex flex-col gap-2">
                <AlertTriangle className="h-6 w-6 text-orange-500" />
                <p className="text-2xl font-bold text-orange-500">{flaggedProperties.length}</p>
                <p className="text-xs text-orange-400">Flagged</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-red-500/30 col-span-2 md:col-span-1 lg:col-span-1">
            <CardContent className="pt-6">
              <div className="flex flex-col gap-2">
                <XCircle className="h-6 w-6 text-red-500" />
                <p className="text-2xl font-bold text-red-400">{stats?.rejectedProperties || 0}</p>
                <p className="text-xs text-red-400/80">Rejected</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-green-500/50 col-span-2 md:col-span-2 lg:col-span-2">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                  <CreditCard className="h-6 w-6 text-green-400" />
                  <p className="text-2xl font-bold text-green-400">{stats?.activeSubscriptions || 0}</p>
                  <p className="text-xs text-green-400/80">Active Paid Subs</p>
                </div>
                <div className="flex flex-col justify-end text-right">
                  <p className="text-sm font-bold text-white mt-8">₹{((stats?.activeSubscriptions || 0) * 899).toLocaleString()}</p>
                  <p className="text-xs text-gray-500">Est. Monthly</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-gray-800 border border-gray-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-green-600">Overview</TabsTrigger>
            <TabsTrigger value="verification" className="data-[state=active]:bg-green-600">
              Verification Queue
              {pendingProperties.length > 0 && (
                <span className="ml-2 bg-yellow-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {pendingProperties.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="flagged" className="data-[state=active]:bg-orange-600">
              Flagged
              {flaggedProperties.length > 0 && (
                <span className="ml-2 bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {flaggedProperties.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="agents" className="data-[state=active]:bg-green-600">Agents</TabsTrigger>
            <TabsTrigger value="properties" className="data-[state=active]:bg-green-600">All Properties</TabsTrigger>
            <TabsTrigger value="buyer-leads" className="data-[state=active]:bg-green-600">
              Buyer Leads
              {buyerLeads.length > 0 && (
                <span className="ml-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {buyerLeads.length}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="blog" className="data-[state=active]:bg-green-600">Blog</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Analytics Charts */}
              <Card className="bg-gray-800 border-gray-700 lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-500" />
                    Agent Subscription Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                  {agents.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Active (Paid)', value: agents.filter(a => a.subscription_status === 'active').length },
                            { name: 'Trialing', value: agents.filter(a => a.subscription_status === 'trial').length },
                            { name: 'Expired', value: agents.filter(a => a.subscription_status === 'expired').length }
                          ]}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          <Cell fill="#10b981" /> {/* Active */}
                          <Cell fill="#3b82f6" /> {/* Trial */}
                          <Cell fill="#ef4444" /> {/* Expired */}
                        </Pie>
                        <Tooltip
                          contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                        />
                        <Legend verticalAlign="bottom" height={36} />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-500">No agent data available</div>
                  )}
                </CardContent>
              </Card>

              {/* Pending Verifications */}
              <Card className="bg-gray-800 border-gray-700 lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Clock className="h-5 w-5 text-yellow-500" />
                    Pending Verifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingProperties.slice(0, 5).map(prop => (
                      <div key={prop.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                        <div>
                          <p className="font-medium text-white truncate max-w-[150px]">{prop.title}</p>
                          <p className="text-xs text-gray-400 flex items-center gap-1 truncate max-w-[150px]">
                            <MapPin className="h-3 w-3 flex-shrink-0" />{prop.location}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => {
                            setSelectedProperty(prop)
                            setActiveTab('verification')
                          }}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Review
                        </Button>
                      </div>
                    ))}
                    {pendingProperties.length === 0 && (
                      <p className="text-gray-500 text-center py-4">No pending verifications</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Flagged Alert */}
            {flaggedProperties.length > 0 && (
              <Card className="bg-orange-500/10 border-orange-500">
                <CardHeader>
                  <CardTitle className="text-orange-400 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Flagged Properties Require Attention
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {flaggedProperties.slice(0, 3).map(prop => (
                      <div key={prop.id} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
                        <div>
                          <p className="font-medium text-white">{prop.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            {prop.docs?.filter(d => d.flagged).map(d => (
                              <Badge key={d.type} variant="outline" className="text-orange-400 border-orange-400 text-xs">
                                {d.name}: {d.flagReason}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-orange-500 text-orange-400 hover:bg-orange-500/20"
                          onClick={() => {
                            setSelectedProperty(prop)
                            setActiveTab('flagged')
                          }}
                        >
                          Review
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Verification Queue Tab */}
          <TabsContent value="verification">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <FileText className="h-5 w-5 text-yellow-500" />
                  Document Verification Queue
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Review and verify property documents. Click on a document to view it.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {pendingProperties.map(prop => (
                    <div key={prop.id} className="bg-gray-700/50 rounded-xl p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-white">{prop.title}</h3>
                          <p className="text-gray-400 flex items-center gap-1">
                            <MapPin className="h-4 w-4" />{prop.location}
                          </p>
                          <p className="text-green-500 font-medium mt-1">{formatPrice(prop.price)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-400 text-sm">Agent: {prop.agent_name || 'Unknown'}</p>
                          <p className="text-gray-500 text-xs">{formatDate(prop.created_at)}</p>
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
                                  : 'bg-gray-600/50 border-gray-600'
                              }`}
                            onClick={() => doc.uploaded && viewDocument(prop.id, doc.type)}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs text-gray-300 font-medium">{doc.name}</span>
                              {doc.flagged ? (
                                <AlertTriangle className="h-4 w-4 text-orange-500" />
                              ) : doc.verified ? (
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                              ) : doc.uploaded ? (
                                <Clock className="h-4 w-4 text-yellow-500" />
                              ) : (
                                <XCircle className="h-4 w-4 text-gray-500" />
                              )}
                            </div>

                            {doc.uploaded && (
                              <p className="text-xs text-gray-400 mb-2 truncate">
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
                                className="w-full h-7 text-xs text-gray-400 hover:text-white mt-1"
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

                      <div className="flex gap-3 pt-4 border-t border-gray-600">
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
                          className="border-gray-600 text-gray-300 hover:bg-gray-700"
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
                      <p className="text-gray-400">No properties pending verification</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Flagged Tab */}
          <TabsContent value="flagged">
            <Card className="bg-gray-800 border-orange-500/50">
              <CardHeader>
                <CardTitle className="text-orange-400 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Flagged Properties
                </CardTitle>
                <CardDescription className="text-gray-400">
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
                          <p className="text-gray-400 flex items-center gap-1">
                            <MapPin className="h-4 w-4" />{prop.location}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-gray-400 text-sm">Agent: {prop.agent_name}</p>
                        </div>
                      </div>

                      {/* Flagged Documents */}
                      <div className="space-y-3 mb-4">
                        {prop.docs?.filter(d => d.flagged).map((doc, i) => (
                          <div key={i} className="bg-gray-800 p-4 rounded-lg border border-orange-500/50">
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
                                <p className="text-gray-500 text-xs mt-1">
                                  Flagged: {formatDate(doc.flaggedAt)}
                                </p>
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="border-gray-600 text-gray-300"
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
                          className="border-gray-600 text-gray-300"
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
                      <p className="text-gray-400">All clear - no suspicious documents found</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Agents Tab */}
          <TabsContent value="agents">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white">Agent Management</CardTitle>
                  <div className="relative w-64">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      placeholder="Search agents..."
                      className="pl-9 bg-gray-700 border-gray-600 text-white"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-700">
                      <TableHead className="text-gray-400">Agent</TableHead>
                      <TableHead className="text-gray-400">Contact</TableHead>
                      <TableHead className="text-gray-400">Properties</TableHead>
                      <TableHead className="text-gray-400">Subscription</TableHead>
                      <TableHead className="text-gray-400">Joined</TableHead>
                      <TableHead className="text-gray-400">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAgents.map(agent => (
                      <TableRow key={agent.id} className="border-gray-700">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                              {agent.name?.charAt(0) || 'A'}
                            </div>
                            <div>
                              <p className="font-medium text-white">{agent.name || 'Unknown'}</p>
                              <p className="text-xs text-gray-400">{agent.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="text-gray-300 flex items-center gap-1">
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
                          <span className="text-gray-400 text-sm">{formatDate(agent.created_at)}</span>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="bg-gray-800 border-gray-700">
                              <div className="px-2 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Subscription</div>
                              <DropdownMenuItem
                                className="text-gray-300 focus:bg-gray-700"
                                onClick={() => handleAgentSubscription(agent.id, 'trial')}
                              >
                                <Clock className="h-4 w-4 mr-2 text-blue-500" />
                                Set Trial
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-gray-300 focus:bg-gray-700"
                                onClick={() => handleAgentSubscription(agent.id, 'active')}
                              >
                                <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />
                                Set Paid
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-gray-300 focus:bg-gray-700"
                                onClick={() => handleAgentSubscription(agent.id, 'expired')}
                              >
                                <XCircle className="h-4 w-4 mr-2 text-orange-500" />
                                Set Expired
                              </DropdownMenuItem>
                              <div className="h-px bg-gray-700 my-1" />
                              <div className="px-2 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">Danger Zone</div>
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
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* All Properties Tab */}
          <TabsContent value="properties">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white">All Properties</CardTitle>
                  <div className="relative w-64">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      placeholder="Search properties..."
                      className="pl-9 bg-gray-700 border-gray-600 text-white"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-700">
                      <TableHead className="text-gray-400">Property</TableHead>
                      <TableHead className="text-gray-400">Agent</TableHead>
                      <TableHead className="text-gray-400">Price</TableHead>
                      <TableHead className="text-gray-400">Documents</TableHead>
                      <TableHead className="text-gray-400">Status</TableHead>
                      <TableHead className="text-gray-400">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredProperties.map(prop => (
                      <TableRow key={prop.id} className="border-gray-700">
                        <TableCell>
                          <div>
                            <p className="font-medium text-white">{prop.title}</p>
                            <p className="text-xs text-gray-400 flex items-center gap-1">
                              <MapPin className="h-3 w-3" />{prop.location}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-gray-300">{prop.agent_name || 'Unknown'}</span>
                        </TableCell>
                        <TableCell>
                          <span className="text-green-500 font-medium">{formatPrice(prop.price)}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <span className="text-gray-300">
                              {prop.docs?.filter(d => d.verified).length || 0}
                            </span>
                            <span className="text-gray-500">/</span>
                            <span className="text-gray-300">
                              {prop.docs?.filter(d => d.uploaded).length || 0}
                            </span>
                            <span className="text-gray-500">/</span>
                            <span className="text-gray-400">
                              {prop.docs?.length || 5}
                            </span>
                            {prop.docs?.some(d => d.flagged) && (
                              <AlertTriangle className="h-4 w-4 text-orange-500 ml-1" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(prop.verification_status)}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-gray-600 text-gray-300 hover:bg-gray-700"
                              onClick={() => setSelectedProperty(prop)}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:text-red-300"
                              onClick={() => setConfirmDialog({
                                type: 'property',
                                id: prop.id,
                                title: 'Delete Property',
                                description: `Are you sure you want to delete "${prop.title}"? This will permanently remove the property and all its uploaded documents.`,
                                endpoint: `/api/admin/properties/${prop.id}`
                              })}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Buyer Leads Tab */}
          <TabsContent value="buyer-leads">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Phone className="h-5 w-5 text-green-500" />
                  Buyer Leads from Locality Pages
                </CardTitle>
                <CardDescription className="text-gray-400">
                  All leads submitted via the Buyer Lead Form on locality pages.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-700">
                      <TableHead className="text-gray-400">Name</TableHead>
                      <TableHead className="text-gray-400">Mobile</TableHead>
                      <TableHead className="text-gray-400">WhatsApp</TableHead>
                      <TableHead className="text-gray-400">Locality</TableHead>
                      <TableHead className="text-gray-400">Size & Budget</TableHead>
                      <TableHead className="text-gray-400">Requirement</TableHead>
                      <TableHead className="text-gray-400">Site Visit</TableHead>
                      <TableHead className="text-gray-400">Date</TableHead>
                      <TableHead className="text-gray-400 text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {buyerLeads.length === 0 ? (
                      <TableRow className="border-gray-700">
                        <TableCell colSpan={8} className="text-center text-gray-500 py-12">
                          No buyer leads yet. Leads will appear here once buyers fill the form on locality pages.
                        </TableCell>
                      </TableRow>
                    ) : (
                      buyerLeads.map(lead => (
                        <TableRow key={lead.id} className="border-gray-700">
                          <TableCell className="font-medium text-white">{lead.fullName}</TableCell>
                          <TableCell className="text-gray-300">
                            <a href={`tel:+91${lead.mobile}`} className="hover:text-green-400 transition-colors">
                              +91 {lead.mobile}
                            </a>
                          </TableCell>
                          <TableCell className="text-gray-300">
                            <a href={`https://wa.me/91${lead.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">
                              +91 {lead.whatsapp}
                            </a>
                          </TableCell>
                          <TableCell>
                            <Badge className="bg-green-500/20 text-green-400 border-none">{lead.locality}</Badge>
                          </TableCell>
                          <TableCell className="text-gray-300 text-xs max-w-[160px] truncate">{lead.sizeBudget}</TableCell>
                          <TableCell className="text-gray-400 text-xs max-w-[180px] truncate">{lead.requirement || '—'}</TableCell>
                          <TableCell>
                            {lead.wantsSiteVisit ? (
                              <Badge className="bg-green-500 text-white">Yes</Badge>
                            ) : (
                              <Badge variant="secondary">No</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-gray-400 text-xs">{formatDate(lead.created_at)}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                              onClick={() => setConfirmDialog({
                                type: 'lead',
                                id: lead.id,
                                title: 'Delete Buyer Lead',
                                description: `Are you sure you want to delete lead for ${lead.fullName}?`,
                                endpoint: `/api/admin/buyer-leads/${lead.id}`
                              })}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Blog Tab */}
          <TabsContent value="blog">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Megaphone className="h-5 w-5 text-emerald-500" />
                      Blog Management
                    </CardTitle>
                    <CardDescription className="text-gray-400">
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
                      <TableRow className="border-gray-700">
                        <TableHead className="text-gray-400">Post Title</TableHead>
                        <TableHead className="text-gray-400">Category</TableHead>
                        <TableHead className="text-gray-400">Status</TableHead>
                        <TableHead className="text-gray-400">Date</TableHead>
                        <TableHead className="text-gray-400 text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {blogPosts.map(post => (
                        <TableRow key={post.id} className="border-gray-700">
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
                              <Badge className="bg-gray-600 text-white">Draft</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-gray-400 text-sm">
                            {formatDate(post.created_at)}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-gray-600 text-gray-300 h-8"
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
                          <TableCell colSpan={5} className="text-center py-12 text-gray-500">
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
        </Tabs>
      </main>

      {/* Property Detail Dialog */}
      <Dialog open={!!selectedProperty} onOpenChange={() => setSelectedProperty(null)}>
        <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedProperty?.title}
              {getStatusBadge(selectedProperty?.verification_status)}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {selectedProperty?.location} • {formatPrice(selectedProperty?.price)}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Property Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-700/50 rounded-lg">
                <p className="text-sm text-gray-400">Agent</p>
                <p className="font-medium">{selectedProperty?.agent_name || 'Unknown'}</p>
              </div>
              <div className="p-4 bg-gray-700/50 rounded-lg">
                <p className="text-sm text-gray-400">Created</p>
                <p className="font-medium">{formatDate(selectedProperty?.created_at)}</p>
              </div>
            </div>

            {selectedProperty?.description && (
              <div>
                <p className="text-sm text-gray-400 mb-2">Description</p>
                <p className="text-gray-300">{selectedProperty.description}</p>
              </div>
            )}

            {/* Documents */}
            <div>
              <p className="text-sm text-gray-400 mb-3">Documents</p>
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
                          : 'bg-gray-700/50 border-gray-600'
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
                        <XCircle className="h-5 w-5 text-gray-500" />
                      )}
                      <div>
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-xs text-gray-400">
                          {doc.flagged
                            ? `Flagged: ${doc.flagReason}`
                            : doc.verified
                              ? 'Verified'
                              : doc.uploaded
                                ? `Uploaded: ${doc.fileName || 'File'}`
                                : 'Not Uploaded'}
                        </p>
                        {doc.uploadedAt && (
                          <p className="text-xs text-gray-500">{formatDate(doc.uploadedAt)}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {doc.uploaded && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300"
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
            <div className="flex gap-3 pt-4 border-t border-gray-700 justify-between items-center">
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
        <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              {documentViewer?.name} - {documentViewer?.fileName}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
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
            <div className="bg-gray-900 rounded-lg p-4 min-h-[400px] flex items-center justify-center">
              {loadingDoc ? (
                <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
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
                    <FileText className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-400">Preview not available for this file type</p>
                    <p className="text-gray-500 text-sm">{documentViewer.mimeType}</p>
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
                  <FileWarning className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400">No file data available</p>
                  <p className="text-gray-500 text-sm">Document metadata exists but file was not uploaded</p>
                </div>
              )}
            </div>

            {/* Admin Notes */}
            <div>
              <p className="text-sm text-gray-400 mb-2">Admin Notes</p>
              <Textarea
                placeholder="Add notes about this document..."
                className="bg-gray-700 border-gray-600 text-white"
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" className="border-gray-600" onClick={() => setDocumentViewer(null)}>
              Close
            </Button>
            {documentViewer?.fileData && (
              <Button
                variant="outline"
                className="border-gray-600"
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
        <DialogContent className="bg-gray-800 border-gray-700 text-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-orange-400">
              <Flag className="h-5 w-5" />
              Flag Document: {flagDialog?.docName}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Flag this document as suspicious or problematic
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-400 mb-2">Severity</p>
              <Select value={flagSeverity} onValueChange={setFlagSeverity}>
                <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="low">Low - Minor Issue</SelectItem>
                  <SelectItem value="medium">Medium - Needs Review</SelectItem>
                  <SelectItem value="high">High - Suspicious</SelectItem>
                  <SelectItem value="critical">Critical - Potential Fraud</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <p className="text-sm text-gray-400 mb-2">Reason for Flagging *</p>
              <Textarea
                placeholder="Describe why this document is being flagged..."
                className="bg-gray-700 border-gray-600 text-white"
                value={flagReason}
                onChange={(e) => setFlagReason(e.target.value)}
                rows={4}
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" className="border-gray-600" onClick={() => setFlagDialog(null)}>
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
        <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-emerald-500" />
              {editingPost ? 'Edit Blog Post' : 'Create New Blog Post'}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {editingPost ? 'Update your existing blog post details.' : 'Fill in the details to publish a new professional blog post.'}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSavePost} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Post Title *</label>
                  <Input
                    required
                    placeholder="Enter a catchy title..."
                    className="bg-gray-700 border-gray-600 text-white"
                    value={blogFormData.title}
                    onChange={(e) => setBlogFormData({ ...blogFormData, title: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-2">URL / Slug</label>
                  <Input
                    placeholder="e.g. varanasi-property-guide (optional)"
                    className="bg-gray-700 border-gray-600 text-white"
                    value={blogFormData.slug}
                    onChange={(e) => setBlogFormData({ ...blogFormData, slug: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Category *</label>
                  <Select
                    value={blogFormData.category}
                    onValueChange={(val) => setBlogFormData({ ...blogFormData, category: val })}
                  >
                    <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700 text-white">
                      <SelectItem value="Property Tips">Property Tips</SelectItem>
                      <SelectItem value="Market Updates">Market Updates</SelectItem>
                      <SelectItem value="Legal Guide">Legal Guide</SelectItem>
                      <SelectItem value="Investment">Investment</SelectItem>
                      <SelectItem value="Varanasi Real Estate">Varanasi Real Estate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Status</label>
                  <Select
                    value={blogFormData.status}
                    onValueChange={(val) => setBlogFormData({ ...blogFormData, status: val })}
                  >
                    <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700 text-white">
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Tags (comma separated)</label>
                  <Input
                    placeholder="e.g. varanasi, real estate, plots"
                    className="bg-gray-700 border-gray-600 text-white"
                    value={blogFormData.tags}
                    onChange={(e) => setBlogFormData({ ...blogFormData, tags: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Cover Image URL / Upload</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="https://images.pexels.com/..."
                      className="bg-gray-700 border-gray-600 text-white"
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
                        className="border-gray-600"
                        onClick={() => document.getElementById('cover-upload').click()}
                      >
                        <FilePlus2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  {blogFormData.coverImage && (
                    <div className="mt-2 relative group">
                      <img src={blogFormData.coverImage} className="h-20 w-full object-cover rounded border border-gray-600" />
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
                  <label className="text-sm text-gray-400 block mb-2">Short Excerpt (Search Results/Cards)</label>
                  <Textarea
                    placeholder="Briefly describe what this post is about..."
                    className="bg-gray-700 border-gray-600 text-white h-[80px]"
                    value={blogFormData.excerpt}
                    onChange={(e) => setBlogFormData({ ...blogFormData, excerpt: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-gray-400 block">Full Content {isHtmlMode ? '(HTML Editor)' : '(Visual Editor)'} *</label>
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
              <div className={`rounded-lg overflow-hidden min-h-[400px] ${isHtmlMode ? 'bg-gray-900 border border-gray-700' : 'bg-white text-gray-900'}`}>
                {isHtmlMode ? (
                  <Textarea
                    className="w-full h-[390px] p-4 bg-transparent text-gray-300 font-mono text-sm border-none focus-visible:ring-0 focus-visible:ring-offset-0 resize-none min-h-[400px]"
                    value={blogFormData.content}
                    onChange={(e) => setBlogFormData({ ...blogFormData, content: e.target.value })}
                    placeholder="<p>Write your raw HTML here...</p>"
                  />
                ) : (
                  <ReactQuill
                    theme="snow"
                    value={blogFormData.content}
                    onChange={(val) => setBlogFormData({ ...blogFormData, content: val })}
                    className="h-[350px]"
                    modules={{
                      toolbar: [
                        [{ 'header': [1, 2, 3, 4, false] }],
                        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                        [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
                        [{ 'align': [] }],
                        ['link', 'image', 'video'],
                        ['clean']
                      ],
                    }}
                  />
                )}
              </div>
            </div>

            <DialogFooter className="gap-2 pt-4 border-t border-gray-700">
              <Button
                type="button"
                variant="outline"
                className="border-gray-600"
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

      {/* Global Confirmation Dialog */}
      <Dialog open={!!confirmDialog} onOpenChange={(open) => !open && setConfirmDialog(null)}>
        <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-500">
              <AlertTriangle className="h-5 w-5" />
              {confirmDialog?.title || 'Confirm Action'}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {confirmDialog?.description || 'Are you sure you want to proceed with this action?'}
            </DialogDescription>
          </DialogHeader>

          <DialogFooter className="gap-2 mt-4 flex sm:justify-between">
            <Button
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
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
