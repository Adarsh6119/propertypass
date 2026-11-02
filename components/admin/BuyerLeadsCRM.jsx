'use client'

import { useState, useMemo } from 'react'
import {
  Phone, PhoneCall, PhoneForwarded, PhoneMissed, PhoneOff,
  MessageCircle, Calendar, Clock, AlertCircle, CheckCircle2,
  XCircle, Search, Filter, Download, Plus, Trash2, Edit,
  ExternalLink, Flame, Snowflake, Sparkles, Star, Tag,
  ChevronDown, Check, X, User, MapPin, IndianRupee, History,
  Send, Copy, ArrowUpDown, RefreshCw, LayoutList, LayoutGrid,
  Shield, AlertTriangle, Layers, MoreVertical, MessageSquareText
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow
} from '@/components/ui/table'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select'
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter
} from '@/components/ui/dialog'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator
} from '@/components/ui/dropdown-menu'

// ─── Priority / Temperature Configuration ───────────────────────────────────────
export const PRIORITY_CONFIG = {
  hot: {
    key: 'hot',
    label: 'Hot Lead',
    shortLabel: 'HOT',
    icon: Flame,
    colorClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40 hover:bg-rose-500/30',
    dotClass: 'bg-rose-500',
    description: 'High budget • Immediate registry/token ready'
  },
  important: {
    key: 'important',
    label: 'VIP / Important',
    shortLabel: 'VIP',
    icon: Star,
    colorClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30',
    dotClass: 'bg-amber-400',
    description: 'High net worth • Investor / Doctor / Urgent requirement'
  },
  warm: {
    key: 'warm',
    label: 'Warm Lead',
    shortLabel: 'WARM',
    icon: Sparkles,
    colorClass: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40 hover:bg-yellow-500/30',
    dotClass: 'bg-yellow-400',
    description: 'Actively exploring • Timeline 1–3 months'
  },
  cold: {
    key: 'cold',
    label: 'Cold Lead',
    shortLabel: 'COLD',
    icon: Snowflake,
    colorClass: 'bg-blue-500/20 text-blue-300 border-blue-500/40 hover:bg-blue-500/30',
    dotClass: 'bg-blue-400',
    description: 'Casual inquiry • Long term / Future planning'
  }
}

// ─── Pipeline Stage / Status Configuration ─────────────────────────────────────
export const STATUS_CONFIG = {
  new: {
    label: 'New / Fresh',
    hindi: 'नया',
    colorClass: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    dotClass: 'bg-yellow-400'
  },
  contacted: {
    label: 'Contacted',
    hindi: 'बातचीत हुई',
    colorClass: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    dotClass: 'bg-blue-400'
  },
  follow_up: {
    label: 'Follow-up Due',
    hindi: 'फॉलो-अप',
    colorClass: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    dotClass: 'bg-orange-400'
  },
  site_visit: {
    label: 'Site Visit Scheduled',
    hindi: 'साइट विजिट',
    colorClass: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    dotClass: 'bg-purple-400'
  },
  negotiation: {
    label: 'Negotiation',
    hindi: 'मोलभाव',
    colorClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    dotClass: 'bg-indigo-400'
  },
  converted: {
    label: 'Converted / Won',
    hindi: 'डील फाइनल',
    colorClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    dotClass: 'bg-emerald-400'
  },
  lost: {
    label: 'Lost / Closed',
    hindi: 'रुचि नहीं',
    colorClass: 'bg-red-500/20 text-red-400 border-red-500/30',
    dotClass: 'bg-red-500'
  },
  invalid: {
    label: 'Invalid / Wrong No.',
    hindi: 'गलत नंबर',
    colorClass: 'bg-slate-700/50 text-slate-400 border-slate-600',
    dotClass: 'bg-slate-500'
  }
}

// ─── Contact & Follow-up Channel / Outcomes ────────────────────────────────────
export const CALL_OUTCOMES = [
  { key: 'connected', label: 'Call Connected / Spoke', hindi: 'कॉल पर बातचीत हुई', icon: PhoneCall, color: 'text-emerald-400' },
  { key: 'callback_requested', label: 'Callback Requested', hindi: 'बाद में कॉल करने को कहा', icon: PhoneForwarded, color: 'text-amber-400' },
  { key: 'whatsapp_chat', label: 'WhatsApp Discussion', hindi: 'व्हाट्सएप पर बात हुई', icon: MessageCircle, color: 'text-green-400' },
  { key: 'meeting', label: 'In-person Meeting', hindi: 'आमने-सामने मुलाकात', icon: User, color: 'text-cyan-400' },
  { key: 'not_reachable', label: 'Not Reachable / Switch Off', hindi: 'कॉल नहीं लगा', icon: PhoneOff, color: 'text-rose-400' },
  { key: 'busy', label: 'Busy / Did Not Pick Up', hindi: 'व्यस्त / नहीं उठाया', icon: PhoneMissed, color: 'text-orange-400' },
  { key: 'wrong_number', label: 'Wrong Number / Junk', hindi: 'गलत नंबर', icon: XCircle, color: 'text-slate-400' }
]

// ─── Quick Conversation Chips (क्या बात हुई?) ──────────────────────────────────
export const QUICK_CONVERSATION_CHIPS = [
  '✅ Free Site Visit confirm hui',
  '💰 Budget 40-50 Lakh fix bataya',
  '📲 WhatsApp par location & photos bheji',
  '🏦 Bank Loan sanction chahiye',
  '👨‍👩‍👧 Family ke sath weekend par aayenge',
  '📄 143 aur Registry documents verify karwana hai',
  '⏰ Kal shaam 6 baje call karne ko bola',
  '🤝 Token amount dene ko ready hain',
  '❌ Price thoda zyada lag raha hai, discount manga',
  '📐 Road width 30 ft aur plot dimension confirm kiya'
]

// ─── Next Action Presets (अगला कदम) ───────────────────────────────────────────
export const NEXT_ACTION_PRESETS = [
  '🚗 Site Visit schedule karni hai',
  '📲 WhatsApp par Registry copy bhejna hai',
  '📞 Callback karna hai (Discussion pending)',
  '🤝 Plot Owner ke sath meeting karwani hai',
  '🏦 Bank Loan team se coordinate karna hai',
  '💰 Token amount collect karna hai'
]

// ─── Recommended Preset Tags ───────────────────────────────────────────────────
const PRESET_TAGS = [
  '🔥 Urgent Buy',
  '⭐ VIP Buyer',
  '💼 Land Investor',
  '🏡 Residential Plot',
  '🏢 Commercial Plot',
  '🏦 Bank Loan Required',
  '🚗 Site Visit Ready',
  '⚖️ VDA Approved Only',
  '🤝 Immediate Token Ready'
]

// ─── Time & Freshness Helper Functions ─────────────────────────────────────────
function getTimeAgo(dateInput) {
  if (!dateInput) return { text: '—', isFresh: false }
  const date = new Date(dateInput)
  if (isNaN(date.getTime())) return { text: '—', isFresh: false }

  const diffMs = Date.now() - date.getTime()
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHour = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHour / 24)

  if (diffMin < 2) return { text: 'Just now', isFresh: true }
  if (diffMin < 60) return { text: `${diffMin}m ago`, isFresh: true }
  if (diffHour < 24) return { text: `${diffHour}h ago`, isFresh: true }
  if (diffDay === 1) return { text: 'Yesterday', isFresh: false }
  if (diffDay < 7) return { text: `${diffDay}d ago`, isFresh: false }

  return {
    text: date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
    isFresh: false
  }
}

function formatFullDateTime(dateInput) {
  if (!dateInput) return '—'
  const date = new Date(dateInput)
  if (isNaN(date.getTime())) return '—'
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function getFollowUpStatus(dateStr) {
  if (!dateStr) return null
  const target = new Date(dateStr)
  if (isNaN(target.getTime())) return null

  const now = new Date()
  const isToday = target.toDateString() === now.toDateString()
  const isPast = target.getTime() < now.getTime() && !isToday

  if (isPast) {
    return {
      type: 'overdue',
      label: 'Overdue',
      badgeClass: 'bg-rose-500/20 text-rose-300 border-rose-500/40 animate-pulse',
      display: formatFullDateTime(dateStr)
    }
  }
  if (isToday) {
    const timeStr = target.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    return {
      type: 'today',
      label: 'Today',
      badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      display: `Today at ${timeStr}`
    }
  }
  return {
    type: 'upcoming',
    label: 'Upcoming',
    badgeClass: 'bg-slate-800 text-slate-300 border-slate-700',
    display: formatFullDateTime(dateStr)
  }
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function BuyerLeadsCRM({
  leads = [],
  onRefresh,
  onUpdateLead,
  onDeleteLead,
  localitiesList = []
}) {
  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [localityFilter, setLocalityFilter] = useState('all')
  const [followUpFilter, setFollowUpFilter] = useState('all')
  const [sortBy, setSortBy] = useState('date_desc')
  const [viewMode, setViewMode] = useState('table')

  // Modals State
  const [selectedLead, setSelectedLead] = useState(null)
  const [callLogModalLead, setCallLogModalLead] = useState(null) // Follow-up & Discussion Logger Modal (क्या बात हुई?)
  const [whatsAppModalLead, setWhatsAppModalLead] = useState(null)
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false)

  // Follow-up / Discussion State (क्या बात हुई?)
  const [callOutcome, setCallOutcome] = useState('connected')
  const [callNote, setCallNote] = useState('')
  const [callInterestLevel, setCallInterestLevel] = useState('high')
  const [callNextAction, setCallNextAction] = useState('')
  const [callNextFollowUp, setCallNextFollowUp] = useState('')
  const [callNewPriority, setCallNewPriority] = useState('hot')
  const [callUpdating, setCallUpdating] = useState(false)

  // Full Lead Edit Form State
  const [editFormData, setEditFormData] = useState(null)
  const [newTimelineNote, setNewTimelineNote] = useState('')
  const [isSavingEdit, setIsSavingEdit] = useState(false)
  const [customTagInput, setCustomTagInput] = useState('')

  // Add New Lead Form State
  const [newLeadForm, setNewLeadForm] = useState({
    fullName: '',
    mobile: '',
    whatsapp: '',
    email: '',
    locality: 'Shivpur',
    sizeBudget: '₹30 Lakh – ₹50 Lakh',
    requirement: '',
    priority: 'hot',
    status: 'new',
    wantsSiteVisit: true,
    follow_up_date: '',
    admin_notes: '',
    tags: []
  })
  const [isCreatingLead, setIsCreatingLead] = useState(false)

  // Copy Phone Helper
  const [copiedId, setCopiedId] = useState(null)
  const copyPhone = (text, id) => {
    navigator.clipboard?.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  // ─── Filtered and Sorted Leads ───────────────────────────────────────────────
  const filteredLeads = useMemo(() => {
    return leads
      .filter(lead => {
        const q = searchTerm.toLowerCase().trim()
        if (q) {
          const nameMatch = (lead.fullName || '').toLowerCase().includes(q)
          const mobileMatch = (lead.mobile || '').toLowerCase().includes(q)
          const whatsappMatch = (lead.whatsapp || '').toLowerCase().includes(q)
          const localityMatch = (lead.locality || '').toLowerCase().includes(q)
          const reqMatch = (lead.requirement || '').toLowerCase().includes(q)
          const noteMatch = (lead.admin_notes || '').toLowerCase().includes(q)
          const budgetMatch = (lead.sizeBudget || '').toLowerCase().includes(q)
          if (!nameMatch && !mobileMatch && !whatsappMatch && !localityMatch && !reqMatch && !noteMatch && !budgetMatch) {
            return false
          }
        }

        if (statusFilter !== 'all') {
          const leadStatus = lead.status || 'new'
          if (leadStatus !== statusFilter) return false
        }

        if (priorityFilter !== 'all') {
          const leadPriority = lead.priority || 'warm'
          if (leadPriority !== priorityFilter) return false
        }

        if (localityFilter !== 'all') {
          if ((lead.locality || '').toLowerCase() !== localityFilter.toLowerCase()) return false
        }

        if (followUpFilter === 'today') {
          const fStatus = getFollowUpStatus(lead.follow_up_date)
          if (fStatus?.type !== 'today') return false
        } else if (followUpFilter === 'overdue') {
          const fStatus = getFollowUpStatus(lead.follow_up_date)
          if (fStatus?.type !== 'overdue') return false
        } else if (followUpFilter === 'due_all') {
          const fStatus = getFollowUpStatus(lead.follow_up_date)
          if (!fStatus || (fStatus.type !== 'today' && fStatus.type !== 'overdue')) return false
        } else if (followUpFilter === 'fresh') {
          const time = getTimeAgo(lead.created_at)
          if (!time.isFresh) return false
        } else if (followUpFilter === 'site_visit') {
          if (!lead.wantsSiteVisit && lead.status !== 'site_visit') return false
        }

        return true
      })
      .sort((a, b) => {
        if (sortBy === 'date_desc') {
          return new Date(b.created_at || 0) - new Date(a.created_at || 0)
        }
        if (sortBy === 'date_asc') {
          return new Date(a.created_at || 0) - new Date(b.created_at || 0)
        }
        if (sortBy === 'priority_high') {
          const weight = { hot: 4, important: 3, warm: 2, cold: 1 }
          const pA = weight[a.priority] || 2
          const pB = weight[b.priority] || 2
          return pB - pA
        }
        if (sortBy === 'follow_up_asc') {
          if (!a.follow_up_date) return 1
          if (!b.follow_up_date) return -1
          return new Date(a.follow_up_date) - new Date(b.follow_up_date)
        }
        return 0
      })
  }, [leads, searchTerm, statusFilter, priorityFilter, localityFilter, followUpFilter, sortBy])

  // ─── Summary Metrics ─────────────────────────────────────────────────────────
  const metrics = useMemo(() => {
    let hotCount = 0
    let dueTodayOrOverdue = 0
    let freshCount = 0
    let siteVisitCount = 0
    let convertedCount = 0

    leads.forEach(l => {
      if (l.priority === 'hot' || l.priority === 'important') hotCount++
      const fStatus = getFollowUpStatus(l.follow_up_date)
      if (fStatus?.type === 'today' || fStatus?.type === 'overdue') dueTodayOrOverdue++
      const t = getTimeAgo(l.created_at)
      if (t.isFresh) freshCount++
      if (l.wantsSiteVisit || l.status === 'site_visit') siteVisitCount++
      if (l.status === 'converted') convertedCount++
    })

    return {
      total: leads.length,
      hot: hotCount,
      dueFollowUps: dueTodayOrOverdue,
      fresh: freshCount,
      siteVisits: siteVisitCount,
      converted: convertedCount
    }
  }, [leads])

  // ─── Quick Actions & Handlers ────────────────────────────────────────────────
  const handleInlineStatusChange = async (leadId, newStatus) => {
    if (!onUpdateLead) return
    await onUpdateLead(leadId, { status: newStatus })
  }

  const handleInlinePriorityChange = async (leadId, newPriority) => {
    if (!onUpdateLead) return
    await onUpdateLead(leadId, { priority: newPriority })
  }

  // Open Follow-up & Discussion Logger (क्या बात हुई?)
  const openCallLogger = (lead) => {
    setCallLogModalLead(lead)
    setCallOutcome(lead.call_status || 'connected')
    setCallNote('')
    setCallNewPriority(lead.priority || 'hot')
    setCallInterestLevel('high')
    setCallNextAction('')
    setCallNextFollowUp('')
  }

  // Helper to append a quick conversation chip
  const appendConversationChip = (chip) => {
    setCallNote(prev => {
      const clean = prev.trim()
      if (!clean) return chip
      return clean + '\n• ' + chip
    })
  }

  // Submit Follow-up & Discussion Log (क्या बात हुई सेव करें)
  const handleSaveCallLog = async () => {
    if (!callLogModalLead || !onUpdateLead) return
    setCallUpdating(true)
    try {
      const outcomeObj = CALL_OUTCOMES.find(o => o.key === callOutcome) || CALL_OUTCOMES[0]
      const discussionText = callNote.trim() || `Follow-up recorded: ${outcomeObj.label}`

      const newLogEntry = {
        id: 'fup-' + Date.now(),
        timestamp: new Date().toISOString(),
        note: discussionText,
        call_status: callOutcome,
        interest_level: callInterestLevel,
        next_action: callNextAction,
        next_follow_up: callNextFollowUp,
        logged_by: 'Admin'
      }

      // Auto update status if connected or site visit agreed
      let newStatus = callLogModalLead.status || 'new'
      if (callNextAction.toLowerCase().includes('site visit') || discussionText.toLowerCase().includes('site visit')) {
        newStatus = 'site_visit'
      } else if (callOutcome === 'connected' && newStatus === 'new') {
        newStatus = 'contacted'
      } else if (callOutcome === 'callback_requested' && (newStatus === 'new' || newStatus === 'contacted')) {
        newStatus = 'follow_up'
      }

      const patch = {
        call_status: callOutcome,
        last_called_at: new Date().toISOString(),
        priority: callNewPriority,
        status: newStatus,
        admin_notes: discussionText,
        new_call_log: newLogEntry
      }

      if (callNextFollowUp) {
        patch.follow_up_date = callNextFollowUp
      }

      await onUpdateLead(callLogModalLead.id, patch)
      setCallLogModalLead(null)
    } catch (err) {
      console.error('Failed to save follow-up log:', err)
    } finally {
      setCallUpdating(false)
    }
  }

  // Open Full Detail Modal
  const openLeadDetail = (lead) => {
    setSelectedLead(lead)
    setEditFormData({
      fullName: lead.fullName || '',
      mobile: lead.mobile || '',
      whatsapp: lead.whatsapp || lead.mobile || '',
      email: lead.email || '',
      locality: lead.locality || '',
      sizeBudget: lead.sizeBudget || '',
      requirement: lead.requirement || '',
      wantsSiteVisit: lead.wantsSiteVisit !== false,
      status: lead.status || 'new',
      priority: lead.priority || 'warm',
      call_status: lead.call_status || 'pending',
      follow_up_date: lead.follow_up_date || '',
      admin_notes: lead.admin_notes || '',
      tags: Array.isArray(lead.tags) ? [...lead.tags] : []
    })
    setNewTimelineNote('')
    setCustomTagInput('')
  }

  // Save Full Lead Detail
  const handleSaveLeadDetail = async () => {
    if (!selectedLead || !editFormData || !onUpdateLead) return
    setIsSavingEdit(true)
    try {
      const patch = { ...editFormData }

      if (newTimelineNote.trim()) {
        const newLog = {
          id: 'note-' + Date.now(),
          timestamp: new Date().toISOString(),
          note: newTimelineNote.trim(),
          call_status: editFormData.call_status || 'connected'
        }
        patch.new_call_log = newLog
        patch.admin_notes = newTimelineNote.trim()
      }

      await onUpdateLead(selectedLead.id, patch)
      setSelectedLead(null)
      setEditFormData(null)
    } catch (err) {
      console.error('Failed to save lead details:', err)
    } finally {
      setIsSavingEdit(false)
    }
  }

  // Toggle Tag in Edit Modal
  const toggleEditTag = (tag) => {
    if (!editFormData) return
    const current = editFormData.tags || []
    if (current.includes(tag)) {
      setEditFormData({ ...editFormData, tags: current.filter(t => t !== tag) })
    } else {
      setEditFormData({ ...editFormData, tags: [...current, tag] })
    }
  }

  // Add Custom Tag
  const addCustomTag = () => {
    if (!customTagInput.trim() || !editFormData) return
    const tag = customTagInput.trim()
    if (!editFormData.tags?.includes(tag)) {
      setEditFormData({ ...editFormData, tags: [...(editFormData.tags || []), tag] })
    }
    setCustomTagInput('')
  }

  // Create Manual Lead Submit
  const handleCreateLeadSubmit = async (e) => {
    e.preventDefault()
    if (!newLeadForm.fullName.trim() || !newLeadForm.mobile.trim()) {
      alert('Please enter Buyer Full Name and Mobile Number')
      return
    }

    setIsCreatingLead(true)
    try {
      const res = await fetch('/api/admin/buyer-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLeadForm)
      })
      if (res.ok) {
        setIsAddLeadOpen(false)
        setNewLeadForm({
          fullName: '',
          mobile: '',
          whatsapp: '',
          email: '',
          locality: 'Shivpur',
          sizeBudget: '₹30 Lakh – ₹50 Lakh',
          requirement: '',
          priority: 'hot',
          status: 'new',
          wantsSiteVisit: true,
          follow_up_date: '',
          admin_notes: '',
          tags: []
        })
        if (onRefresh) onRefresh()
      } else {
        const data = await res.json()
        alert(data.error || 'Failed to create lead')
      }
    } catch (err) {
      console.error('Error creating buyer lead:', err)
      alert('Error creating lead')
    } finally {
      setIsCreatingLead(false)
    }
  }

  // Quick WhatsApp Message Sender
  const openWhatsAppTemplate = (lead) => {
    setWhatsAppModalLead(lead)
  }

  const sendWhatsAppMessage = (phone, text) => {
    const clean = (phone || '').replace(/\D/g, '')
    const finalPhone = clean.startsWith('91') ? clean : '91' + clean
    const url = `https://wa.me/${finalPhone}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  return (
    <div className="space-y-6">
      {/* ─── Metric Pipeline Cards Row ─────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Total Leads */}
        <Card
          onClick={() => { setFollowUpFilter('all'); setStatusFilter('all'); setPriorityFilter('all') }}
          className={`cursor-pointer transition-all border ${
            followUpFilter === 'all' && statusFilter === 'all' && priorityFilter === 'all'
              ? 'bg-slate-800/90 border-cyan-500/60 shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-500/30'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <CardContent className="p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-cyan-400 mb-1">
              <User className="h-4 w-4" />
              <span className="text-[10px] font-black uppercase tracking-wider">All Leads</span>
            </div>
            <p className="text-2xl font-black text-white">{metrics.total}</p>
            <p className="text-[9px] text-slate-400 font-medium mt-0.5">Total Database</p>
          </CardContent>
        </Card>

        {/* Hot & VIP Leads */}
        <Card
          onClick={() => { setPriorityFilter('hot'); setFollowUpFilter('all') }}
          className={`cursor-pointer transition-all border ${
            priorityFilter === 'hot'
              ? 'bg-slate-800/90 border-rose-500/60 shadow-lg shadow-rose-950/40 ring-1 ring-rose-500/30'
              : 'bg-slate-900 border-rose-500/30 hover:border-rose-500/50'
          }`}
        >
          <CardContent className="p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-rose-400 mb-1">
              <Flame className="h-4 w-4 text-rose-500 fill-rose-500/30 animate-bounce" />
              <span className="text-[10px] font-black uppercase tracking-wider">Hot & VIP</span>
            </div>
            <p className="text-2xl font-black text-rose-300">{metrics.hot}</p>
            <p className="text-[9px] text-rose-400/80 font-medium mt-0.5">High Intent</p>
          </CardContent>
        </Card>

        {/* Follow-ups Due */}
        <Card
          onClick={() => { setFollowUpFilter(followUpFilter === 'due_all' ? 'all' : 'due_all') }}
          className={`cursor-pointer transition-all border ${
            followUpFilter === 'due_all'
              ? 'bg-slate-800/90 border-amber-500/60 shadow-lg shadow-amber-950/40 ring-1 ring-amber-500/30'
              : 'bg-slate-900 border-amber-500/30 hover:border-amber-500/50'
          }`}
        >
          <CardContent className="p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-amber-400 mb-1">
              <Clock className="h-4 w-4 text-amber-400" />
              <span className="text-[10px] font-black uppercase tracking-wider">Follow-up Due</span>
            </div>
            <p className="text-2xl font-black text-amber-300">{metrics.dueFollowUps}</p>
            <p className="text-[9px] text-amber-400/80 font-medium mt-0.5">Today & Overdue</p>
          </CardContent>
        </Card>

        {/* Fresh Inquiries */}
        <Card
          onClick={() => { setFollowUpFilter(followUpFilter === 'fresh' ? 'all' : 'fresh') }}
          className={`cursor-pointer transition-all border ${
            followUpFilter === 'fresh'
              ? 'bg-slate-800/90 border-yellow-500/60 shadow-lg shadow-yellow-950/40 ring-1 ring-yellow-500/30'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <CardContent className="p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-yellow-400 mb-1">
              <Sparkles className="h-4 w-4 text-yellow-400" />
              <span className="text-[10px] font-black uppercase tracking-wider">Fresh (&lt;24h)</span>
            </div>
            <p className="text-2xl font-black text-yellow-300">{metrics.fresh}</p>
            <p className="text-[9px] text-slate-400 font-medium mt-0.5">Call Immediately</p>
          </CardContent>
        </Card>

        {/* Site Visits */}
        <Card
          onClick={() => { setFollowUpFilter(followUpFilter === 'site_visit' ? 'all' : 'site_visit') }}
          className={`cursor-pointer transition-all border ${
            followUpFilter === 'site_visit'
              ? 'bg-slate-800/90 border-purple-500/60 shadow-lg shadow-purple-950/40 ring-1 ring-purple-500/30'
              : 'bg-slate-900 border-purple-500/30 hover:border-purple-500/50'
          }`}
        >
          <CardContent className="p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-purple-400 mb-1">
              <MapPin className="h-4 w-4 text-purple-400" />
              <span className="text-[10px] font-black uppercase tracking-wider">Site Visits</span>
            </div>
            <p className="text-2xl font-black text-purple-300">{metrics.siteVisits}</p>
            <p className="text-[9px] text-purple-400/80 font-medium mt-0.5">Requested Visits</p>
          </CardContent>
        </Card>

        {/* Converted Deals */}
        <Card
          onClick={() => { setStatusFilter(statusFilter === 'converted' ? 'all' : 'converted') }}
          className={`cursor-pointer transition-all border ${
            statusFilter === 'converted'
              ? 'bg-slate-800/90 border-emerald-500/60 shadow-lg shadow-emerald-950/40 ring-1 ring-emerald-500/30'
              : 'bg-slate-900 border-emerald-500/30 hover:border-emerald-500/50'
          }`}
        >
          <CardContent className="p-3 text-center">
            <div className="flex items-center justify-center gap-1.5 text-emerald-400 mb-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span className="text-[10px] font-black uppercase tracking-wider">Converted</span>
            </div>
            <p className="text-2xl font-black text-emerald-300">{metrics.converted}</p>
            <p className="text-[9px] text-emerald-400/80 font-medium mt-0.5">Deals Closed 🎉</p>
          </CardContent>
        </Card>
      </div>

      {/* ─── Control Bar: Search, Filters & Action Buttons ────────────────────── */}
      <Card className="bg-slate-900 border-slate-800 shadow-xl">
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by buyer name, phone, locality, discussion notes, budget..."
                className="pl-9 bg-slate-950 border-slate-700 text-white placeholder:text-slate-500 h-9 rounded-xl focus:border-cyan-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Buttons Group */}
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              <Button
                onClick={() => setIsAddLeadOpen(true)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white h-9 px-3.5 rounded-xl font-bold text-xs gap-1.5 shadow-md shadow-emerald-950/40"
              >
                <Plus className="h-4 w-4" /> Add Buyer Lead
              </Button>

              <Button
                variant="outline"
                className="border-green-600/70 text-green-400 hover:bg-green-600/20 h-9 px-3 rounded-xl text-xs gap-1.5 font-bold"
                onClick={() => window.open('/api/admin/buyer-leads?format=csv', '_blank')}
              >
                <Download className="h-3.5 w-3.5" /> Export CSV
              </Button>

              <Button
                variant="ghost"
                className="text-slate-400 hover:text-white hover:bg-slate-800 h-9 px-2.5 rounded-xl text-xs"
                onClick={onRefresh}
                title="Refresh leads"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </Button>

              <div className="flex items-center bg-slate-950 p-0.5 rounded-xl border border-slate-800">
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                    viewMode === 'table' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Table View"
                >
                  <LayoutList className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('cards')}
                  className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                    viewMode === 'cards' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Cards View"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Row: Detailed Dropdown Filters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2 pt-1 border-t border-slate-800/80">
            <div>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="bg-slate-950 border-slate-800 text-xs h-8 rounded-lg text-white">
                  <SelectValue placeholder="Priority / Temp" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                  <SelectItem value="all">🔥 All Priorities</SelectItem>
                  <SelectItem value="hot">🔥 Hot Leads</SelectItem>
                  <SelectItem value="important">⭐ VIP / Important</SelectItem>
                  <SelectItem value="warm">⚡ Warm Leads</SelectItem>
                  <SelectItem value="cold">❄️ Cold Leads</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-slate-950 border-slate-800 text-xs h-8 rounded-lg text-white">
                  <SelectValue placeholder="Lead Status" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                  <SelectItem value="all">📊 All Statuses</SelectItem>
                  <SelectItem value="new">🟡 New / Fresh</SelectItem>
                  <SelectItem value="contacted">🔵 Contacted</SelectItem>
                  <SelectItem value="follow_up">🟠 Follow-up Due</SelectItem>
                  <SelectItem value="site_visit">🟣 Site Visit</SelectItem>
                  <SelectItem value="negotiation">🔷 Negotiation</SelectItem>
                  <SelectItem value="converted">🟢 Converted / Won</SelectItem>
                  <SelectItem value="lost">🔴 Lost / Closed</SelectItem>
                  <SelectItem value="invalid">⚪ Invalid / Wrong No.</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Select value={localityFilter} onValueChange={setLocalityFilter}>
                <SelectTrigger className="bg-slate-950 border-slate-800 text-xs h-8 rounded-lg text-white truncate">
                  <SelectValue placeholder="All Localities" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs max-h-60">
                  <SelectItem value="all">📍 All Localities</SelectItem>
                  {localitiesList.map(loc => (
                    <SelectItem key={loc.slug} value={loc.name || loc.slug}>
                      {loc.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Select value={followUpFilter} onValueChange={setFollowUpFilter}>
                <SelectTrigger className="bg-slate-950 border-slate-800 text-xs h-8 rounded-lg text-white">
                  <SelectValue placeholder="Timing / Follow-up" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                  <SelectItem value="all">⏱️ All Timings</SelectItem>
                  <SelectItem value="fresh">⚡ Fresh (&lt;24 hours)</SelectItem>
                  <SelectItem value="today">⏰ Due Today</SelectItem>
                  <SelectItem value="overdue">⚠️ Overdue Calls</SelectItem>
                  <SelectItem value="due_all">🚨 Today & Overdue</SelectItem>
                  <SelectItem value="site_visit">🚗 Site Visit Requested</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2 sm:col-span-4 lg:col-span-1">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="bg-slate-950 border-slate-800 text-xs h-8 rounded-lg text-white">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                  <SelectItem value="date_desc">📅 Newest First</SelectItem>
                  <SelectItem value="date_asc">📅 Oldest First</SelectItem>
                  <SelectItem value="priority_high">🔥 Hot Priority First</SelectItem>
                  <SelectItem value="follow_up_asc">⏰ Follow-up Due First</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Filter Chips / Reset */}
          {(searchTerm || statusFilter !== 'all' || priorityFilter !== 'all' || localityFilter !== 'all' || followUpFilter !== 'all') && (
            <div className="flex items-center gap-2 pt-2 flex-wrap text-xs">
              <span className="text-slate-400 font-medium">Active filters:</span>
              {searchTerm && (
                <Badge variant="secondary" className="bg-slate-800 text-cyan-300 gap-1 text-[11px]">
                  Search: &quot;{searchTerm}&quot;
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchTerm('')} />
                </Badge>
              )}
              {priorityFilter !== 'all' && (
                <Badge variant="secondary" className="bg-slate-800 text-rose-300 gap-1 text-[11px]">
                  Priority: {priorityFilter.toUpperCase()}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setPriorityFilter('all')} />
                </Badge>
              )}
              {statusFilter !== 'all' && (
                <Badge variant="secondary" className="bg-slate-800 text-amber-300 gap-1 text-[11px]">
                  Status: {statusFilter.toUpperCase()}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setStatusFilter('all')} />
                </Badge>
              )}
              {localityFilter !== 'all' && (
                <Badge variant="secondary" className="bg-slate-800 text-purple-300 gap-1 text-[11px]">
                  Locality: {localityFilter}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setLocalityFilter('all')} />
                </Badge>
              )}
              {followUpFilter !== 'all' && (
                <Badge variant="secondary" className="bg-slate-800 text-orange-300 gap-1 text-[11px]">
                  Timing: {followUpFilter}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setFollowUpFilter('all')} />
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="h-6 px-2 text-[10px] text-slate-400 hover:text-white"
                onClick={() => {
                  setSearchTerm('')
                  setStatusFilter('all')
                  setPriorityFilter('all')
                  setLocalityFilter('all')
                  setFollowUpFilter('all')
                }}
              >
                Clear all filters
              </Button>
              <span className="ml-auto text-slate-500 font-mono text-[11px]">
                Showing {filteredLeads.length} of {leads.length} leads
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ─── Main Content: Table or Cards View ─────────────────────────────────── */}
      {viewMode === 'table' ? (
        <Card className="bg-slate-900 border-slate-800 shadow-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-950/80">
                <TableRow className="border-slate-800 hover:bg-transparent">
                  <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-wider w-[230px]">
                    Buyer & Arrival Time
                  </TableHead>
                  <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-wider w-[130px]">
                    Priority / Temp
                  </TableHead>
                  <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-wider w-[150px]">
                    Stage Status
                  </TableHead>
                  <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-wider w-[180px]">
                    Locality & Budget
                  </TableHead>
                  <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-wider w-[160px]">
                    Next Follow-up
                  </TableHead>
                  <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-wider min-w-[240px]">
                    💬 पिछली बातचीत (Discussion / Note)
                  </TableHead>
                  <TableHead className="text-slate-400 font-black text-[10px] uppercase tracking-wider text-right w-[240px]">
                    Follow-up & Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLeads.map((lead) => {
                  const arrivalTime = getTimeAgo(lead.created_at)
                  const followUp = getFollowUpStatus(lead.follow_up_date)
                  const priorityKey = lead.priority || 'warm'
                  const pConfig = PRIORITY_CONFIG[priorityKey] || PRIORITY_CONFIG.warm
                  const PIcon = pConfig.icon
                  const statusKey = lead.status || 'new'
                  const sConfig = STATUS_CONFIG[statusKey] || STATUS_CONFIG.new
                  const latestLog = Array.isArray(lead.call_logs) && lead.call_logs.length > 0 ? lead.call_logs[0] : null

                  return (
                    <TableRow
                      key={lead.id}
                      className="border-slate-800 hover:bg-slate-800/40 transition-colors group"
                    >
                      {/* Buyer Info & Freshness */}
                      <TableCell className="align-top py-3.5">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">
                              {lead.fullName}
                            </span>
                            {arrivalTime.isFresh && (
                              <span className="relative flex h-2 w-2" title="Fresh inquiry (&lt;24h)">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                              </span>
                            )}
                            {lead.wantsSiteVisit && (
                              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-[9px] px-1.5 py-0 font-black">
                                VISIT REQ
                              </Badge>
                            )}
                          </div>

                          {/* Contact Info */}
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-mono text-slate-300 flex items-center gap-1">
                              +91 {lead.mobile}
                            </span>
                            <button
                              onClick={() => copyPhone(lead.mobile, lead.id)}
                              className="text-slate-500 hover:text-white transition-colors"
                              title="Copy phone"
                            >
                              {copiedId === lead.id ? (
                                <Check className="h-3 w-3 text-emerald-400" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                            </button>
                          </div>

                          {/* Arrival Timestamp */}
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                            <Clock className="h-3 w-3 text-slate-500" />
                            <span
                              className={arrivalTime.isFresh ? 'text-emerald-400 font-bold' : 'text-slate-400'}
                              title={formatFullDateTime(lead.created_at)}
                            >
                              {arrivalTime.text}
                            </span>
                            <span className="text-slate-600">•</span>
                            <span className="text-slate-500 text-[9px]">
                              {formatFullDateTime(lead.created_at)}
                            </span>
                          </div>
                        </div>
                      </TableCell>

                      {/* Lead Temperature / Priority */}
                      <TableCell className="align-top py-3.5">
                        <Select
                          value={lead.priority || 'warm'}
                          onValueChange={(val) => handleInlinePriorityChange(lead.id, val)}
                        >
                          <SelectTrigger className={`h-7 text-[11px] font-bold border rounded-lg ${pConfig.colorClass}`}>
                            <div className="flex items-center gap-1.5">
                              <PIcon className="h-3.5 w-3.5" />
                              <span>{pConfig.shortLabel}</span>
                            </div>
                          </SelectTrigger>
                          <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                            <SelectItem value="hot">🔥 HOT (High Intent)</SelectItem>
                            <SelectItem value="important">⭐ VIP / Important</SelectItem>
                            <SelectItem value="warm">⚡ WARM (Active)</SelectItem>
                            <SelectItem value="cold">❄️ COLD (Exploring)</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>

                      {/* Stage / Status */}
                      <TableCell className="align-top py-3.5">
                        <Select
                          value={lead.status || 'new'}
                          onValueChange={(val) => handleInlineStatusChange(lead.id, val)}
                        >
                          <SelectTrigger className={`h-7 text-[11px] font-bold border rounded-lg ${sConfig.colorClass}`}>
                            <div className="flex items-center gap-1.5 truncate">
                              <span className={`h-1.5 w-1.5 rounded-full ${sConfig.dotClass}`} />
                              <span className="truncate">{sConfig.label}</span>
                            </div>
                          </SelectTrigger>
                          <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                            <SelectItem value="new">🟡 New / Fresh</SelectItem>
                            <SelectItem value="contacted">🔵 Contacted</SelectItem>
                            <SelectItem value="follow_up">🟠 Follow-up Due</SelectItem>
                            <SelectItem value="site_visit">🟣 Site Visit</SelectItem>
                            <SelectItem value="negotiation">🔷 Negotiation</SelectItem>
                            <SelectItem value="converted">🟢 Converted / Won</SelectItem>
                            <SelectItem value="lost">🔴 Lost / Closed</SelectItem>
                            <SelectItem value="invalid">⚪ Invalid / Wrong No.</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>

                      {/* Locality & Budget */}
                      <TableCell className="align-top py-3.5">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-cyan-400 shrink-0" />
                            <span className="text-xs font-bold text-white truncate">
                              {lead.locality || 'Varanasi'}
                            </span>
                          </div>
                          <p className="text-[11px] text-cyan-300 font-mono font-medium truncate">
                            {lead.sizeBudget || 'Budget not specified'}
                          </p>
                        </div>
                      </TableCell>

                      {/* Next Follow-Up */}
                      <TableCell className="align-top py-3.5">
                        {followUp ? (
                          <div className="space-y-1">
                            <Badge className={`text-[10px] font-bold border ${followUp.badgeClass}`}>
                              {followUp.label}: {followUp.display}
                            </Badge>
                          </div>
                        ) : (
                          <button
                            onClick={() => openCallLogger(lead)}
                            className="text-[11px] text-slate-500 hover:text-amber-400 flex items-center gap-1 transition-colors"
                          >
                            <Calendar className="h-3 w-3" /> Set Follow-up
                          </button>
                        )}
                      </TableCell>

                      {/* Conversation / Discussion (क्या बात हुई?) */}
                      <TableCell className="align-top py-3.5">
                        <div className="space-y-1.5 max-w-[280px]">
                          {latestLog ? (
                            <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800 space-y-1">
                              <div className="flex items-center justify-between text-[10px]">
                                <span className="font-bold text-amber-400 flex items-center gap-1">
                                  <MessageSquareText className="h-3 w-3" /> पिछली बातचीत
                                </span>
                                <span className="text-slate-400 font-mono text-[9px]">
                                  {getTimeAgo(latestLog.timestamp).text}
                                </span>
                              </div>
                              <p className="text-xs text-slate-200 line-clamp-2 leading-relaxed">
                                {latestLog.note || lead.admin_notes}
                              </p>
                              {latestLog.next_action && (
                                <p className="text-[10px] text-cyan-300 font-medium truncate">
                                  🎯 {latestLog.next_action}
                                </p>
                              )}
                            </div>
                          ) : lead.admin_notes ? (
                            <div className="bg-slate-950/80 p-2 rounded-xl border border-slate-800 space-y-0.5">
                              <span className="text-[10px] font-bold text-slate-400 block uppercase">Note:</span>
                              <p className="text-xs text-slate-200 line-clamp-2">{lead.admin_notes}</p>
                            </div>
                          ) : lead.requirement ? (
                            <p className="text-xs text-slate-400 line-clamp-2 italic">
                              &quot;{lead.requirement}&quot;
                            </p>
                          ) : (
                            <button
                              onClick={() => openCallLogger(lead)}
                              className="text-xs text-slate-500 hover:text-amber-400 flex items-center gap-1 italic"
                            >
                              + Click to log conversation
                            </button>
                          )}

                          {/* Tags display */}
                          {Array.isArray(lead.tags) && lead.tags.length > 0 && (
                            <div className="flex items-center gap-1 flex-wrap pt-0.5">
                              {lead.tags.slice(0, 2).map((tag, idx) => (
                                <span
                                  key={idx}
                                  className="text-[9px] bg-slate-800 text-slate-300 border border-slate-700 px-1.5 py-0.2 rounded"
                                >
                                  {tag}
                                </span>
                              ))}
                              {lead.tags.length > 2 && (
                                <span className="text-[9px] text-slate-500">+{lead.tags.length - 2}</span>
                              )}
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* Follow-up & Direct Actions */}
                      <TableCell className="align-top py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Direct Call Button (tel:) with follow-up trigger */}
                          <a
                            href={`tel:+91${(lead.mobile || '').replace(/\D/g, '')}`}
                            onClick={() => {
                              setTimeout(() => openCallLogger(lead), 800)
                            }}
                            className="inline-flex items-center justify-center h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold gap-1 shadow-sm transition-all"
                            title="Call Now (Direct Dial)"
                          >
                            <Phone className="h-3.5 w-3.5" /> Call
                          </a>

                          {/* Dedicated Log Follow-up / क्या बात हुई Button */}
                          <Button
                            size="sm"
                            className="bg-amber-600 hover:bg-amber-500 text-white h-8 px-2.5 rounded-lg text-xs font-bold gap-1 shadow-sm"
                            onClick={() => openCallLogger(lead)}
                            title="Follow-up: Kya baat hui uska data dalein"
                          >
                            <MessageSquareText className="h-3.5 w-3.5" /> Follow-up
                          </Button>

                          {/* WhatsApp Button */}
                          <Button
                            size="sm"
                            className="bg-green-700 hover:bg-green-600 text-white h-8 px-2 rounded-lg text-xs font-bold gap-1"
                            onClick={() => openWhatsAppTemplate(lead)}
                            title="WhatsApp Chat & Templates"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                          </Button>

                          {/* Manage / Details Button */}
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 h-8 px-2 rounded-lg text-xs font-bold"
                            onClick={() => openLeadDetail(lead)}
                            title="Full Lead CRM Details & History"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </Button>

                          {/* Delete Button */}
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10 h-8 w-8 p-0 rounded-lg"
                            onClick={() => {
                              if (onDeleteLead) {
                                onDeleteLead(lead)
                              }
                            }}
                            title="Delete Lead"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}

                {filteredLeads.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-20">
                      <Phone className="h-12 w-12 mx-auto text-slate-600 mb-3 opacity-60" />
                      <p className="text-slate-300 font-bold text-base">No buyer leads match your filters</p>
                      <p className="text-slate-500 text-xs mt-1">
                        Try resetting your search query or status filter to see all leads.
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-4 border-slate-700 text-slate-300 text-xs"
                        onClick={() => {
                          setSearchTerm('')
                          setStatusFilter('all')
                          setPriorityFilter('all')
                          setLocalityFilter('all')
                          setFollowUpFilter('all')
                        }}
                      >
                        Reset All Filters
                      </Button>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </Card>
      ) : (
        /* ─── Cards / Pipeline Grid View ───────────────────────────────────────── */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLeads.map((lead) => {
            const arrivalTime = getTimeAgo(lead.created_at)
            const followUp = getFollowUpStatus(lead.follow_up_date)
            const priorityKey = lead.priority || 'warm'
            const pConfig = PRIORITY_CONFIG[priorityKey] || PRIORITY_CONFIG.warm
            const PIcon = pConfig.icon
            const statusKey = lead.status || 'new'
            const sConfig = STATUS_CONFIG[statusKey] || STATUS_CONFIG.new
            const latestLog = Array.isArray(lead.call_logs) && lead.call_logs.length > 0 ? lead.call_logs[0] : null

            return (
              <Card
                key={lead.id}
                className="bg-slate-900 border-slate-800 hover:border-slate-700 transition-all shadow-lg flex flex-col justify-between"
              >
                <CardHeader className="p-4 pb-2 border-b border-slate-800/80">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-black text-white text-base">{lead.fullName}</span>
                        {arrivalTime.isFresh && (
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                        <span className="font-mono text-slate-300">+91 {lead.mobile}</span>
                        <span>•</span>
                        <span className={arrivalTime.isFresh ? 'text-emerald-400 font-bold' : ''}>
                          {arrivalTime.text}
                        </span>
                      </div>
                    </div>

                    <Badge className={`text-[10px] font-bold border ${pConfig.colorClass}`}>
                      <PIcon className="h-3 w-3 mr-1" />
                      {pConfig.shortLabel}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="p-4 space-y-3 flex-1 text-xs">
                  {/* Status & Locality */}
                  <div className="flex items-center justify-between gap-2">
                    <Badge className={`text-[10px] font-bold border ${sConfig.colorClass}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${sConfig.dotClass} mr-1.5`} />
                      {sConfig.label}
                    </Badge>
                    <div className="flex items-center gap-1 text-slate-300 font-bold">
                      <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                      <span>{lead.locality || 'Varanasi'}</span>
                    </div>
                  </div>

                  {/* Budget & Plot Size */}
                  <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80 space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider">
                      Budget & Size
                    </p>
                    <p className="text-cyan-300 font-bold font-mono text-xs">
                      {lead.sizeBudget || 'Not specified'}
                    </p>
                  </div>

                  {/* Follow-up Alert if any */}
                  {followUp && (
                    <div className={`p-2 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 ${followUp.badgeClass}`}>
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      <span>{followUp.label}: {followUp.display}</span>
                    </div>
                  )}

                  {/* Last Conversation (क्या बात हुई) */}
                  {latestLog ? (
                    <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-amber-400 flex items-center gap-1">
                          <MessageSquareText className="h-3 w-3" /> पिछली बातचीत
                        </span>
                        <span className="text-slate-500 font-mono text-[9px]">
                          {getTimeAgo(latestLog.timestamp).text}
                        </span>
                      </div>
                      <p className="text-slate-200 line-clamp-2 text-[11px] leading-relaxed">
                        {latestLog.note || lead.admin_notes}
                      </p>
                      {latestLog.next_action && (
                        <p className="text-[10px] text-cyan-300 font-medium">
                          🎯 अगला कदम: {latestLog.next_action}
                        </p>
                      )}
                    </div>
                  ) : lead.admin_notes ? (
                    <p className="text-slate-300 line-clamp-2 bg-slate-950/40 p-2 rounded-lg border border-slate-800 text-[11px]">
                      <span className="font-bold text-slate-400 block text-[9px] uppercase">Note:</span>
                      {lead.admin_notes}
                    </p>
                  ) : lead.requirement ? (
                    <p className="text-slate-400 line-clamp-2 italic text-[11px]">
                      &quot;{lead.requirement}&quot;
                    </p>
                  ) : null}

                  {/* Tags */}
                  {Array.isArray(lead.tags) && lead.tags.length > 0 && (
                    <div className="flex items-center gap-1 flex-wrap">
                      {lead.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] bg-slate-800 text-slate-300 border border-slate-700 px-1.5 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </CardContent>

                {/* Card Actions Footer */}
                <div className="p-3 bg-slate-950/80 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <a
                      href={`tel:+91${(lead.mobile || '').replace(/\D/g, '')}`}
                      onClick={() => setTimeout(() => openCallLogger(lead), 800)}
                      className="inline-flex items-center justify-center h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold gap-1 shadow-sm transition-all"
                    >
                      <Phone className="h-3.5 w-3.5" /> Call
                    </a>
                    <Button
                      size="sm"
                      className="bg-amber-600 hover:bg-amber-500 text-white h-8 px-2.5 rounded-lg text-xs font-bold gap-1 shadow-sm"
                      onClick={() => openCallLogger(lead)}
                      title="Follow-up: Kya baat hui uska data dalein"
                    >
                      <MessageSquareText className="h-3.5 w-3.5" /> Follow-up
                    </Button>
                    <Button
                      size="sm"
                      className="bg-green-700 hover:bg-green-600 text-white h-8 px-2 rounded-lg text-xs font-bold gap-1"
                      onClick={() => openWhatsAppTemplate(lead)}
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-1">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 h-8 px-2 rounded-lg text-xs"
                      onClick={() => openLeadDetail(lead)}
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-red-400 hover:text-red-300 hover:bg-red-500/10 h-8 w-8 p-0 rounded-lg"
                      onClick={() => onDeleteLead && onDeleteLead(lead)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {/* ─── MODAL 1: Follow-up & Discussion Logger (क्या बात हुई?) ─────────────── */}
      <Dialog open={Boolean(callLogModalLead)} onOpenChange={(open) => !open && setCallLogModalLead(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-lg max-h-[92vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2 text-lg">
              <MessageSquareText className="h-5 w-5 text-amber-400" />
              Follow-up & Discussion Log (क्या बात हुई?)
            </DialogTitle>
            <DialogDescription className="text-slate-400 text-xs">
              Record conversation details & next steps for <span className="text-white font-bold">{callLogModalLead?.fullName}</span> (+91 {callLogModalLead?.mobile}) • {callLogModalLead?.locality || 'Varanasi'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Channel / Outcome Selection */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">
                1. बातचीत का माध्यम और परिणाम (Contact Channel & Status):
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {CALL_OUTCOMES.map((outcome) => {
                  const OIcon = outcome.icon
                  const isSelected = callOutcome === outcome.key
                  return (
                    <button
                      key={outcome.key}
                      type="button"
                      onClick={() => setCallOutcome(outcome.key)}
                      className={`flex flex-col items-start p-2 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'bg-slate-800 border-amber-500 text-white ring-1 ring-amber-500 shadow'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <OIcon className={`h-3.5 w-3.5 ${outcome.color}`} />
                        <span className="text-xs font-bold">{outcome.label}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-0.5">{outcome.hindi}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Conversation Details Textarea (क्या बात हुई?) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-amber-300 flex items-center gap-1">
                <MessageSquareText className="h-3.5 w-3.5" />
                2. क्या बात हुई? (Detailed Conversation / Remarks) <span className="text-red-400">*</span>
              </label>
              <Textarea
                placeholder="Buyer se kya baat hui? E.g. Unka budget kitna hai, plot kab dekhna chahte hain, kya requirements hain..."
                value={callNote}
                onChange={(e) => setCallNote(e.target.value)}
                className="bg-slate-950 border-slate-700 text-white text-xs min-h-[90px] placeholder:text-slate-500 leading-relaxed font-sans"
              />

              {/* Quick Conversation Chips */}
              <div className="space-y-1 pt-1">
                <span className="text-[10px] text-slate-400 font-bold block">
                  ⚡ Quick Discussion Points (क्लिक करके नोट में जोड़ें):
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {QUICK_CONVERSATION_CHIPS.map((chip, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => appendConversationChip(chip)}
                      className="text-[10px] bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white px-2 py-0.5 rounded-lg border border-slate-800 hover:border-amber-500/50 transition-colors"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Buyer Interest Level & Priority */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  3. Buyer का Interest Level:
                </label>
                <div className="grid grid-cols-3 gap-1">
                  <button
                    type="button"
                    onClick={() => setCallInterestLevel('high')}
                    className={`p-1.5 rounded-lg border text-center text-[10px] font-bold ${
                      callInterestLevel === 'high'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500 ring-1 ring-rose-500'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    🔥 High (Ready)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCallInterestLevel('medium')}
                    className={`p-1.5 rounded-lg border text-center text-[10px] font-bold ${
                      callInterestLevel === 'medium'
                        ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500 ring-1 ring-yellow-500'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    ⚡ Moderate
                  </button>
                  <button
                    type="button"
                    onClick={() => setCallInterestLevel('low')}
                    className={`p-1.5 rounded-lg border text-center text-[10px] font-bold ${
                      callInterestLevel === 'low'
                        ? 'bg-blue-500/20 text-blue-300 border-blue-500 ring-1 ring-blue-500'
                        : 'bg-slate-950 border-slate-800 text-slate-400'
                    }`}
                  >
                    ❄️ Low / Exploring
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  Lead Temperature:
                </label>
                <Select value={callNewPriority} onValueChange={setCallNewPriority}>
                  <SelectTrigger className="bg-slate-950 border-slate-700 text-xs h-8 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                    <SelectItem value="hot">🔥 HOT (Immediate Buyer)</SelectItem>
                    <SelectItem value="important">⭐ VIP / Important</SelectItem>
                    <SelectItem value="warm">⚡ WARM (1-3 Months)</SelectItem>
                    <SelectItem value="cold">❄️ COLD (Future/Casual)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Next Action Agreed (अगला कदम) */}
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                4. अगला कदम क्या तय हुआ? (Next Action Agreed):
              </label>
              <Input
                placeholder="e.g. Saturday 11 AM Site visit karwani hai, ya WhatsApp par map bhejna hai..."
                value={callNextAction}
                onChange={(e) => setCallNextAction(e.target.value)}
                className="bg-slate-950 border-slate-700 text-white text-xs h-9"
              />
              <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
                <span className="text-[10px] text-slate-400">Presets:</span>
                {NEXT_ACTION_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCallNextAction(preset)}
                    className="text-[10px] bg-slate-950 hover:bg-slate-800 text-cyan-300 px-2 py-0.5 rounded border border-cyan-800/60"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Next Follow-up Picker */}
            <div className="pt-1 border-t border-slate-800">
              <label className="text-xs font-bold text-slate-300 block mb-1">
                5. अगला फॉलो-अप कब करना है? (Next Follow-up Date & Time):
              </label>
              <Input
                type="datetime-local"
                value={callNextFollowUp}
                onChange={(e) => setCallNextFollowUp(e.target.value)}
                className="bg-slate-950 border-slate-700 text-white text-xs h-9"
              />

              {/* Quick Presets */}
              <div className="flex items-center gap-1.5 flex-wrap mt-2">
                <span className="text-[10px] text-slate-400">Presets:</span>
                <button
                  type="button"
                  onClick={() => {
                    const d = new Date()
                    d.setHours(18, 0, 0, 0)
                    setCallNextFollowUp(d.toISOString().slice(0, 16))
                  }}
                  className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded border border-slate-700"
                >
                  Today 6 PM
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const d = new Date()
                    d.setDate(d.getDate() + 1)
                    d.setHours(11, 0, 0, 0)
                    setCallNextFollowUp(d.toISOString().slice(0, 16))
                  }}
                  className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded border border-slate-700"
                >
                  Tomorrow 11 AM
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const d = new Date()
                    d.setDate(d.getDate() + 3)
                    d.setHours(11, 0, 0, 0)
                    setCallNextFollowUp(d.toISOString().slice(0, 16))
                  }}
                  className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-0.5 rounded border border-slate-700"
                >
                  In 3 Days
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const d = new Date()
                    const day = d.getDay()
                    const diff = (6 - day + 7) % 7 || 7
                    d.setDate(d.getDate() + diff)
                    d.setHours(11, 0, 0, 0)
                    setCallNextFollowUp(d.toISOString().slice(0, 16))
                  }}
                  className="text-[10px] bg-slate-800 hover:bg-slate-700 text-purple-300 px-2 py-0.5 rounded border border-purple-800"
                >
                  This Saturday 11 AM
                </button>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0 pt-2 border-t border-slate-800">
            <Button
              variant="ghost"
              className="text-slate-400 hover:text-white text-xs"
              onClick={() => setCallLogModalLead(null)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveCallLog}
              disabled={callUpdating}
              className="bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs px-5 shadow-md shadow-amber-950/40"
            >
              {callUpdating ? 'Saving...' : '💾 Save Follow-up & Discussion (सुरक्षित करें)'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ─── MODAL 2: Full Lead CRM Management Modal ──────────────────────────── */}
      <Dialog open={Boolean(selectedLead)} onOpenChange={(open) => !open && setSelectedLead(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between gap-3">
              <div>
                <DialogTitle className="text-white text-xl font-black flex items-center gap-2">
                  <User className="h-5 w-5 text-cyan-400" />
                  {selectedLead?.fullName}
                </DialogTitle>
                <DialogDescription className="text-slate-400 text-xs mt-0.5">
                  Lead ID: <span className="font-mono text-cyan-300">BL-{(selectedLead?.id || '101').slice(0, 8).toUpperCase()}</span> • Received: {formatFullDateTime(selectedLead?.created_at)} ({getTimeAgo(selectedLead?.created_at).text})
                </DialogDescription>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`tel:+91${(selectedLead?.mobile || '').replace(/\D/g, '')}`}
                  className="h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1 shadow"
                >
                  <Phone className="h-3.5 w-3.5" /> Direct Call
                </a>
                <Button
                  size="sm"
                  className="h-8 px-3 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold gap-1 shadow"
                  onClick={() => {
                    const targetLead = selectedLead
                    setSelectedLead(null)
                    openCallLogger(targetLead)
                  }}
                >
                  <MessageSquareText className="h-3.5 w-3.5" /> Log Follow-up
                </Button>
                <Button
                  size="sm"
                  className="h-8 px-3 bg-green-700 hover:bg-green-600 text-white text-xs font-bold gap-1"
                  onClick={() => openWhatsAppTemplate(selectedLead)}
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                </Button>
              </div>
            </div>
          </DialogHeader>

          {editFormData && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 py-3">
              {/* Left Column: Lead Info & Contact */}
              <div className="space-y-3.5 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <User className="h-4 w-4 text-cyan-400" /> Buyer Contact & Inquiries
                </h4>

                <div className="space-y-2">
                  <div>
                    <label className="text-[11px] font-bold text-slate-400">Full Name</label>
                    <Input
                      value={editFormData.fullName}
                      onChange={(e) => setEditFormData({ ...editFormData, fullName: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white text-xs h-8 mt-1"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-bold text-slate-400">Mobile Number</label>
                      <Input
                        value={editFormData.mobile}
                        onChange={(e) => setEditFormData({ ...editFormData, mobile: e.target.value })}
                        className="bg-slate-900 border-slate-700 text-white text-xs h-8 mt-1 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-400">WhatsApp</label>
                      <Input
                        value={editFormData.whatsapp}
                        onChange={(e) => setEditFormData({ ...editFormData, whatsapp: e.target.value })}
                        className="bg-slate-900 border-slate-700 text-white text-xs h-8 mt-1 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-400">Email (Optional)</label>
                    <Input
                      value={editFormData.email}
                      onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white text-xs h-8 mt-1"
                      placeholder="buyer@gmail.com"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-bold text-slate-400">Target Locality</label>
                      <Input
                        value={editFormData.locality}
                        onChange={(e) => setEditFormData({ ...editFormData, locality: e.target.value })}
                        className="bg-slate-900 border-slate-700 text-white text-xs h-8 mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-400">Budget & Size</label>
                      <Input
                        value={editFormData.sizeBudget}
                        onChange={(e) => setEditFormData({ ...editFormData, sizeBudget: e.target.value })}
                        className="bg-slate-900 border-slate-700 text-white text-xs h-8 mt-1 font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold text-slate-400">Original Inquiry Requirement</label>
                    <Textarea
                      value={editFormData.requirement}
                      onChange={(e) => setEditFormData({ ...editFormData, requirement: e.target.value })}
                      className="bg-slate-900 border-slate-700 text-white text-xs min-h-[60px] mt-1"
                    />
                  </div>

                  <div className="flex items-center justify-between p-2 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-xs font-bold text-slate-300">Wants Site Visit / Requested</span>
                    <button
                      type="button"
                      onClick={() => setEditFormData({ ...editFormData, wantsSiteVisit: !editFormData.wantsSiteVisit })}
                      className={`h-6 px-3 rounded-full text-[11px] font-bold transition-all ${
                        editFormData.wantsSiteVisit
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {editFormData.wantsSiteVisit ? 'YES (Requested)' : 'NO'}
                    </button>
                  </div>
                </div>

                {/* Tags Management */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800">
                  <label className="text-[11px] font-bold text-slate-400 block">Lead Tags & Badges</label>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {PRESET_TAGS.map((tag) => {
                      const isSel = (editFormData.tags || []).includes(tag)
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleEditTag(tag)}
                          className={`text-[10px] px-2 py-0.5 rounded-lg border font-bold transition-all ${
                            isSel
                              ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500'
                              : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {tag}
                        </button>
                      )
                    })}
                  </div>

                  <div className="flex items-center gap-1.5 pt-1">
                    <Input
                      placeholder="Add custom tag..."
                      value={customTagInput}
                      onChange={(e) => setCustomTagInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomTag())}
                      className="bg-slate-900 border-slate-700 text-xs h-7 text-white"
                    />
                    <Button
                      type="button"
                      size="sm"
                      onClick={addCustomTag}
                      className="h-7 text-xs bg-slate-800 hover:bg-slate-700 text-white"
                    >
                      Add
                    </Button>
                  </div>
                </div>
              </div>

              {/* Right Column: Stage, Temperature, Timeline */}
              <div className="space-y-3.5 bg-slate-950/70 p-4 rounded-2xl border border-slate-800">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Shield className="h-4 w-4 text-emerald-400" /> Pipeline & Follow-up Tracking
                </h4>

                {/* Priority / Temperature */}
                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">
                    Lead Priority / Temperature
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.values(PRIORITY_CONFIG).map((p) => {
                      const PI = p.icon
                      const isSel = editFormData.priority === p.key
                      return (
                        <button
                          key={p.key}
                          type="button"
                          onClick={() => setEditFormData({ ...editFormData, priority: p.key })}
                          className={`p-2 rounded-xl border text-left text-xs font-bold flex items-center gap-2 transition-all ${
                            isSel
                              ? `${p.colorClass} ring-1 ring-white/20 shadow`
                              : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <PI className="h-4 w-4 shrink-0" />
                          <div>
                            <p className="leading-tight">{p.label}</p>
                            <p className="text-[9px] font-normal opacity-80">{p.shortLabel}</p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Pipeline Stage */}
                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">
                    Pipeline Stage Status
                  </label>
                  <Select
                    value={editFormData.status}
                    onValueChange={(val) => setEditFormData({ ...editFormData, status: val })}
                  >
                    <SelectTrigger className="bg-slate-900 border-slate-700 text-white text-xs h-9">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                      {Object.entries(STATUS_CONFIG).map(([k, s]) => (
                        <SelectItem key={k} value={k}>
                          <span className={`inline-block h-2 w-2 rounded-full ${s.dotClass} mr-2`} />
                          {s.label} ({s.hindi})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Next Follow-up Date */}
                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">
                    Next Follow-up Date & Time
                  </label>
                  <Input
                    type="datetime-local"
                    value={editFormData.follow_up_date ? editFormData.follow_up_date.slice(0, 16) : ''}
                    onChange={(e) => setEditFormData({ ...editFormData, follow_up_date: e.target.value })}
                    className="bg-slate-900 border-slate-700 text-white text-xs h-9"
                  />
                </div>

                {/* Add New Note */}
                <div className="space-y-1.5 pt-2 border-t border-slate-800">
                  <label className="text-[11px] font-bold text-slate-400 block">
                    Add Interaction Note / Call Update
                  </label>
                  <Textarea
                    placeholder="Record notes from your call or meeting..."
                    value={newTimelineNote}
                    onChange={(e) => setNewTimelineNote(e.target.value)}
                    className="bg-slate-900 border-slate-700 text-white text-xs min-h-[60px]"
                  />
                </div>

                {/* Complete History Timeline (बातचीत का इतिहास) */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <label className="text-[11px] font-bold text-slate-400 flex items-center justify-between">
                    <span>📜 Follow-up & Conversation History (बातचीत का इतिहास)</span>
                    <History className="h-3.5 w-3.5 text-slate-500" />
                  </label>
                  <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                    {Array.isArray(selectedLead.call_logs) && selectedLead.call_logs.length > 0 ? (
                      selectedLead.call_logs.map((log, idx) => (
                        <div key={idx} className="bg-slate-900/90 p-2.5 rounded-xl border border-slate-800 text-xs space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-bold text-amber-400 uppercase flex items-center gap-1">
                              <MessageSquareText className="h-3 w-3" />
                              {log.call_status ? log.call_status.replace('_', ' ') : 'Follow-up'}
                            </span>
                            <span className="font-mono text-slate-400">{formatFullDateTime(log.timestamp)}</span>
                          </div>
                          <p className="text-slate-200 text-xs leading-relaxed font-sans">{log.note}</p>
                          {log.next_action && (
                            <p className="text-[10px] text-cyan-300 font-medium">
                              🎯 अगला कदम: {log.next_action}
                            </p>
                          )}
                          {log.next_follow_up && (
                            <p className="text-[9px] text-slate-500">
                              ⏰ Next Follow-up: {formatFullDateTime(log.next_follow_up)}
                            </p>
                          )}
                        </div>
                      ))
                    ) : (
                      <p className="text-[11px] text-slate-500 italic py-3 text-center">
                        No previous follow-up records. Click &quot;Log Follow-up&quot; above to add conversation details.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0 border-t border-slate-800 pt-3">
            <Button
              variant="ghost"
              className="text-slate-400 hover:text-white text-xs"
              onClick={() => setSelectedLead(null)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveLeadDetail}
              disabled={isSavingEdit}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-6"
            >
              {isSavingEdit ? 'Saving Changes...' : 'Save Lead Changes'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ─── MODAL 3: WhatsApp Templates & Direct Chat ────────────────────────── */}
      <Dialog open={Boolean(whatsAppModalLead)} onOpenChange={(open) => !open && setWhatsAppModalLead(null)}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2 text-lg">
              <MessageCircle className="h-5 w-5 text-green-400" /> WhatsApp Direct Follow-up
            </DialogTitle>
            <DialogDescription className="text-slate-400 text-xs">
              Send a personalized property message to <span className="text-white font-bold">{whatsAppModalLead?.fullName}</span> (+91 {whatsAppModalLead?.whatsapp || whatsAppModalLead?.mobile})
            </DialogDescription>
          </DialogHeader>

          {whatsAppModalLead && (
            <div className="space-y-3 py-2">
              <p className="text-xs text-slate-300 font-bold">
                Choose a pre-written template or click to start chat:
              </p>

              {/* Template 1: Initial Follow-up */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2 hover:border-green-600/50 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-green-400">
                    Template 1: General Follow-up & Verification
                  </span>
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-500 text-white h-7 text-[11px] gap-1 font-bold"
                    onClick={() => {
                      const msg = `Namaste ${whatsAppModalLead.fullName} ji, PropertyPass se call kiya tha regarding your property enquiry for ${whatsAppModalLead.locality || 'Varanasi'} (${whatsAppModalLead.sizeBudget || 'plots'}). Hamare paas VDA approved and registry-ready verified options available hain. Kya hum abhi baat kar sakte hain?`
                      sendWhatsAppMessage(whatsAppModalLead.whatsapp || whatsAppModalLead.mobile, msg)
                      setWhatsAppModalLead(null)
                    }}
                  >
                    <Send className="h-3 w-3" /> Send
                  </Button>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans bg-slate-900 p-2 rounded-lg border border-slate-800">
                  &quot;Namaste {whatsAppModalLead.fullName} ji, PropertyPass se call kiya tha regarding your property enquiry for {whatsAppModalLead.locality || 'Varanasi'} ({whatsAppModalLead.sizeBudget || 'plots'}). Hamare paas VDA approved and registry-ready verified options available hain. Kya hum abhi baat kar sakte hain?&quot;
                </p>
              </div>

              {/* Template 2: Site Visit Scheduling */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2 hover:border-purple-600/50 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-400">
                    Template 2: Free Site Visit Invitation
                  </span>
                  <Button
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-500 text-white h-7 text-[11px] gap-1 font-bold"
                    onClick={() => {
                      const msg = `Namaste ${whatsAppModalLead.fullName} ji, ${whatsAppModalLead.locality || 'Varanasi'} me aapke budget (${whatsAppModalLead.sizeBudget || 'plots'}) ke mutabik clear-title plots available hain. Kya hum is Saturday ya Sunday ko site visit schedule karein? Hamari team aapko complete layout dikha degi.`
                      sendWhatsAppMessage(whatsAppModalLead.whatsapp || whatsAppModalLead.mobile, msg)
                      setWhatsAppModalLead(null)
                    }}
                  >
                    <Send className="h-3 w-3" /> Send
                  </Button>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans bg-slate-900 p-2 rounded-lg border border-slate-800">
                  &quot;Namaste {whatsAppModalLead.fullName} ji, ${whatsAppModalLead.locality || 'Varanasi'} me aapke budget (${whatsAppModalLead.sizeBudget || 'plots'}) ke mutabik clear-title plots available hain. Kya hum is Saturday ya Sunday ko site visit schedule karein?&quot;
                </p>
              </div>

              {/* Template 3: Legal Documents & Circle Rate */}
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2 hover:border-cyan-600/50 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-cyan-400">
                    Template 3: Circle Rate & Legal Docs Ready
                  </span>
                  <Button
                    size="sm"
                    className="bg-cyan-600 hover:bg-cyan-500 text-white h-7 text-[11px] gap-1 font-bold"
                    onClick={() => {
                      const msg = `Namaste ${whatsAppModalLead.fullName} ji, ${whatsAppModalLead.locality || 'Varanasi'} ke verified plots ke circle rate calculation aur 143/registry legal reports PropertyPass database me verify ho chuki hain. Details dekhne ke liye batayein: https://propertypass.in`
                      sendWhatsAppMessage(whatsAppModalLead.whatsapp || whatsAppModalLead.mobile, msg)
                      setWhatsAppModalLead(null)
                    }}
                  >
                    <Send className="h-3 w-3" /> Send
                  </Button>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans bg-slate-900 p-2 rounded-lg border border-slate-800">
                  &quot;Namaste {whatsAppModalLead.fullName} ji, ${whatsAppModalLead.locality || 'Varanasi'} ke verified plots ke circle rate calculation aur legal reports PropertyPass database me verify ho chuki hain. Details dekhne ke liye batayein.&quot;
                </p>
              </div>

              <div className="text-center pt-2">
                <Button
                  variant="outline"
                  className="border-slate-700 text-slate-300 hover:text-white text-xs"
                  onClick={() => {
                    sendWhatsAppMessage(whatsAppModalLead.whatsapp || whatsAppModalLead.mobile, `Hi ${whatsAppModalLead.fullName} ji, this is regarding PropertyPass.in`)
                    setWhatsAppModalLead(null)
                  }}
                >
                  Or Open Blank WhatsApp Chat
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ─── MODAL 4: Add New Buyer Lead (Walk-in / Direct Call) ──────────────── */}
      <Dialog open={isAddLeadOpen} onOpenChange={setIsAddLeadOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2 text-lg">
              <Plus className="h-5 w-5 text-emerald-400" /> Add New Buyer Lead
            </DialogTitle>
            <DialogDescription className="text-slate-400 text-xs">
              Enter details for walk-in, phone call or direct buyer enquiry into PropertyPass CRM.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateLeadSubmit} className="space-y-3.5 py-2">
            <div>
              <label className="text-xs font-bold text-slate-300">
                Buyer Full Name <span className="text-red-400">*</span>
              </label>
              <Input
                required
                placeholder="e.g. Ramesh Chandra Verma"
                value={newLeadForm.fullName}
                onChange={(e) => setNewLeadForm({ ...newLeadForm, fullName: e.target.value })}
                className="bg-slate-950 border-slate-700 text-white text-xs h-9 mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-bold text-slate-300">
                  Mobile Number <span className="text-red-400">*</span>
                </label>
                <Input
                  required
                  placeholder="9839XXXXXX"
                  value={newLeadForm.mobile}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, mobile: e.target.value })}
                  className="bg-slate-950 border-slate-700 text-white text-xs h-9 mt-1 font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-300">WhatsApp Number</label>
                <Input
                  placeholder="Leave empty if same as mobile"
                  value={newLeadForm.whatsapp}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, whatsapp: e.target.value })}
                  className="bg-slate-950 border-slate-700 text-white text-xs h-9 mt-1 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-bold text-slate-300">Target Locality</label>
                <Select
                  value={newLeadForm.locality}
                  onValueChange={(val) => setNewLeadForm({ ...newLeadForm, locality: val })}
                >
                  <SelectTrigger className="bg-slate-950 border-slate-700 text-white text-xs h-9 mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs max-h-56">
                    {localitiesList.map(loc => (
                      <SelectItem key={loc.slug} value={loc.name || loc.slug}>
                        {loc.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">Plot Size & Budget</label>
                <Select
                  value={newLeadForm.sizeBudget}
                  onValueChange={(val) => setNewLeadForm({ ...newLeadForm, sizeBudget: val })}
                >
                  <SelectTrigger className="bg-slate-950 border-slate-700 text-white text-xs h-9 mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                    <SelectItem value="Under ₹30 Lakh | Small Plot / Budget">Under ₹30 Lakh | Small Plot</SelectItem>
                    <SelectItem value="₹30 Lakh – ₹50 Lakh">₹30 Lakh – ₹50 Lakh</SelectItem>
                    <SelectItem value="₹50 Lakh – ₹1 Cr | Residential Plot">₹50 Lakh – ₹1 Cr | Residential</SelectItem>
                    <SelectItem value="Above ₹1 Cr | Premium / Commercial">Above ₹1 Cr | Premium</SelectItem>
                    <SelectItem value="Any size – Need Investment Advice">Any size – Investment Advice</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs font-bold text-slate-300">Initial Priority / Temperature</label>
                <Select
                  value={newLeadForm.priority}
                  onValueChange={(val) => setNewLeadForm({ ...newLeadForm, priority: val })}
                >
                  <SelectTrigger className="bg-slate-950 border-slate-700 text-white text-xs h-9 mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                    <SelectItem value="hot">🔥 HOT (High Intent)</SelectItem>
                    <SelectItem value="important">⭐ VIP / Important</SelectItem>
                    <SelectItem value="warm">⚡ WARM (Active)</SelectItem>
                    <SelectItem value="cold">❄️ COLD (Exploring)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300">Initial Status</label>
                <Select
                  value={newLeadForm.status}
                  onValueChange={(val) => setNewLeadForm({ ...newLeadForm, status: val })}
                >
                  <SelectTrigger className="bg-slate-950 border-slate-700 text-white text-xs h-9 mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs">
                    <SelectItem value="new">🟡 New / Fresh</SelectItem>
                    <SelectItem value="contacted">🔵 Contacted</SelectItem>
                    <SelectItem value="follow_up">🟠 Follow-up Due</SelectItem>
                    <SelectItem value="site_visit">🟣 Site Visit Scheduled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">Initial Follow-up Date & Time</label>
              <Input
                type="datetime-local"
                value={newLeadForm.follow_up_date}
                onChange={(e) => setNewLeadForm({ ...newLeadForm, follow_up_date: e.target.value })}
                className="bg-slate-950 border-slate-700 text-white text-xs h-9 mt-1"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300">Requirement / Initial Note</label>
              <Textarea
                placeholder="What did the buyer ask for? Plot dimensions, specific road width, registry time..."
                value={newLeadForm.requirement}
                onChange={(e) => setNewLeadForm({ ...newLeadForm, requirement: e.target.value })}
                className="bg-slate-950 border-slate-700 text-white text-xs min-h-[60px] mt-1"
              />
            </div>

            <DialogFooter className="gap-2 sm:gap-0 pt-2 border-t border-slate-800">
              <Button
                type="button"
                variant="ghost"
                className="text-slate-400 hover:text-white text-xs"
                onClick={() => setIsAddLeadOpen(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isCreatingLead}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
              >
                {isCreatingLead ? 'Creating Lead...' : 'Add Buyer Lead to CRM'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
