'use client'

import { useState, useMemo } from 'react'
import {
  Phone, PhoneCall, PhoneForwarded, PhoneMissed, PhoneOff,
  MessageCircle, Calendar, Clock, AlertCircle, CheckCircle2,
  XCircle, Search, Filter, Download, Plus, Trash2, Edit,
  ExternalLink, Flame, Snowflake, Sparkles, Star, Tag,
  ChevronDown, Check, X, User, MapPin, IndianRupee, History,
  Send, Copy, ArrowUpDown, RefreshCw, LayoutList, LayoutGrid,
  Shield, AlertTriangle, Layers, MoreVertical, MessageSquareText,
  Lightbulb, ArrowLeft, CheckSquare, Compass, Briefcase, Globe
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
  { key: 'connected', label: 'Call Connected', hindi: 'कॉल पर बातचीत हुई', icon: PhoneCall, color: 'text-emerald-400' },
  { key: 'callback_requested', label: 'Callback Requested', hindi: 'बाद में कॉल करने को कहा', icon: PhoneForwarded, color: 'text-amber-400' },
  { key: 'whatsapp_chat', label: 'WhatsApp Discussion', hindi: 'व्हाट्सएप पर बात हुई', icon: MessageCircle, color: 'text-green-400' },
  { key: 'meeting', label: 'In-person Meeting', hindi: 'आमने-सामने मुलाकात', icon: User, color: 'text-cyan-400' },
  { key: 'not_reachable', label: 'Not Reachable', hindi: 'कॉल नहीं लगा', icon: PhoneOff, color: 'text-rose-400' },
  { key: 'busy', label: 'Busy / No Answer', hindi: 'व्यस्त / नहीं उठाया', icon: PhoneMissed, color: 'text-orange-400' },
  { key: 'wrong_number', label: 'Wrong Number', hindi: 'गलत नंबर', icon: XCircle, color: 'text-slate-400' }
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
  agents = [],
  onRefresh,
  onUpdateLead,
  onDeleteLead,
  localitiesList = []
}) {
  // Navigation: Null means showing all leads, when set means viewing executive lead CRM page
  const [activeDetailLead, setActiveDetailLead] = useState(null)

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [localityFilter, setLocalityFilter] = useState('all')
  const [followUpFilter, setFollowUpFilter] = useState('all')
  const [sortBy, setSortBy] = useState('date_desc')
  const [viewMode, setViewMode] = useState('table')

  // Modals State
  const [whatsAppModalLead, setWhatsAppModalLead] = useState(null)
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false)

  // Executive View: Follow-up & Discussion State (क्या बात हुई?)
  const [followUpOutcome, setFollowUpOutcome] = useState('connected')
  const [followUpRemark, setFollowUpRemark] = useState('')
  const [followUpNextAction, setFollowUpNextAction] = useState('')
  const [followUpNextDate, setFollowUpNextDate] = useState('')
  const [isSubmittingRemark, setIsSubmittingRemark] = useState(false)

  // Executive View: Team Lead Suggestion State
  const [tlSuggestionText, setTlSuggestionText] = useState('')
  const [isSavingTlSuggestion, setIsSavingTlSuggestion] = useState(false)

  // Add New Lead Form State
  const [newLeadForm, setNewLeadForm] = useState({
    fullName: '',
    mobile: '',
    whatsapp: '',
    email: '',
    locality: 'Shivpur',
    sizeBudget: '₹30 Lakh – ₹50 Lakh',
    quoted_rate: '',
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

  // Helper to open executive lead view
  const openExecutiveLead = (lead) => {
    setActiveDetailLead(lead)
    setFollowUpRemark('')
    setFollowUpOutcome(lead.call_status || 'connected')
    setFollowUpNextAction('')
    setFollowUpNextDate('')
    setTlSuggestionText(lead.admin_guidance || '')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Submit Follow-Up Remark from Executive View
  const handleSaveFollowUpRemark = async () => {
    if (!activeDetailLead || !onUpdateLead) return
    if (!followUpRemark.trim()) {
      alert('Please enter follow-up remarks (क्या बात हुई)')
      return
    }

    setIsSubmittingRemark(true)
    try {
      const outcomeObj = CALL_OUTCOMES.find(o => o.key === followUpOutcome) || CALL_OUTCOMES[0]
      const discussionText = followUpRemark.trim()

      const newLogEntry = {
        id: 'fup-' + Date.now(),
        timestamp: new Date().toISOString(),
        note: discussionText,
        call_status: followUpOutcome,
        next_action: followUpNextAction,
        next_follow_up: followUpNextDate,
        logged_by: 'Admin'
      }

      let newStatus = activeDetailLead.status || 'new'
      if (followUpNextAction.toLowerCase().includes('site visit') || discussionText.toLowerCase().includes('site visit')) {
        newStatus = 'site_visit'
      } else if (followUpOutcome === 'connected' && newStatus === 'new') {
        newStatus = 'contacted'
      } else if (followUpOutcome === 'callback_requested' && (newStatus === 'new' || newStatus === 'contacted')) {
        newStatus = 'follow_up'
      }

      const patch = {
        call_status: followUpOutcome,
        last_called_at: new Date().toISOString(),
        status: newStatus,
        admin_notes: discussionText,
        new_call_log: newLogEntry
      }

      if (followUpNextDate) {
        patch.follow_up_date = followUpNextDate
      }

      await onUpdateLead(activeDetailLead.id, patch)

      // Update active lead locally
      setActiveDetailLead(prev => ({
        ...prev,
        ...patch,
        call_logs: [newLogEntry, ...(Array.isArray(prev?.call_logs) ? prev.call_logs : [])]
      }))

      setFollowUpRemark('')
      setFollowUpNextAction('')
      setFollowUpNextDate('')
    } catch (err) {
      console.error('Failed to save follow-up remark:', err)
      alert('Error saving follow-up remark')
    } finally {
      setIsSubmittingRemark(false)
    }
  }

  // Save Team Lead Suggestion
  const handleSaveTlSuggestion = async () => {
    if (!activeDetailLead || !onUpdateLead) return
    setIsSavingTlSuggestion(true)
    try {
      const patch = { admin_guidance: tlSuggestionText.trim() }
      await onUpdateLead(activeDetailLead.id, patch)
      setActiveDetailLead(prev => ({ ...prev, admin_guidance: tlSuggestionText.trim() }))
    } catch (err) {
      console.error('Failed to save TL suggestion:', err)
      alert('Error saving guidance')
    } finally {
      setIsSavingTlSuggestion(false)
    }
  }

  // Confirm Deal / Booking Action
  const handleConfirmBooking = async () => {
    if (!activeDetailLead || !onUpdateLead) return
    if (!confirm(`Confirm Deal for ${activeDetailLead.fullName}? Status will be marked as Converted.`)) return

    const patch = {
      status: 'converted',
      priority: 'hot',
      admin_notes: 'Deal Confirmed by Admin'
    }
    await onUpdateLead(activeDetailLead.id, patch)
    setActiveDetailLead(prev => ({ ...prev, ...patch }))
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
          const propMatch = (lead.property_title || '').toLowerCase().includes(q)
          const agentMatch = (lead.agent_name || '').toLowerCase().includes(q) || (lead.agent_phone || '').toLowerCase().includes(q)
          if (!nameMatch && !mobileMatch && !whatsappMatch && !localityMatch && !reqMatch && !noteMatch && !budgetMatch && !propMatch && !agentMatch) {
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
          quoted_rate: '',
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

  const sendWhatsAppMessage = (phone, text) => {
    const clean = (phone || '').replace(/\D/g, '')
    const finalPhone = clean.startsWith('91') ? clean : '91' + clean
    const url = `https://wa.me/${finalPhone}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // VIEW 1: EXECUTIVE LEAD DETAIL & FOLLOW-UP VIEW (MATCHES USER SCREENSHOT)
  // ═════════════════════════════════════════════════════════════════════════════
  if (activeDetailLead) {
    const lead = activeDetailLead
    const priorityKey = lead.priority || 'warm'
    const pConfig = PRIORITY_CONFIG[priorityKey] || PRIORITY_CONFIG.warm
    const statusKey = lead.status || 'new'
    const sConfig = STATUS_CONFIG[statusKey] || STATUS_CONFIG.new
    const arrivalTime = getTimeAgo(lead.created_at)

    return (
      <div className="space-y-6 animate-in fade-in duration-200">
        {/* ─── Top Header (Lead #LEAD-XXXX • Back Button • Confirm Booking) ─── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-400">
              <CheckSquare className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
                Lead #BL-{(lead.id || '101').slice(0, 8).toUpperCase()}
                <Badge className={`text-xs font-bold border ml-1 ${pConfig.colorClass}`}>
                  {pConfig.shortLabel}
                </Badge>
              </h1>
              <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-2 flex-wrap">
                <span>Customer Enquiry</span>
                <span>•</span>
                <span className="font-mono text-cyan-300 font-bold">+91 {lead.mobile}</span>
                <span>•</span>
                <span>{lead.source || 'Website Enquiry Form'}</span>
                <span>•</span>
                <span className="text-slate-500">{arrivalTime.text}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            {/* Confirm Booking / Deal Button (Emerald pill like in screenshot) */}
            <Button
              onClick={handleConfirmBooking}
              className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-full font-black text-xs uppercase px-5 py-2 tracking-wider shadow-sm transition-all"
            >
              <CheckCircle2 className="h-4 w-4 mr-1.5 text-emerald-400" />
              CONFIRM BOOKING
            </Button>

            {/* Direct Call Button */}
            <a
              href={`tel:+91${(lead.mobile || '').replace(/\D/g, '')}`}
              className="inline-flex items-center justify-center bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 rounded-full font-bold text-xs px-4 py-2 gap-1.5 transition-all"
            >
              <Phone className="h-3.5 w-3.5" /> Call Now
            </a>

            {/* WhatsApp Button */}
            <Button
              onClick={() => setWhatsAppModalLead(lead)}
              className="bg-green-600/20 hover:bg-green-600/30 text-green-300 border border-green-500/40 rounded-full font-bold text-xs px-4 py-2 gap-1.5"
            >
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
            </Button>

            {/* Back to Leads Button */}
            <Button
              variant="outline"
              onClick={() => setActiveDetailLead(null)}
              className="border-slate-700 hover:bg-slate-800 text-slate-300 rounded-full text-xs font-bold px-4 py-2 gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Leads
            </Button>
          </div>
        </div>

        {/* ─── Main 2-Column Dashboard Grid ────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ════ LEFT COLUMN: Lead & Customer Details Card ════════════════════ */}
          <div className="lg:col-span-7 space-y-6">
            <Card className="bg-slate-900 border-slate-800 rounded-2xl shadow-xl overflow-hidden">
              <CardHeader className="p-6 pb-4 border-b border-slate-800/80">
                <CardTitle className="text-lg font-black text-white flex items-center justify-between">
                  <span>Lead & Customer Details</span>
                  <Badge className={`text-xs font-bold border ${sConfig.colorClass}`}>
                    <span className={`h-2 w-2 rounded-full mr-1.5 ${sConfig.dotClass}`} />
                    {sConfig.label}
                  </Badge>
                </CardTitle>
              </CardHeader>

              <CardContent className="p-6 space-y-6">
                {/* 3-Column Micro-Label Grid (Matches screenshot style) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-5 gap-x-6">
                  {/* Customer Name */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      CUSTOMER NAME
                    </p>
                    <p className="text-sm font-bold text-white mt-1">
                      {lead.fullName || '—'}
                    </p>
                  </div>

                  {/* Mobile */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      MOBILE
                    </p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Phone className="h-3.5 w-3.5 text-rose-400" />
                      <a
                        href={`tel:+91${(lead.mobile || '').replace(/\D/g, '')}`}
                        className="text-sm font-bold font-mono text-white hover:text-cyan-300"
                      >
                        +91 {lead.mobile}
                      </a>
                    </div>
                  </div>

                  {/* Call Source */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      CALL SOURCE
                    </p>
                    <p className="text-sm font-bold text-white mt-1">
                      {lead.source || 'Locality Form'}
                    </p>
                  </div>

                  {/* Website */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-1">
                      <Globe className="h-3 w-3 text-cyan-400" /> WEBSITE
                    </p>
                    <p className="text-sm font-bold text-cyan-400 mt-1">
                      propertypass.in
                    </p>
                  </div>

                  {/* Pickup City / Target Locality */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      TARGET LOCALITY
                    </p>
                    <p className="text-sm font-bold text-white mt-1 capitalize">
                      {lead.locality || 'Varanasi'}
                    </p>
                  </div>

                  {/* Destination / Landmark */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      DESTINATION / LANDMARK
                    </p>
                    <p className="text-sm font-bold text-white mt-1">
                      {lead.destination || 'Ring Road / Airport Highway'}
                    </p>
                  </div>

                  {/* Property Type Requested */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      PROPERTY TYPE REQUESTED
                    </p>
                    <p className="text-sm font-bold text-amber-300 mt-1">
                      {lead.property_type || 'VDA Approved Plot'}
                    </p>
                  </div>

                  {/* Enquiry Date & Time */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      ENQUIRY DATE & TIME
                    </p>
                    <p className="text-xs font-bold text-white mt-1">
                      {formatFullDateTime(lead.created_at)}
                    </p>
                  </div>

                  {/* Follow Up Date */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      FOLLOW UP DATE
                    </p>
                    <p className="text-xs font-bold text-white mt-1">
                      {lead.follow_up_date ? formatFullDateTime(lead.follow_up_date) : 'Not Scheduled'}
                    </p>
                  </div>

                  {/* Trip Type / Usage Purpose */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      PURPOSE / TRIP TYPE
                    </p>
                    <p className="text-xs font-bold text-white mt-1 uppercase">
                      {lead.purpose || 'Self-Use / Investment'}
                    </p>
                  </div>

                  {/* Customer State (GST) */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      CUSTOMER STATE (GST)
                    </p>
                    <p className="text-xs font-bold text-purple-400 mt-1">
                      Uttar Pradesh, Varanasi
                    </p>
                  </div>

                  {/* Budget / Web Rate */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      WEB RATE / BUDGET (₹)
                    </p>
                    <p className="text-sm font-bold font-mono text-white mt-1">
                      {lead.sizeBudget || '₹30,00,000'}
                    </p>
                  </div>

                  {/* Final Quoted Rate */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      FINAL QUOTED RATE (₹)
                    </p>
                    <p className="text-lg font-black font-mono text-emerald-400 mt-0.5">
                      {lead.quoted_rate || lead.sizeBudget || '₹42,50,000'}
                    </p>
                  </div>

                  {/* Assigned Employee / Listing Agent */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      LISTING AGENT / ASSIGNED TO
                    </p>
                    <p className="text-sm font-bold text-emerald-300 mt-1">
                      {lead.agent_name
                        ? `${lead.agent_name}${lead.agent_phone ? ` (${lead.agent_phone})` : ''}`
                        : (lead.assigned_to || 'Admin (PropertyPass)')}
                    </p>
                    {lead.property_title && (
                      <p className="text-[11px] text-cyan-300 mt-0.5 truncate" title={lead.property_title}>
                        Property: {lead.property_title}
                      </p>
                    )}
                    {lead.agent_phone && (
                      <Button
                        size="sm"
                        className="mt-2 bg-emerald-600 hover:bg-emerald-500 text-white h-7 text-[11px] font-bold gap-1"
                        onClick={() => {
                          const agPhone = lead.agent_phone.replace(/\D/g, '').slice(-10)
                          const msg = `Hi ${lead.agent_name || 'Partner'}, new buyer lead from PropertyPass for your listing "${lead.property_title || lead.locality}":\nBuyer: ${lead.fullName}\nPhone: +91 ${lead.mobile}\nBudget/Size: ${lead.sizeBudget || 'N/A'}\nNote: ${lead.requirement || 'Wants details / site visit'}\nPlease contact and update.`
                          window.open(`https://wa.me/91${agPhone}?text=${encodeURIComponent(msg)}`, '_blank')
                        }}
                      >
                        <Send className="h-3 w-3" /> Send Lead to Agent
                      </Button>
                    )}
                    {agents.length > 0 && (
                      <div className="mt-2">
                        <Select
                          value={lead.agent_id || 'none'}
                          onValueChange={async (val) => {
                            if (val === 'none') return
                            const picked = agents.find(a => a.id === val)
                            if (!picked) return
                            const patch = {
                              agent_id: picked.id,
                              agent_name: picked.name || picked.email,
                              agent_phone: picked.phone || '',
                              assigned_to: picked.name || picked.email,
                            }
                            await onUpdateLead(lead.id, patch)
                            setActiveDetailLead(prev => ({ ...prev, ...patch }))
                          }}
                        >
                          <SelectTrigger className="bg-slate-950 border-slate-800 text-[11px] h-7 text-slate-300">
                            <SelectValue placeholder="Assign to Agent..." />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-900 border-slate-800 text-white text-xs max-h-[220px]">
                            <SelectItem value="none">Assign / Change Agent...</SelectItem>
                            {agents.map(ag => (
                              <SelectItem key={ag.id} value={ag.id}>
                                {ag.name || ag.email} {ag.phone ? `(${ag.phone})` : ''}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>

                  {/* Site Visit Status */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      SITE VISIT REQUEST
                    </p>
                    <p className="text-xs font-bold text-purple-300 mt-1">
                      {lead.wantsSiteVisit ? 'Yes (Requested)' : 'No'}
                    </p>
                  </div>
                </div>

                {/* Inline Controls: Priority & Pipeline Stage */}
                <div className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                      LEAD TEMPERATURE / PRIORITY
                    </label>
                    <Select
                      value={lead.priority || 'warm'}
                      onValueChange={async (val) => {
                        await onUpdateLead(lead.id, { priority: val })
                        setActiveDetailLead(prev => ({ ...prev, priority: val }))
                      }}
                    >
                      <SelectTrigger className={`bg-slate-950 border-slate-800 text-xs h-9 rounded-xl font-bold ${pConfig.colorClass}`}>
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

                  <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                      PIPELINE STAGE STATUS
                    </label>
                    <Select
                      value={lead.status || 'new'}
                      onValueChange={async (val) => {
                        await onUpdateLead(lead.id, { status: val })
                        setActiveDetailLead(prev => ({ ...prev, status: val }))
                      }}
                    >
                      <SelectTrigger className={`bg-slate-950 border-slate-800 text-xs h-9 rounded-xl font-bold ${sConfig.colorClass}`}>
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
                </div>

                {/* Original Requirement Note */}
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    CUSTOMER REQUIREMENT & INQUIRY NOTES
                  </p>
                  <p className="text-xs text-slate-200 leading-relaxed font-sans">
                    {lead.requirement || 'No specific requirement written by customer during enquiry.'}
                  </p>
                </div>

                {/* Tags */}
                {Array.isArray(lead.tags) && lead.tags.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      TAGS & BADGES
                    </p>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {lead.tags.map((tag, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-slate-800 text-cyan-300 text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* ════ RIGHT COLUMN: TL Suggestion & Add Follow-Up Remark ═══════════ */}
          <div className="lg:col-span-5 space-y-6">
            {/* ─── CARD 1: Team Lead (TL) Suggestion (PURPLE CARD IN SCREENSHOT) ─── */}
            <div className="rounded-2xl border border-purple-800/80 bg-gradient-to-b from-[#3b0764] to-[#250442] shadow-2xl p-5 text-white space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 bg-yellow-400/20 rounded-xl text-yellow-300">
                  <Lightbulb className="h-5 w-5 fill-yellow-400/30" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white leading-tight">
                    Team Lead (TL) Suggestion
                  </h3>
                  <p className="text-xs text-purple-200/80 mt-0.5">
                    Guidance for assigned employee
                  </p>
                </div>
              </div>

              {/* Current saved suggestion or placeholder */}
              <div className="p-3.5 bg-purple-950/60 rounded-xl border border-purple-700/50 text-xs min-h-[60px] flex items-center justify-center text-center">
                {lead.admin_guidance ? (
                  <p className="text-purple-100 font-medium text-left w-full leading-relaxed">
                    {lead.admin_guidance}
                  </p>
                ) : (
                  <p className="text-purple-300/70 italic text-xs">
                    No suggestion added by Team Lead yet for this lead.
                  </p>
                )}
              </div>

              {/* Add / Update Suggestion Form */}
              <div className="space-y-2 pt-1 border-t border-purple-800/60">
                <p className="text-[10px] font-black uppercase tracking-wider text-purple-200">
                  + ADD SUGGESTION FOR EMPLOYEE
                </p>
                <Textarea
                  placeholder="Enter instructions, advice on handling customer, discount limits, verified plots list..."
                  value={tlSuggestionText}
                  onChange={(e) => setTlSuggestionText(e.target.value)}
                  className="bg-purple-950/80 border-purple-700 text-white placeholder:text-purple-300/50 text-xs min-h-[75px] rounded-xl focus:border-yellow-400"
                />

                <Button
                  onClick={handleSaveTlSuggestion}
                  disabled={isSavingTlSuggestion}
                  className="w-full bg-[#4a154b] hover:bg-[#5e1b60] text-white font-bold text-xs py-2.5 rounded-xl border border-purple-600/50 shadow-md gap-1.5 transition-all"
                >
                  <Briefcase className="h-4 w-4 text-purple-300" />
                  {isSavingTlSuggestion ? 'Saving...' : '💾 Save TL Suggestion for Employee'}
                </Button>
              </div>
            </div>

            {/* ─── CARD 2: Add Follow-Up Remark (SPEECH BUBBLE IN SCREENSHOT) ─── */}
            <Card className="bg-slate-900 border-slate-800 rounded-2xl shadow-xl overflow-hidden">
              <CardHeader className="p-5 pb-3 border-b border-slate-800/80">
                <CardTitle className="text-base font-black text-white flex items-center gap-2">
                  <MessageSquareText className="h-5 w-5 text-amber-400" />
                  Add Follow-Up Remark
                </CardTitle>
                <p className="text-xs text-slate-400 mt-0.5">
                  Record conversation details, customer response & next steps
                </p>
              </CardHeader>

              <CardContent className="p-5 space-y-4">
                {/* Contact Outcome Pills */}
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1.5">
                    CALL / CONTACT STATUS
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {CALL_OUTCOMES.slice(0, 4).map((outcome) => {
                      const OIcon = outcome.icon
                      const isSel = followUpOutcome === outcome.key
                      return (
                        <button
                          key={outcome.key}
                          type="button"
                          onClick={() => setFollowUpOutcome(outcome.key)}
                          className={`p-2 rounded-xl border text-left text-xs font-bold flex items-center gap-1.5 transition-all ${
                            isSel
                              ? 'bg-slate-800 border-amber-500 text-white ring-1 ring-amber-500 shadow'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <OIcon className={`h-3.5 w-3.5 ${outcome.color}`} />
                          <span className="truncate">{outcome.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Follow-Up Remarks Textarea */}
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-amber-300 block mb-1">
                    FOLLOW-UP CALL REMARKS (क्या बात हुई?) *
                  </label>
                  <Textarea
                    placeholder="Enter follow-up call notes, rate negotiation, customer response..."
                    value={followUpRemark}
                    onChange={(e) => setFollowUpRemark(e.target.value)}
                    className="bg-slate-950 border-slate-700 text-white placeholder:text-slate-500 text-xs min-h-[90px] rounded-xl leading-relaxed font-sans"
                  />

                  {/* Quick Discussion Chips */}
                  <div className="pt-1.5 space-y-1">
                    <span className="text-[10px] text-slate-400 block font-bold">
                      Quick Discussion Points:
                    </span>
                    <div className="flex items-center gap-1 flex-wrap">
                      {QUICK_CONVERSATION_CHIPS.slice(0, 5).map((chip, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setFollowUpRemark(prev => (prev ? prev + '\n• ' + chip : chip))
                          }}
                          className="text-[10px] bg-slate-950 hover:bg-slate-800 text-slate-300 px-2 py-0.5 rounded-lg border border-slate-800"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Next Action */}
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                    NEXT ACTION AGREED
                  </label>
                  <Input
                    placeholder="e.g. Schedule Site Visit on Saturday, Send Map..."
                    value={followUpNextAction}
                    onChange={(e) => setFollowUpNextAction(e.target.value)}
                    className="bg-slate-950 border-slate-700 text-white text-xs h-9 rounded-xl"
                  />
                  <div className="flex items-center gap-1 flex-wrap mt-1">
                    {NEXT_ACTION_PRESETS.slice(0, 3).map((act, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setFollowUpNextAction(act)}
                        className="text-[10px] bg-slate-950 text-cyan-300 hover:text-white px-2 py-0.5 rounded border border-slate-800"
                      >
                        {act}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Next Follow-Up Date & Time */}
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">
                    NEXT FOLLOW-UP DATE & TIME
                  </label>
                  <Input
                    type="datetime-local"
                    value={followUpNextDate}
                    onChange={(e) => setFollowUpNextDate(e.target.value)}
                    className="bg-slate-950 border-slate-700 text-white text-xs h-9 rounded-xl"
                  />
                  <div className="flex items-center gap-1.5 flex-wrap mt-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        const d = new Date()
                        d.setHours(18, 0, 0, 0)
                        setFollowUpNextDate(d.toISOString().slice(0, 16))
                      }}
                      className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700"
                    >
                      Today 6 PM
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const d = new Date()
                        d.setDate(d.getDate() + 1)
                        d.setHours(11, 0, 0, 0)
                        setFollowUpNextDate(d.toISOString().slice(0, 16))
                      }}
                      className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700"
                    >
                      Tomorrow 11 AM
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const d = new Date()
                        d.setDate(d.getDate() + 3)
                        d.setHours(11, 0, 0, 0)
                        setFollowUpNextDate(d.toISOString().slice(0, 16))
                      }}
                      className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700"
                    >
                      In 3 Days
                    </button>
                  </div>
                </div>

                {/* Submit Remark Button */}
                <Button
                  onClick={handleSaveFollowUpRemark}
                  disabled={isSubmittingRemark}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 rounded-xl shadow-md gap-1.5"
                >
                  <MessageSquareText className="h-4 w-4" />
                  {isSubmittingRemark ? 'Submitting...' : 'Submit Follow-Up Remark'}
                </Button>
              </CardContent>
            </Card>

            {/* ─── CARD 3: Previous Follow-Up History & Remarks Timeline ───────── */}
            <Card className="bg-slate-900 border-slate-800 rounded-2xl shadow-xl overflow-hidden">
              <CardHeader className="p-5 pb-3 border-b border-slate-800/80">
                <CardTitle className="text-sm font-black text-white flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <History className="h-4 w-4 text-cyan-400" />
                    Previous Follow-Up History
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {Array.isArray(lead.call_logs) ? lead.call_logs.length : 0} logs
                  </span>
                </CardTitle>
              </CardHeader>

              <CardContent className="p-5">
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                  {Array.isArray(lead.call_logs) && lead.call_logs.length > 0 ? (
                    lead.call_logs.map((log, idx) => (
                      <div key={idx} className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-bold text-amber-400 uppercase flex items-center gap-1">
                            <MessageSquareText className="h-3 w-3" />
                            {log.call_status ? log.call_status.replace('_', ' ') : 'Follow-up'}
                          </span>
                          <span className="text-slate-400 font-mono">
                            {formatFullDateTime(log.timestamp)}
                          </span>
                        </div>
                        <p className="text-slate-200 text-xs leading-relaxed font-sans">
                          {log.note}
                        </p>
                        {log.next_action && (
                          <p className="text-[10px] text-cyan-300 font-medium">
                            🎯 Next Action: {log.next_action}
                          </p>
                        )}
                        {log.next_follow_up && (
                          <p className="text-[9px] text-slate-500">
                            ⏰ Scheduled Follow-up: {formatFullDateTime(log.next_follow_up)}
                          </p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500 italic py-4 text-center">
                      No previous follow-up records yet. Use the form above to add remark.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  // ═════════════════════════════════════════════════════════════════════════════
  // VIEW 2: ALL BUYER LEADS LIST VIEW (TABLE / CARDS WITH STATS & FILTERS)
  // ═════════════════════════════════════════════════════════════════════════════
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
        </CardContent>
      </Card>

      {/* ─── Table View (Click anywhere on row or 'Follow-up' to open Lead CRM) ─── */}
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
                    💬 पिछली बातचीत (Discussion / Remarks)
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
                      onClick={() => openExecutiveLead(lead)}
                      className="border-slate-800 hover:bg-slate-800/50 cursor-pointer transition-colors group"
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

                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-mono text-slate-300 flex items-center gap-1">
                              +91 {lead.mobile}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                copyPhone(lead.mobile, lead.id)
                              }}
                              className="text-slate-500 hover:text-white"
                              title="Copy phone"
                            >
                              {copiedId === lead.id ? (
                                <Check className="h-3 w-3 text-emerald-400" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                            <Clock className="h-3 w-3 text-slate-500" />
                            <span className={arrivalTime.isFresh ? 'text-emerald-400 font-bold' : ''}>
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
                      <TableCell className="align-top py-3.5" onClick={(e) => e.stopPropagation()}>
                        <Badge className={`text-[11px] font-bold border rounded-lg ${pConfig.colorClass}`}>
                          <PIcon className="h-3.5 w-3.5 mr-1" />
                          {pConfig.shortLabel}
                        </Badge>
                      </TableCell>

                      {/* Stage / Status */}
                      <TableCell className="align-top py-3.5" onClick={(e) => e.stopPropagation()}>
                        <Badge className={`text-[11px] font-bold border rounded-lg ${sConfig.colorClass}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${sConfig.dotClass} mr-1.5`} />
                          {sConfig.label}
                        </Badge>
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
                          {lead.property_title && (
                            <p className="text-[10px] text-amber-300 font-semibold truncate max-w-[175px]" title={lead.property_title}>
                              🏠 {lead.property_title}
                            </p>
                          )}
                          {lead.agent_name && (
                            <p className="text-[10px] text-emerald-300 font-semibold truncate max-w-[175px]">
                              👤 {lead.agent_name} {lead.agent_phone ? `(${lead.agent_phone})` : ''}
                            </p>
                          )}
                        </div>
                      </TableCell>

                      {/* Next Follow-Up */}
                      <TableCell className="align-top py-3.5">
                        {followUp ? (
                          <Badge className={`text-[10px] font-bold border ${followUp.badgeClass}`}>
                            {followUp.label}: {followUp.display}
                          </Badge>
                        ) : (
                          <span className="text-xs text-slate-500 italic">No Follow-up</span>
                        )}
                      </TableCell>

                      {/* Conversation / Discussion (क्या बात हुई?) */}
                      <TableCell className="align-top py-3.5">
                        <div className="space-y-1 max-w-[280px]">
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
                            <span className="text-xs text-slate-500 italic">+ Click to open follow-up</span>
                          )}
                        </div>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="align-top py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Dedicated Open Follow-up Screen Button */}
                          <Button
                            size="sm"
                            className="bg-amber-600 hover:bg-amber-500 text-white h-8 px-3 rounded-lg text-xs font-bold gap-1 shadow-sm"
                            onClick={() => openExecutiveLead(lead)}
                            title="Open Full Follow-Up Dashboard"
                          >
                            <MessageSquareText className="h-3.5 w-3.5" /> Follow-up
                          </Button>

                          <a
                            href={`tel:+91${(lead.mobile || '').replace(/\D/g, '')}`}
                            className="inline-flex items-center justify-center h-8 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold gap-1"
                            title="Direct Call"
                          >
                            <Phone className="h-3.5 w-3.5" />
                          </a>

                          <Button
                            size="sm"
                            className="bg-green-700 hover:bg-green-600 text-white h-8 px-2 rounded-lg text-xs font-bold"
                            onClick={() => setWhatsAppModalLead(lead)}
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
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
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </Card>
      ) : (
        /* ─── Cards View ─── */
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
                onClick={() => openExecutiveLead(lead)}
                className="bg-slate-900 border-slate-800 hover:border-slate-700 cursor-pointer transition-all shadow-lg flex flex-col justify-between"
              >
                <CardHeader className="p-4 pb-2 border-b border-slate-800/80">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-black text-white text-base">{lead.fullName}</span>
                      <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                        <span className="font-mono text-slate-300">+91 {lead.mobile}</span>
                        <span>•</span>
                        <span>{arrivalTime.text}</span>
                      </div>
                    </div>
                    <Badge className={`text-[10px] font-bold border ${pConfig.colorClass}`}>
                      <PIcon className="h-3 w-3 mr-1" />
                      {pConfig.shortLabel}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="p-4 space-y-3 flex-1 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <Badge className={`text-[10px] font-bold border ${sConfig.colorClass}`}>
                      {sConfig.label}
                    </Badge>
                    <span className="text-slate-300 font-bold flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                      {lead.locality || 'Varanasi'}
                    </span>
                  </div>

                  <div className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800/80 space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-wider">
                      Budget & Size
                    </p>
                    <p className="text-cyan-300 font-bold font-mono text-xs">
                      {lead.sizeBudget || 'Not specified'}
                    </p>
                  </div>

                  {latestLog && (
                    <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 space-y-1">
                      <span className="font-bold text-amber-400 text-[10px] block">
                        💬 पिछली बातचीत ({getTimeAgo(latestLog.timestamp).text}):
                      </span>
                      <p className="text-slate-200 line-clamp-2 text-xs font-sans">
                        {latestLog.note}
                      </p>
                    </div>
                  )}
                </CardContent>

                <div className="p-3 bg-slate-950/80 border-t border-slate-800/80 flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
                  <Button
                    size="sm"
                    className="bg-amber-600 hover:bg-amber-500 text-white h-8 px-3 rounded-lg text-xs font-bold gap-1 shadow-sm"
                    onClick={() => openExecutiveLead(lead)}
                  >
                    <MessageSquareText className="h-3.5 w-3.5" /> Follow-up Dashboard
                  </Button>
                  <div className="flex items-center gap-1">
                    <a
                      href={`tel:+91${(lead.mobile || '').replace(/\D/g, '')}`}
                      className="inline-flex items-center justify-center h-8 px-2.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                    >
                      <Phone className="h-3.5 w-3.5" />
                    </a>
                    <Button
                      size="sm"
                      className="bg-green-700 text-white h-8 px-2 rounded-lg text-xs"
                      onClick={() => setWhatsAppModalLead(lead)}
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {/* ─── MODAL: WhatsApp Direct Chat ─── */}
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
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-green-400">
                    Template 1: Follow-up & Verification Details
                  </span>
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-500 text-white h-7 text-xs font-bold"
                    onClick={() => {
                      const msg = `Namaste ${whatsAppModalLead.fullName} ji, PropertyPass se call kiya tha regarding your property enquiry for ${whatsAppModalLead.locality || 'Varanasi'} (${whatsAppModalLead.sizeBudget || 'plots'}). Hamare paas VDA approved and registry-ready verified options available hain. Kya hum abhi baat kar sakte hain?`
                      sendWhatsAppMessage(whatsAppModalLead.whatsapp || whatsAppModalLead.mobile, msg)
                      setWhatsAppModalLead(null)
                    }}
                  >
                    <Send className="h-3 w-3 mr-1" /> Send
                  </Button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-900 p-2 rounded-lg">
                  &quot;Namaste {whatsAppModalLead.fullName} ji, PropertyPass se call kiya tha regarding your property enquiry for {whatsAppModalLead.locality || 'Varanasi'} ({whatsAppModalLead.sizeBudget || 'plots'}). Hamare paas VDA approved and registry-ready options available hain. Kya hum abhi baat kar sakte hain?&quot;
                </p>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-400">
                    Template 2: Free Site Visit Invitation
                  </span>
                  <Button
                    size="sm"
                    className="bg-purple-600 hover:bg-purple-500 text-white h-7 text-xs font-bold"
                    onClick={() => {
                      const msg = `Namaste ${whatsAppModalLead.fullName} ji, ${whatsAppModalLead.locality || 'Varanasi'} me aapke budget (${whatsAppModalLead.sizeBudget || 'plots'}) ke mutabik clear-title plots available hain. Kya hum is Saturday ya Sunday ko site visit schedule karein?`
                      sendWhatsAppMessage(whatsAppModalLead.whatsapp || whatsAppModalLead.mobile, msg)
                      setWhatsAppModalLead(null)
                    }}
                  >
                    <Send className="h-3 w-3 mr-1" /> Send
                  </Button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-900 p-2 rounded-lg">
                  &quot;Namaste {whatsAppModalLead.fullName} ji, ${whatsAppModalLead.locality || 'Varanasi'} me aapke budget ({whatsAppModalLead.sizeBudget || 'plots'}) ke mutabik clear-title plots available hain. Kya hum is Saturday ya Sunday ko site visit schedule karein?&quot;
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ─── MODAL: Add New Buyer Lead ─── */}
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
                <label className="text-xs font-bold text-slate-300">Initial Priority</label>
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
