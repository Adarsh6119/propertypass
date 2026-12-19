'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, ChevronLeft, ChevronRight, Share2, Building2, Home } from 'lucide-react'

export default function PropertyGallery({ photos = [], title = '', verificationStatus = '', propertyType = 'plot' }) {
    const [activePhoto, setActivePhoto] = useState(0)
    const [copied, setCopied] = useState(false)

    const hasPhotos = photos && photos.length > 0

    const handleShare = async () => {
        if (typeof window === 'undefined') return
        const url = window.location.href
        if (navigator.share) {
            try {
                await navigator.share({ title, url })
            } catch {}
        } else {
            navigator.clipboard.writeText(url)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }

    return (
        <div className="space-y-4">
            {/* Photo Gallery Box */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                {hasPhotos ? (
                    <div className="relative">
                        <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                            <img
                                src={photos[activePhoto]}
                                alt={`${title} — Photo ${activePhoto + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Navigation Arrows */}
                        {photos.length > 1 && (
                            <>
                                <button
                                    onClick={() => setActivePhoto(prev => prev === 0 ? photos.length - 1 : prev - 1)}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
                                >
                                    <ChevronLeft className="h-5 w-5 text-gray-700" />
                                </button>
                                <button
                                    onClick={() => setActivePhoto(prev => prev === photos.length - 1 ? 0 : prev + 1)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all"
                                >
                                    <ChevronRight className="h-5 w-5 text-gray-700" />
                                </button>
                            </>
                        )}
                        {/* Photo Counter */}
                        <div className="absolute bottom-4 right-4 rounded-full bg-gray-900/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                            {activePhoto + 1} / {photos.length}
                        </div>
                        {/* Status Badges */}
                        <div className="absolute top-4 left-4 flex gap-2">
                            {verificationStatus === 'verified' && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-green-800 shadow-sm">
                                    <CheckCircle2 className="h-3.5 w-3.5 text-green-600" /> Verified
                                </span>
                            )}
                            <span className="rounded-full bg-gray-900/70 px-2.5 py-1 text-[11px] font-medium capitalize text-white backdrop-blur-sm">
                                {propertyType}
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className="aspect-[16/10] bg-gray-100 flex items-center justify-center">
                        {propertyType === 'flat' || propertyType === 'house' ? (
                            <Building2 className="h-24 w-24 text-green-300" />
                        ) : (
                            <Home className="h-24 w-24 text-green-300" />
                        )}
                    </div>
                )}

                {/* Thumbnail Strip */}
                {photos.length > 1 && (
                    <div className="flex gap-2 p-4 overflow-x-auto">
                        {photos.map((photo, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActivePhoto(idx)}
                                className={`h-16 w-20 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-opacity ${
                                    activePhoto === idx
                                        ? 'border-green-600'
                                        : 'border-transparent opacity-60 hover:opacity-100'
                                }`}
                            >
                                <img src={photo} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Share Trigger Bar */}
            <div className="flex justify-end">
                <button
                    onClick={handleShare}
                    className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-semibold text-gray-700 transition-colors hover:border-gray-900"
                >
                    <Share2 className="h-4 w-4 text-gray-500" />
                    {copied ? <span className="text-green-700">Link Copied</span> : <span>Share Property</span>}
                </button>
            </div>
        </div>
    )
}
