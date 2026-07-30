import { AlertTriangle, Info, PhoneCall, ShieldCheck } from 'lucide-react';
import { injectContextualLinks } from '@/utils/seo/contextualInjector';

export default function RiskSection({ facts, prose, name, currentUrl = "" }) {
    const waText = encodeURIComponent(`Hi PropertyPass, mujhe ${name} mein property legal title aur risk verification karwani hai.`);

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="flex items-center gap-4 mb-10">
                    <div className="bg-red-600 p-3 rounded-2xl shadow-lg shadow-red-600/20">
                        <AlertTriangle className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                        Why Buying a Plot in {name} is <span className="text-red-600">Risky in 2025-2026</span>
                    </h2>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-8">
                        {prose ? (
                            <div className="text-lg text-gray-700 leading-relaxed space-y-6">
                                {prose.split('\n\n').map((para, i) => (
                                    <p key={i} dangerouslySetInnerHTML={{ __html: injectContextualLinks(para, 5, currentUrl) }} />
                                ))}
                            </div>
                        ) : (
                            <p className="text-lg text-gray-700 leading-relaxed italic">
                                {name} is experiencing a surge in real estate development, but this hasn't come without its fair share of legal complications and land title disputes.
                            </p>
                        )}

                        <div className="bg-orange-50 border-l-8 border-orange-500 p-8 rounded-3xl relative overflow-hidden">
                            <p className="text-xl font-bold text-orange-900 mb-2 relative z-10">Professional Advice</p>
                            <p className="text-orange-800 text-lg relative z-10 mb-6">
                                This is exactly why smart buyers in {name} now demand <span className="font-bold">“PropertyPass Verified”</span> before signing anything.
                            </p>
                            <a
                                href={`https://wa.me/918400565666?text=${waText}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-md hover:scale-[1.02] text-sm relative z-10"
                            >
                                <ShieldCheck className="h-4 w-4" /> Verify {name} Plot Title on WhatsApp →
                            </a>
                            <AlertTriangle className="absolute -right-6 -bottom-6 h-32 w-32 text-orange-200/50 rotate-12 pointer-events-none" />
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-gray-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <Info className="h-5 w-5 text-blue-400" /> Recent Case Data
                            </h3>
                            <div className="space-y-6">
                                {facts && facts.map((fact, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="h-2 w-2 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                                        <p className="text-gray-300 text-sm leading-relaxed"><span className="text-white font-semibold italic">Alert:</span> {fact}</p>
                                    </div>
                                ))}
                                <div className="pt-6 border-t border-gray-800">
                                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-2 font-bold font-mono">Legal Safeguard</p>
                                    <p className="text-gray-300 text-sm italic">"Always verify original khatauni, VDA master plan alignment, and clearance certificates directly before advancing token money."</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-3xl text-center shadow-sm">
                            <p className="text-blue-900 font-bold text-xs mb-1 uppercase tracking-wider">24/7 Legal Hotline</p>
                            <a href="tel:+918400565666" className="text-2xl font-black text-blue-600 hover:text-blue-700 block mb-2 transition-colors">
                                +91 8400565666
                            </a>
                            <p className="text-blue-700 text-xs mb-4">Direct legal team support for {name}</p>
                            <a
                                href={`https://wa.me/918400565666?text=${waText}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl transition-all text-xs w-full shadow-sm"
                            >
                                <PhoneCall className="h-3.5 w-3.5" /> Instant WhatsApp Consultation
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
