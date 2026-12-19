'use client'

import { useState } from 'react'
import { MessageCircle, Phone, Sparkles, X, ShieldCheck } from 'lucide-react'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'

export default function StickyLeadBar({ localityName = 'Varanasi' }) {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <>
            {/* One sticky call-to-action per page: this bar on phones, the floating
                WhatsApp button (FloatingWhatsAppCTA) on larger screens. */}
            <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 px-4 py-2.5 backdrop-blur md:hidden">
                <div className="flex items-center gap-2.5">
                    <p className="min-w-0 flex-1 truncate text-xs font-medium text-gray-700">
                        Get Verified VDA Plot Deals in <span className="font-semibold text-green-700">{localityName}</span>
                    </p>
                    <a
                        href="tel:+918400565666"
                        aria-label="Call PropertyPass"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-300 text-gray-900"
                    >
                        <Phone className="h-4 w-4" />
                    </a>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-green-600 px-4 text-sm font-semibold text-white"
                    >
                        <MessageCircle className="h-4 w-4" />
                        <span>Get Plot List</span>
                    </button>
                </div>
            </div>

            {/* Modal Overlay */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
                    <div className="w-full max-w-lg relative my-8">
                        <BuyerLeadForm
                            localityName={localityName}
                            variant="modal"
                            onClose={() => setIsModalOpen(false)}
                        />
                    </div>
                </div>
            )}
        </>
    )
}
