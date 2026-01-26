'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Shield, Users, Building2, FileText, CheckCircle2, Clock, XCircle,
  LogOut, TrendingUp, IndianRupee, AlertCircle, Eye, Check, X,
  Search, Filter, MoreVertical, Mail, Phone, Calendar, MapPin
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
} from "@/components/ui/dialog"

export default function AdminDashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)
  const [agents, setAgents] = useState([])
  const [properties, setProperties] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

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
      const [statsRes, agentsRes, propertiesRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/agents'),
        fetch('/api/admin/properties')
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
        body: JSON.stringify({ docType, verified })
      })
      if (res.ok) {
        loadDashboardData()
        // Refresh selected property
        const updated = properties.find(p => p.id === propertyId)
        if (updated) {
          const propRes = await fetch(`/api/admin/properties/${propertyId}`)
          if (propRes.ok) {
            const data = await propRes.json()
            setSelectedProperty(data.property)
          }
        }
      }
    } catch (err) {
      console.error('Doc verification failed:', err)
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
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

  const filteredAgents = agents.filter(agent => 
    agent.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.email?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredProperties = properties.filter(prop =>
    prop.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prop.location?.toLowerCase().includes(searchTerm.toLowerCase())
  )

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
                <p className="text-xs text-gray-400">Varanasi Management Portal</p>
              </div>
            </div>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Agents</p>
                  <p className="text-3xl font-bold text-white">{stats?.totalAgents || 0}</p>
                </div>
                <Users className="h-10 w-10 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Properties</p>
                  <p className="text-3xl font-bold text-white">{stats?.totalProperties || 0}</p>
                </div>
                <Building2 className="h-10 w-10 text-purple-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Pending Review</p>
                  <p className="text-3xl font-bold text-yellow-500">{stats?.pendingProperties || 0}</p>
                </div>
                <Clock className="h-10 w-10 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Verified</p>
                  <p className="text-3xl font-bold text-green-500">{stats?.verifiedProperties || 0}</p>
                </div>
                <CheckCircle2 className="h-10 w-10 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-gray-800 border border-gray-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-green-600">Overview</TabsTrigger>
            <TabsTrigger value="agents" className="data-[state=active]:bg-green-600">Agents</TabsTrigger>
            <TabsTrigger value="properties" className="data-[state=active]:bg-green-600">Properties</TabsTrigger>
            <TabsTrigger value="verification" className="data-[state=active]:bg-green-600">Verification Queue</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Recent Agents */}
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-500" />
                    Recent Agents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {agents.slice(0, 5).map(agent => (
                      <div key={agent.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                            {agent.name?.charAt(0) || 'A'}
                          </div>
                          <div>
                            <p className="font-medium text-white">{agent.name || 'Unknown'}</p>
                            <p className="text-xs text-gray-400">{agent.email}</p>
                          </div>
                        </div>
                        {getSubscriptionBadge(agent.subscription_status)}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Pending Verifications */}
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Clock className="h-5 w-5 text-yellow-500" />
                    Pending Verifications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {properties.filter(p => p.verification_status === 'pending').slice(0, 5).map(prop => (
                      <div key={prop.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                        <div>
                          <p className="font-medium text-white">{prop.title}</p>
                          <p className="text-xs text-gray-400 flex items-center gap-1">
                            <MapPin className="h-3 w-3" />{prop.location}
                          </p>
                        </div>
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => setSelectedProperty(prop)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Review
                        </Button>
                      </div>
                    ))}
                    {properties.filter(p => p.verification_status === 'pending').length === 0 && (
                      <p className="text-gray-500 text-center py-4">No pending verifications</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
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
                          <div className="text-sm">
                            <p className="text-gray-300 flex items-center gap-1">
                              <Phone className="h-3 w-3" />{agent.phone || 'N/A'}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-white font-medium">{agent.property_count || 0}</span>
                        </TableCell>
                        <TableCell>
                          {getSubscriptionBadge(agent.subscription_status)}
                        </TableCell>
                        <TableCell>
                          <span className="text-gray-400 text-sm">
                            {formatDate(agent.created_at)}
                          </span>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="bg-gray-800 border-gray-700">
                              <DropdownMenuItem 
                                className="text-gray-300 focus:bg-gray-700"
                                onClick={() => handleAgentAction(agent.id, 'activate')}
                              >
                                <CheckCircle2 className="h-4 w-4 mr-2 text-green-500" />
                                Activate Subscription
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                className="text-gray-300 focus:bg-gray-700"
                                onClick={() => handleAgentAction(agent.id, 'deactivate')}
                              >
                                <XCircle className="h-4 w-4 mr-2 text-red-500" />
                                Deactivate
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

          {/* Properties Tab */}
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
                          <span className="text-gray-300">
                            {prop.docs?.filter(d => d.uploaded).length || 0}/{prop.docs?.length || 5}
                          </span>
                        </TableCell>
                        <TableCell>
                          {getStatusBadge(prop.verification_status)}
                        </TableCell>
                        <TableCell>
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:bg-gray-700"
                            onClick={() => setSelectedProperty(prop)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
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
                  Review and verify property documents submitted by agents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {properties.filter(p => p.verification_status === 'pending').map(prop => (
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
                      
                      <div className="grid md:grid-cols-5 gap-3 mb-4">
                        {prop.docs?.map((doc, i) => (
                          <div 
                            key={i} 
                            className={`p-3 rounded-lg border ${
                              doc.verified 
                                ? 'bg-green-500/20 border-green-500' 
                                : doc.uploaded 
                                  ? 'bg-yellow-500/20 border-yellow-500' 
                                  : 'bg-gray-600/50 border-gray-600'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs text-gray-300 truncate">{doc.name}</span>
                              {doc.verified ? (
                                <CheckCircle2 className="h-4 w-4 text-green-500" />
                              ) : doc.uploaded ? (
                                <Clock className="h-4 w-4 text-yellow-500" />
                              ) : (
                                <XCircle className="h-4 w-4 text-gray-500" />
                              )}
                            </div>
                            {doc.uploaded && !doc.verified && (
                              <div className="flex gap-1">
                                <Button 
                                  size="sm" 
                                  className="flex-1 h-7 text-xs bg-green-600 hover:bg-green-700"
                                  onClick={() => handleDocVerification(prop.id, doc.type, true)}
                                >
                                  <Check className="h-3 w-3" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="destructive"
                                  className="flex-1 h-7 text-xs"
                                  onClick={() => handleDocVerification(prop.id, doc.type, false)}
                                >
                                  <X className="h-3 w-3" />
                                </Button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <Button 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handlePropertyVerification(prop.id, 'verified')}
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
                  {properties.filter(p => p.verification_status === 'pending').length === 0 && (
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
        </Tabs>
      </main>

      {/* Property Detail Dialog */}
      <Dialog open={!!selectedProperty} onOpenChange={() => setSelectedProperty(null)}>
        <DialogContent className="bg-gray-800 border-gray-700 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedProperty?.title}</DialogTitle>
            <DialogDescription className="text-gray-400">
              {selectedProperty?.location} • {formatPrice(selectedProperty?.price)}
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Property Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-700/50 rounded-lg">
                <p className="text-sm text-gray-400">Status</p>
                <div className="mt-1">{getStatusBadge(selectedProperty?.verification_status)}</div>
              </div>
              <div className="p-4 bg-gray-700/50 rounded-lg">
                <p className="text-sm text-gray-400">Agent</p>
                <p className="font-medium">{selectedProperty?.agent_name || 'Unknown'}</p>
              </div>
            </div>

            {/* Description */}
            {selectedProperty?.description && (
              <div>
                <p className="text-sm text-gray-400 mb-2">Description</p>
                <p className="text-gray-300">{selectedProperty.description}</p>
              </div>
            )}

            {/* Documents */}
            <div>
              <p className="text-sm text-gray-400 mb-3">Documents</p>
              <div className="space-y-2">
                {selectedProperty?.docs?.map((doc, i) => (
                  <div 
                    key={i} 
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      doc.verified 
                        ? 'bg-green-500/20' 
                        : doc.uploaded 
                          ? 'bg-yellow-500/20' 
                          : 'bg-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {doc.verified ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      ) : doc.uploaded ? (
                        <Clock className="h-5 w-5 text-yellow-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-gray-500" />
                      )}
                      <div>
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-xs text-gray-400">
                          {doc.verified ? 'Verified' : doc.uploaded ? 'Pending Review' : 'Not Uploaded'}
                        </p>
                      </div>
                    </div>
                    {doc.uploaded && !doc.verified && (
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleDocVerification(selectedProperty.id, doc.type, true)}
                        >
                          <Check className="h-4 w-4 mr-1" /> Verify
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => handleDocVerification(selectedProperty.id, doc.type, false)}
                        >
                          <X className="h-4 w-4 mr-1" /> Reject
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-gray-700">
              <Button 
                className="flex-1 bg-green-600 hover:bg-green-700"
                onClick={() => handlePropertyVerification(selectedProperty?.id, 'verified')}
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Approve Property
              </Button>
              <Button 
                className="flex-1"
                variant="destructive"
                onClick={() => handlePropertyVerification(selectedProperty?.id, 'rejected')}
              >
                <XCircle className="h-4 w-4 mr-2" />
                Reject Property
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
