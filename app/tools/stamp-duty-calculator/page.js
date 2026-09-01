import React from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import StampDutyCalculatorClient from './StampDutyCalculatorClient';
import { Badge } from '@/components/ui/badge';

export const revalidate = 86400; // ISR 24 hours

export async function generateMetadata() {
    const title = "Stamp Duty Calculator Varanasi 2026 – UP Registration Charges (Free) | PropertyPass";
    const description = "Calculate exact UP stamp duty & registration charges for Varanasi property in 2026. Male 7%, Female 6%, Joint 6.5% — with circle rate rules, examples & free plot verification.";
    const pageUrl = "https://propertypass.in/tools/stamp-duty-calculator";

    return {
        title,
        description,
        keywords: [
            "stamp duty calculator varanasi",
            "up stamp duty rate 2026",
            "registration charges varanasi",
            "plot registry cost varanasi",
            "up registration fee calculator",
            "50 lakh property stamp duty varanasi",
            "female stamp duty concession up",
            "blood relative gift deed stamp duty up",
            "varanasi sub registrar office documents required"
        ],
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            title: "Free Stamp Duty & Registration Calculator – Varanasi 2026",
            description,
            url: pageUrl,
            siteName: "PropertyPass",
            locale: "en_IN",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Free Stamp Duty & Registration Calculator – Varanasi 2026",
            description,
        },
    };
}

export default function StampDutyCalculatorPage() {
    const pageUrl = "https://propertypass.in/tools/stamp-duty-calculator";

    // JSON-LD FAQ Schema as requested by user prompt
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Varanasi mein stamp duty kitni lagti hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Uttar Pradesh (Varanasi) mein male buyers ke liye stamp duty 7% hai, female buyers ke liye 6%, aur joint (male+female) buyers ke liye 6.5% hai."
                }
            },
            {
                "@type": "Question",
                "name": "Varanasi mein registration fee kitni hoti hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "UP registration rules ke mutabiq registration fee property value ka 1% hoti hai, jiski maximum cap ₹20,000 hai."
                }
            },
            {
                "@type": "Question",
                "name": "Blood relatives ke beech property transfer par stamp duty kitni hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Parents, spouse, children, siblings ya grandparents ke beech gift deed transfer par flat ₹5,000 stamp duty plus ₹1,000 processing fee lagta hai, aur registration fee ₹20,000 tak cap rehti hai."
                }
            },
            {
                "@type": "Question",
                "name": "Varanasi mein stamp duty online kaise pay kar sakte hain?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Stamp duty igrsup.gov.in (official UP Stamps & Registration Department portal) ke through online e-stamp generate karke pay ki ja sakti hai. Payment ke baad e-stamp certificate ko IGRS portal ke Verify E-stamp module se genuine confirm bhi kiya ja sakta hai."
                }
            },
            {
                "@type": "Question",
                "name": "Kya agricultural land par bhi same stamp duty lagti hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Haan, stamp duty ka rate (7%/6%/6.5%) property type — residential, commercial ya agricultural — sabme same rehta hai. Sirf circle rate land-use category ke hisaab se alag hoti hai. Agar agricultural plot par ghar banana hai, to Section 143/80 ke tehat land-use conversion alag se zaroori hai."
                }
            },
            {
                "@type": "Question",
                "name": "Circle rate se kam par registry ho sakti hai kya?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nahi. Registry hamesha circle rate ya actual deal value, jo bhi zyada ho, uspar hoti hai. Kam price declare karne se stamp duty kam nahi hoti — Sub-Registrar Office circle rate ke hisaab se hi minimum valuation apply karta hai."
                }
            }
        ]
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://propertypass.in"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Tools",
                "item": "https://propertypass.in/tools"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": "Stamp Duty Calculator Varanasi 2026",
                "item": pageUrl
            }
        ]
    };

    return (
        <main className="min-h-screen bg-slate-50 selection:bg-green-100 selection:text-green-900 font-sans">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <Header />

            {/* Hero Header */}
            <section className="pt-28 pb-12 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 text-white">
                <div className="container mx-auto px-4 max-w-5xl text-center">
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-4 px-4 py-1 text-sm">
                        🧮 UP Real Estate Legal Calculator
                    </Badge>
                    <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
                        Stamp Duty & Registration Charges Calculator Varanasi (2026)
                    </h1>
                    <p className="text-lg text-green-100/90 max-w-2xl mx-auto leading-relaxed">
                        Calculate exact UP Government Stamp Duty, Registration Fee & Sub-Registrar charges for buying plot/property in Varanasi.
                    </p>
                </div>
            </section>

            {/* Main Calculator Body */}
            <section className="py-12 container mx-auto px-4 max-w-5xl">
                <StampDutyCalculatorClient />
            </section>

            <Footer />
        </main>
    );
}
