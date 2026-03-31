import { ShieldCheck, MapPin, AlertCircle, TrendingUp, HelpCircle, CheckCircle } from 'lucide-react';

export default function DeepSEOContent({ premiumSEO, localityName }) {
    if (!premiumSEO) return null;

    const { intro, hyperlocal, scams2026 } = premiumSEO;

    return (
        <section className="py-20 bg-white border-t border-gray-100">
            <div className="container mx-auto px-6 max-w-5xl">
                {/* 1. Deep Intro Section */}
                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-8 leading-tight">
                        Why People are Buying Plots in <span className="text-orange-600">{localityName} in 2026</span>
                    </h2>
                    <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-6">
                        {intro.split('\n\n').map((para, i) => (
                            <p key={i} className="first-letter:text-5xl first-letter:font-bold first-letter:text-orange-600 first-letter:mr-3 first-letter:float-left">
                                {para}
                            </p>
                        ))}
                    </div>
                </div>

                {/* 2. Hyperlocal Depth Section */}
                <div className="grid lg:grid-cols-2 gap-12 mb-20">
                    <div className="bg-orange-50/50 p-10 rounded-[3rem] border border-orange-100 relative overflow-hidden">
                        <MapPin className="absolute -top-6 -right-6 h-32 w-32 text-orange-200/30 -rotate-12" />
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <MapPin className="h-6 w-6 text-orange-600" /> Hyperlocal Landmarks
                        </h3>
                        <ul className="grid grid-cols-1 gap-4 relative z-10">
                            {hyperlocal.landmarks.map((mark, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-800 font-medium">
                                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" /> {mark}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-10 pt-8 border-t border-orange-100/50">
                            <p className="text-sm font-bold uppercase tracking-widest text-orange-800 mb-4 opacity-70">Groundwater & Civic Insights</p>
                            <p className="text-gray-700 leading-relaxed italic">
                                {hyperlocal.insights}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <TrendingUp className="h-6 w-6 text-blue-600" /> 2026 Price Comparison
                        </h3>
                        <div className="bg-white border-2 border-gray-100 rounded-[2rem] overflow-hidden shadow-xl shadow-gray-200/50">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-900 text-white">
                                        <th className="p-5 font-bold">Area</th>
                                        <th className="p-5 font-bold">Avg. Price / sq.ft</th>
                                        <th className="p-5 font-bold">Fraud Risk</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {hyperlocal.comparison.map((row, i) => (
                                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                            <td className="p-5 font-bold text-gray-900">{row.area}</td>
                                            <td className="p-5 font-medium text-blue-600">₹{row.price}</td>
                                            <td className={`p-5 font-bold ${row.risk.includes('High') ? 'text-red-500' : 'text-orange-500'}`}>
                                                {row.risk}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-4 text-sm text-gray-400 italic font-medium px-4">
                            *Actual transaction data from IGRS UP (Varanasi Registry Office) - March 2026 update.
                        </p>
                    </div>
                </div>

                {/* 3. Fresh 2026 Scams Section */}
                <div className="bg-red-50 border-2 border-red-100 rounded-[3.5rem] p-12 mb-20 relative overflow-hidden">
                    <AlertCircle className="absolute -bottom-10 -right-10 h-64 w-64 text-red-200/40 rotate-12" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="bg-red-600 p-4 rounded-3xl shadow-xl shadow-red-600/30">
                                <AlertCircle className="h-8 w-8 text-white" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
                                Fresh 2026 Scams Spreading in <span className="text-red-600">{localityName}</span>
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {scams2026.map((scam, i) => (
                                <div key={i} className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl border border-red-100 shadow-sm hover:shadow-lg transition-all group">
                                    <div className="bg-red-50 text-red-600 h-12 w-12 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                                        <span className="text-xl font-black">{i + 1}</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-900 mb-3">{scam.title}</h4>
                                    <p className="text-gray-600 leading-relaxed text-sm">
                                        {scam.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 4. CTA and Trust Signal */}
                <div className="bg-gradient-to-br from-gray-900 to-blue-900 text-white p-12 md:p-16 rounded-[4rem] text-center shadow-2xl relative overflow-hidden">
                    <ShieldCheck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[120%] w-[120%] text-white/5 opacity-10" />
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-300 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest mb-8 border border-blue-500/30">
                            <ShieldCheck className="h-4 w-4" /> 100% Secure Transaction Guide
                        </div>
                        <h3 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
                            Make your {localityName} investment <span className="text-orange-400 font-serif italic text-4xl md:text-6xl">bulletproof.</span>
                        </h3>
                        <p className="text-xl text-blue-100 mb-12 font-medium opacity-90 leading-relaxed">
                            Stop relying on raw verbal promises. Get our 5-layer legal scan for {localityName} plots today. The first check is completely FREE for first-time buyers in 2026.
                        </p>
                        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                            <a 
                                href="https://wa.me/918400565666" 
                                className="w-full md:w-auto bg-green-500 hover:bg-green-600 text-white font-black py-6 px-12 rounded-3xl text-xl transition-all shadow-xl shadow-green-500/30 active:scale-95 flex items-center justify-center gap-3"
                            >
                                Get Verification on WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
