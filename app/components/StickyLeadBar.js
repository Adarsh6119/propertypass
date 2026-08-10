'use client'

import { useState } from 'react'
import { MessageCircle, Phone, Sparkles, X, ShieldCheck } from 'lucide-react'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'

export default function StickyLeadBar({ localityName = 'Varanasi' }) {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <>
            {/* Sticky Floating Lead Trigger Bar */}
            <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md text-white border-t border-slate-800 shadow-2xl py-3 px-4 transition-all">
                <div className="container mx-auto max-w-5xl flex items-center justify-between gap-4">
                    {/* Left Info */}
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center flex-shrink-0 border border-green-500/30">
                            <Sparkles className="h-5 w-5 animate-pulse" />
                        </div>
                        <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-white truncate">
                                Get Verified VDA Plot Deals in <span className="text-green-400">{localityName}</span>
                            </p>
                            <p className="text-[10px] sm:text-xs text-slate-400 hidden sm:block">
                                Free 5-Step Legal Verification & Direct Builder Contact • 0% Brokerage
                            </p>
                        </div>
                    </div>

                    {/* Right CTA Button */}
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-green-500 hover:bg-green-600 active:scale-95 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs sm:text-sm transition-all shadow-lg shadow-green-500/20 flex items-center gap-2 flex-shrink-0 cursor-pointer"
                    >
                        <MessageCircle className="h-4 w-4 fill-slate-950" />
                        <span>Get Plot List →</span>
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
