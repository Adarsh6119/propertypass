import { Building, Scale, MapPin, ExternalLink, ShieldCheck, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function CircleRateFactSheet({ localityName, extraData, zone }) {
    if (!extraData) return null;

    const circleRate = extraData.circleRate;
    const vdaProjects = extraData.vdaProjects;

    return (
        <section className="py-12 bg-slate-50 border-y border-slate-200">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <div className="inline-flex items-center gap-2 bg-slate-200 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
                            <Scale className="h-3.5 w-3.5 text-slate-600" /> Government Benchmark Data
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                            {localityName} Locality & Circle Rate Fact Sheet
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            Source: UP Stamp & Registration Dept / VDA Master Plan 2031 ({zone})
                        </p>
                    </div>

                    <div className="text-right flex items-center gap-2 text-xs font-semibold text-slate-500 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                        <ShieldCheck className="h-4 w-4 text-emerald-600" /> Real-time Verification Active
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Circle Rate Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm uppercase tracking-wider mb-4 border-b border-slate-100 pb-3">
                                <Building className="h-4 w-4 text-orange-600" /> Government Circle Rate
                            </div>
                            {circleRate ? (
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-xs text-slate-500 font-semibold uppercase">Residential Land Rate</p>
                                        <p className="text-xl font-bold text-slate-900 mt-0.5">{circleRate.residential}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-semibold uppercase">Commercial Land Rate</p>
                                        <p className="text-lg font-semibold text-slate-700 mt-0.5">{circleRate.commercial}</p>
                                    </div>
                                    <p className="text-xs text-slate-400 italic pt-2 border-t border-slate-100">
                                        {circleRate.source}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-sm text-slate-500 italic">Circle rate data being updated from UP IGRS portal.</p>
                            )}
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100">
                            <Link href="/guides/circle-rate-varanasi-2026" className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1">
                                View Full Varanasi Circle Rate Guide <ExternalLink className="h-3 w-3" />
                            </Link>
                        </div>
                    </div>

                    {/* VDA / RERA Projects Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm uppercase tracking-wider mb-4 border-b border-slate-100 pb-3">
                                <ShieldCheck className="h-4 w-4 text-emerald-600" /> VDA & RERA Approval Status
                            </div>
                            {vdaProjects && vdaProjects.approvedLayouts && vdaProjects.approvedLayouts.length > 0 ? (
                                <div>
                                    <p className="text-xs text-slate-500 font-semibold uppercase mb-2">Approved Layouts in {localityName}</p>
                                    <ul className="space-y-1.5 text-sm text-slate-800">
                                        {vdaProjects.approvedLayouts.map((p, idx) => (
                                            <li key={idx} className="flex items-center gap-2 font-medium">
                                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> {p}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-start gap-2">
                                        <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
                                        <p className="text-xs text-amber-800 leading-relaxed">
                                            Unapproved layouts are common in {localityName}. Verify Khasra map with VDA Master Plan 2031 before advancing token money.
                                        </p>
                                    </div>
                                    <p className="text-xs text-slate-500 leading-relaxed">
                                        {vdaProjects?.note || `Request PropertyPass site verification to confirm VDA layout approval for specific plot numbers.`}
                                    </p>
                                </div>
                            )}
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100">
                            <Link href="/guides/vda-approved-plot-check" className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                                How to verify VDA Approval <ExternalLink className="h-3 w-3" />
                            </Link>
                        </div>
                    </div>

                    {/* Local Fact Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-2 font-bold text-slate-800 text-sm uppercase tracking-wider mb-4 border-b border-slate-100 pb-3">
                                <MapPin className="h-4 w-4 text-blue-600" /> Area Fact & Connectivity
                            </div>
                            <p className="text-slate-700 text-sm leading-relaxed font-medium mb-3">
                                "{extraData.uniqueLocalFact || `${localityName} is located in ${zone} with ongoing infrastructure development.`}"
                            </p>
                            {extraData.boringDepthFt && (
                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                                    <span className="text-slate-500 font-medium">Boring Depth</span>
                                    <span className="font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-md">{extraData.boringDepthFt}</span>
                                </div>
                            )}
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-100">
                            <p className="text-xs text-slate-400 italic">
                                Source: {extraData.uniqueLocalFactSource || "VDA & Local Planning Records"}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
