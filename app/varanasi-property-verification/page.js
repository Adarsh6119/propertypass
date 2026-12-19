import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { localities } from '@/app/data/localities';
import { groupLocalitiesByZone } from '@/app/utils/zone-mapper';
import { Shield, MapPin, Building2, ChevronRight, CheckCircle2 } from 'lucide-react';

export const metadata = {
    title: 'Varanasi Property Verification Hub | All Localities',
    description: 'Explore 100% verified properties across 240+ localities in Varanasi. Find secure plots and check legal documents by area.',
    alternates: { canonical: 'https://propertypass.in/varanasi-property-verification' },
};

export default function VerificationHubPage() {
    const sortedLocalities = [...localities].sort((a, b) => (b.verifiedPlots || 0) - (a.verifiedPlots || 0));
    const top20Localities = sortedLocalities.slice(0, 20);
    const zones = groupLocalitiesByZone(localities);

    return (
        <main className="bg-gray-50 min-h-screen font-sans selection:bg-green-100 selection:text-green-900">
            <Header />

            {/* Hero Section */}
            <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-green-900 text-white">
                <div className="container mx-auto px-6 max-w-5xl text-center">
                    <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-300 px-4 py-2 rounded-full mb-6 border border-green-500/30">
                        <Shield className="h-4 w-4" />
                        <span className="font-semibold text-sm tracking-wide uppercase">Varanasi's Largest Verified Hub</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
                        Explore Verified Properties by <span className="text-green-400">Zone</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                        We've mapped and verified real estate across {localities.length} localities in Varanasi. Select your target area to access deep legal insights and fraud risks.
                    </p>

                    {/* Zone Jump Links */}
                    <div className="flex flex-wrap justify-center gap-4">
                        {Object.keys(zones).map(zone => (
                            <a
                                key={zone}
                                href={`#${zone.toLowerCase().replace(/\s+/g, '-')}`}
                                className="bg-white/10 hover:bg-green-600 transition-colors px-6 py-3 rounded-xl font-semibold flex items-center gap-2 backdrop-blur-sm"
                            >
                                <MapPin className="h-4 w-4" /> {zone}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top 20 Localities */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6 max-w-6xl">
                    <div className="flex items-center justify-between mb-12 border-b pb-4">
                        <h2 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                            <Building2 className="h-8 w-8 text-green-600" />
                            Top 20 Verified Localities
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {top20Localities.map(loc => (
                            <Link
                                key={loc.slug}
                                href={`/plot-verification/${loc.slug}`}
                                className="group block bg-gray-50 p-5 rounded-2xl border border-gray-100 hover:border-green-500 hover:shadow-xl transition-all hover:-translate-y-1"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                                        {loc.name}
                                    </h3>
                                    <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-green-500" />
                                </div>
                                <div className="flex items-center gap-2 text-sm text-green-700 font-medium bg-green-100/50 px-3 py-1.5 rounded-lg inline-flex">
                                    <CheckCircle2 className="h-4 w-4" />
                                    {loc.verifiedPlots} Verified Plots
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Zone Clusters */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6 max-w-6xl space-y-24">
                    {Object.entries(zones).map(([zoneName, zoneLocalities]) => {
                        const zoneId = zoneName.toLowerCase().replace(/\s+/g, '-');
                        return (
                            <div key={zoneName} id={zoneId} className="scroll-mt-32">
                                <h2 className="text-3xl font-bold text-gray-900 mb-8 border-l-4 border-green-600 pl-4 flex items-center gap-3">
                                    {zoneName}
                                    <span className="text-sm font-medium bg-gray-200 text-gray-600 px-3 py-1 rounded-full">
                                        {zoneLocalities.length} Areas
                                    </span>
                                </h2>

                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                    {zoneLocalities.sort((a, b) => a.name.localeCompare(b.name)).map(loc => (
                                        <Link
                                            key={loc.slug}
                                            href={`/plot-verification/${loc.slug}`}
                                            className="text-gray-600 hover:text-green-600 hover:bg-green-50 bg-white border border-gray-200 px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center justify-between group"
                                        >
                                            <span className="truncate">{loc.name}</span>
                                            <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            <Footer />
        </main>
    );
}
