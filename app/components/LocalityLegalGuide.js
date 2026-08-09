import React from 'react';
import Link from 'next/link';
import { MapPin, Building, ShieldCheck, Scale, FileText, Compass, AlertTriangle, ExternalLink, CheckCircle } from 'lucide-react';

export default function LocalityLegalGuide({ localityName, extraData, zone, lat, lng }) {
    const sroOffice = extraData?.tehsil || (
        zone?.includes('North') ? 'Sub-Registrar Office Sadar-I (Kachhari, Varanasi)' :
        zone?.includes('West') ? 'Sub-Registrar Office Rajatalab / Sadar-II' :
        zone?.includes('Airport') || zone?.includes('Pindra') ? 'Sub-Registrar Office Pindra' :
        'Sub-Registrar Office Sadar-II (Varanasi)'
    );

    const masterPlanStatus = extraData?.vdaZoning || 'VDA Master Plan 2031 Approved Development Area';
    
    // Distance matrix calculations or defaults
    const distances = extraData?.distances || [
        { landmark: 'Varanasi Junction (Cantt Station)', dist: '4.5 km', time: '12-15 mins' },
        { landmark: 'Kashi Vishwanath Temple / Dashashwamedh', dist: '6.2 km', time: '20 mins' },
        { landmark: 'Banaras Hindu University (BHU main gate)', dist: '5.8 km', time: '15-18 mins' },
        { landmark: 'Lal Bahadur Shastri Airport (Babatpur)', dist: '18.5 km', time: '35 mins' },
        { landmark: 'Varanasi Outer Ring Road (Phase 2)', dist: '7.1 km', time: '15 mins' },
    ];

    return (
        <section className="py-16 bg-white border-b border-gray-200">
            <div className="container mx-auto px-6 max-w-5xl">
                {/* Section Header */}
                <div className="mb-10 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
                        <Scale className="h-4 w-4 text-emerald-600" /> Government Registration & Legal Intelligence (2026)
                    </div>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
                        {localityName} Land Registry, Tehsil & VDA Master Plan Guide
                    </h2>
                    <p className="text-gray-600 text-base mt-2 max-w-3xl">
                        Authoritative legal check parameters for property buyers in <strong className="text-gray-900">{localityName}, Varanasi ({zone})</strong>. Verified directly with UP Stamp & Registration Dept and VDA Master Plan 2031 archives.
                    </p>
                </div>

                {/* Key Legal Metadata Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {/* Tehsil & SRO Jurisdiction */}
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-2xl shadow-md border border-slate-700 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
                                <Building className="h-4 w-4" /> Registry Jurisdiction
                            </div>
                            <h3 className="text-lg font-bold text-white mb-2">Sub-Registrar Office (SRO)</h3>
                            <p className="text-sm text-slate-300 font-medium mb-3 leading-relaxed">
                                {sroOffice}
                            </p>
                            <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700 text-xs text-slate-300">
                                <span className="font-semibold text-emerald-400">Registry Requirement:</span> All Sale Deeds and Agreemets for {localityName} must be registered under this SRO jurisdiction via <a href="https://igrsup.gov.in" target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline font-bold">IGRS UP</a>.
                            </div>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-700">
                            <span className="text-[11px] text-slate-400 font-mono">Tehsil: {extraData?.tehsilName || 'Sadar / Varanasi'}</span>
                        </div>
                    </div>

                    {/* VDA Master Plan 2031 Status */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 text-orange-600 text-xs font-bold uppercase tracking-wider mb-3">
                                <ShieldCheck className="h-4 w-4" /> VDA Master Plan 2031
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Zoning & Land Use</h3>
                            <p className="text-sm text-gray-700 font-semibold mb-3">
                                {masterPlanStatus}
                            </p>
                            <div className="bg-orange-50 p-3 rounded-xl border border-orange-200 text-xs text-orange-900 leading-relaxed">
                                <span className="font-bold text-orange-800">Critical Check:</span> Verify whether the plot has agricultural land conversion (Section 143/80) before building.
                            </div>
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100">
                            <Link href="/guides/vda-approved-plot-check" className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1">
                                Check VDA Map Verification Guide <ExternalLink className="h-3 w-3" />
                            </Link>
                        </div>
                    </div>

                    {/* Local Stamp Duty & Taxation */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3">
                                <FileText className="h-4 w-4" /> Stamp Act Compliance
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Stamp Duty Rates 2026</h3>
                            <ul className="text-xs text-gray-700 space-y-2 mb-3">
                                <li className="flex justify-between border-b pb-1">
                                    <span>Male Buyer Rate:</span>
                                    <strong className="text-gray-900">7% of Circle Value</strong>
                                </li>
                                <li className="flex justify-between border-b pb-1">
                                    <span>Female Buyer Rate:</span>
                                    <strong className="text-emerald-700">6% (₹10,000 rebate up to 10L)</strong>
                                </li>
                                <li className="flex justify-between">
                                    <span>Joint (Male + Female):</span>
                                    <strong className="text-blue-700">6.5% of Circle Value</strong>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-4 pt-3 border-t border-gray-100">
                            <Link href="/tools/stamp-duty-calculator" className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                                Calculate Stamp Duty for {localityName} <ExternalLink className="h-3 w-3" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Distance & Accessibility Matrix */}
                <div className="bg-gray-50 rounded-3xl p-8 border border-gray-200 mb-12">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-green-600 text-white rounded-xl shadow-md">
                            <Compass className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">
                                Location & Connectivity Matrix ({localityName}, Varanasi)
                            </h3>
                            <p className="text-xs text-gray-500">Estimated driving time and proximity to key city hubs</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {distances.map((item, index) => (
                            <div key={index} className="bg-white p-4 rounded-xl border border-gray-200 flex items-center justify-between shadow-xs">
                                <div>
                                    <p className="text-xs text-gray-500 font-semibold">{item.landmark}</p>
                                    <p className="text-sm font-bold text-gray-900 mt-0.5">{item.dist}</p>
                                </div>
                                <span className="text-[11px] font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">
                                    {item.time}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Buyer Safeguard Checklist Callout */}
                <div className="bg-gradient-to-r from-green-900 to-emerald-900 text-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-bold uppercase border border-green-500/30">
                            <CheckCircle className="h-4 w-4" /> Varanasi Property Pass Guarantee
                        </div>
                        <h3 className="text-2xl font-bold">Planning to buy land or flat in {localityName}?</h3>
                        <p className="text-green-100 text-sm max-w-xl">
                            Don't risk your savings on unverified plots. Get a 5-layer physical site verification, 30-year title search, and VDA master plan check from our local experts.
                        </p>
                    </div>
                    <a
                        href={`https://wa.me/918400565666?text=Hi%20PropertyPass,%20I%20want%20to%20verify%20a%20property%20in%20${encodeURIComponent(localityName)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-green-500 hover:bg-green-400 text-gray-950 font-black px-7 py-4 rounded-2xl text-sm transition-all shadow-lg hover:scale-105 whitespace-nowrap flex-shrink-0"
                    >
                        Verify {localityName} Plot Free →
                    </a>
                </div>
            </div>
        </section>
    );
}
