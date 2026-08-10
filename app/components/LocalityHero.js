'use client'

import { Shield, CheckCircle, Smartphone, CheckCircle2, Sparkles, MessageCircle } from 'lucide-react'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'

export default function LocalityHero({ locality }) {
    return (
        <section className="relative bg-gradient-to-b from-green-50/40 via-white to-gray-50/30 pt-20 pb-12 px-4 sm:px-6 overflow-hidden">
            {/* Abstract background elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-100/50 rounded-full blur-3xl opacity-60 z-0"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-emerald-100/40 rounded-full blur-3xl opacity-60 z-0"></div>

            <div className="container mx-auto max-w-6xl relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

                    {/* Left Column: Headline & Value Proposition */}
                    <div className="lg:col-span-7 space-y-6 text-left">
                        <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-1.5 rounded-full text-xs font-bold border border-green-200">
                            <Shield className="h-4 w-4 text-green-600" /> Government Verified Property Pass Service
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight tracking-tight">
                            Plot Verification & Legal Check in{' '}
                            <span className="text-green-600 underline decoration-green-300 decoration-wavy decoration-2">
                                {locality.displayName || `${locality.name}, Varanasi`}
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-gray-700 font-medium leading-relaxed">
                            Verify Sale Deed, Khatauni, VDA Approval & RERA Status before buying property in {locality.name}. Avoid double-registry, illegal colony scams & demolition risks.
                        </p>

                        {/* Trust Bullet Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                            {[
                                'VDA Master Plan 2031 Scan',
                                '100% Free First Screening',
                                'UP Bhulekh Khatauni Verification',
                                'Direct Builder Contacts (0% Brokerage)',
                                '30-Year Encumbrance Certificate',
                                'Physical Site Inspection Assistance'
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-800">
                                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                                    </div>
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>

                        {/* Quick Action Buttons */}
                        <div className="flex flex-wrap items-center gap-3 pt-4">
                            <a
                                href={`https://wa.me/918400565666?text=Hi%20PropertyPass,%20I%20want%20to%20verify%20a%20property%20in%20${encodeURIComponent(locality.name)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3.5 rounded-2xl text-sm transition-all shadow-lg shadow-green-600/20 flex items-center gap-2 cursor-pointer"
                            >
                                <MessageCircle className="h-4 w-4" /> Quick WhatsApp Verification
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Embedded Above-The-Fold Compact Lead Form */}
                    <div className="lg:col-span-5">
                        <BuyerLeadForm localityName={locality.name} variant="compact" />
                    </div>
                </div>
            </div>
        </section>
    )
}
