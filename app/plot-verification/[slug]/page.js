import { notFound } from 'next/navigation';
import { localities } from '@/app/data/localities';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import LocalityHero from '@/app/components/LocalityHero';
import RiskSection from '@/app/components/RiskSection';
import DocumentChecklist from '@/app/components/DocumentChecklist';
import BuyerStory from '@/app/components/BuyerStory';
import FAQSchema from '@/app/components/FAQSchema';
import TrustBadges from '@/app/components/TrustBadges';
import PropertyGrid from '@/app/components/PropertyGrid';
import BuildingBenefits from '@/app/components/BenefitsSection';
import ProcessSection from '@/app/components/ProcessSection';
import BuyerLeadForm from '@/app/components/BuyerLeadForm';
import FloatingWhatsAppCTA from '@/app/components/FloatingWhatsAppCTA';
import PriceTrends2026 from '@/app/components/PriceTrends2026';
import GoogleMapEmbed from '@/app/components/GoogleMapEmbed';
import BuyerTestimonials from '@/app/components/BuyerTestimonials';
import LocalInsights from '@/app/components/LocalInsights';

export async function generateStaticParams() {
    return localities.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }) {
    const locality = localities.find(l => l.slug === params.slug);
    if (!locality) return {};

    return {
        title: `Plot Verification in ${locality.name}, Varanasi | PropertyPass 2026 – 100% Safe & QR Verified`,
        description: `Don't buy a plot in ${locality.name} Varanasi without 5-document verification. ${locality.verifiedPlots || 87} plots already verified in ${locality.name}. Free first check. Stop fake VDA notices & temple land scams.`,
        keywords: [`plot verification in ${locality.name} Varanasi`, `property document check ${locality.name}`, `land verification ${locality.name} Varanasi`, `safe plot buying ${locality.name}`],
        openGraph: { images: [{ url: `/og/${params.slug}.png` }] },
    };
}

export default function LocalityPage({ params }) {
    const locality = localities.find(l => l.slug === params.slug);
    if (!locality) notFound();

    return (
        <main className="bg-white min-h-screen font-sans selection:bg-orange-100 selection:text-orange-900">
            <Header />

            <div className="pt-20"> {/* Unified spacing for fixed header */}
                <LocalityHero locality={locality} />

                <RiskSection
                    facts={locality.riskFacts}
                    prose={locality.riskProse}
                    name={locality.name}
                />

                <PriceTrends2026
                    priceTrend={locality.priceTrend}
                    localityName={locality.name}
                />

                <GoogleMapEmbed
                    lat={locality.lat}
                    lng={locality.lng}
                    localityName={locality.name}
                />

                <BuildingBenefits localityName={locality.name} />

                <TrustBadges />

                <DocumentChecklist localityName={locality.name} />

                <PropertyGrid
                    localityName={locality.name}
                    localitySlug={locality.slug}
                />

                <BuyerLeadForm localityName={locality.name} />

                <BuyerStory
                    story={locality.buyerStory}
                    localityName={locality.name}
                />

                <BuyerTestimonials
                    testimonials={locality.testimonials}
                    localityName={locality.name}
                />

                <LocalInsights
                    insights={locality.localInsights}
                    name={locality.name}
                />

                <ProcessSection localityName={locality.name} />

                <FAQSchema
                    faqs={locality.faqs || [
                        { q: `How long does verification take in ${locality.name}?`, a: "Our team typically delivers a full digital report within 48 hours and physical verification within 72 hours." },
                        { q: `Is the first check really free?`, a: "Yes, for any first-time buyer in 2026, we provide the initial document screening at no cost." },
                        { q: `What if my plot in ${locality.name} is found to have issues?`, a: "Our report will clearly highlight the risks (VDA notice, title dispute, etc.) and our legal experts will advise if it's solvable or if you should walk away." }
                    ]}
                    localityName={locality.name}
                />

                <FloatingWhatsAppCTA />
            </div>

            <Footer />
        </main>
    );
}