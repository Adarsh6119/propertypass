import React from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import RegistryProcessClient from './RegistryProcessClient';

export const revalidate = 86400; // ISR 24 hours

export async function generateMetadata() {
    const title = "Property Registry Process in Varanasi 2026: Step-by-Step Guide, Stamp Duty, Fees & SRO Office List";
    const description = "Complete 2026 guide on property registration in Varanasi: IGRSUP online application, latest 7%/6% stamp duty & ₹1 Lakh women rebate, circle rates across 3 tehsils, required document checklist, SRO locations & Dakhil Kharij process.";
    const pageUrl = "https://propertypass.in/registry-process-in-varanasi";

    return {
        title,
        description,
        keywords: [
            "registry process in Varanasi",
            "वाराणसी रजिस्ट्री प्रोसेस 2026",
            "Varanasi property registration",
            "IGRSUP Varanasi",
            "वाराणसी सर्किल रेट 2026",
            "वाराणसी स्टाम्प ड्यूटी",
            "Sub Registrar Office Varanasi",
            "दाखिल खारिज वाराणसी",
            "Varanasi stamp duty rate 2026",
            "stamp duty calculator Varanasi",
            "property mutation Varanasi",
            "SRO Sadar Varanasi address",
            "SRO Pindra Varanasi",
            "SRO Rajatalab Varanasi"
        ],
        alternates: {
            canonical: pageUrl,
        },
        openGraph: {
            title,
            description,
            url: pageUrl,
            siteName: "PropertyPass",
            locale: "en_IN",
            type: "article",
            publishedTime: "2026-09-01T00:00:00.000Z",
            authors: ["PropertyPass Legal & Research Team"],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
        },
    };
}

export default function RegistryProcessPage() {
    const pageUrl = "https://propertypass.in/registry-process-in-varanasi";

    // JSON-LD Schemas for Top 3 Google Search Ranking
    const articleSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "Property Registry Process in Varanasi 2026: Step-by-Step Guide, Stamp Duty, Fees & SRO Office List",
        "description": "Complete guide on property registration in Varanasi: IGRSUP online portal, latest 2026 stamp duty (7%/6%), circle rates, required documents, Sub-Registrar office locations, and post-registry Dakhil Kharij process.",
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": pageUrl
        },
        "author": {
            "@type": "Organization",
            "name": "PropertyPass Legal & Research Team",
            "url": "https://propertypass.in"
        },
        "publisher": {
            "@type": "Organization",
            "name": "PropertyPass",
            "logo": {
                "@type": "ImageObject",
                "url": "https://propertypass.in/icon.png"
            }
        },
        "datePublished": "2026-09-01T00:00:00+05:30",
        "dateModified": "2026-09-01T00:00:00+05:30"
    };

    const howToSchema = {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": "How to Register Property in Varanasi (IGRSUP Step-by-Step)",
        "description": "7 step procedure to complete property registry in Varanasi including IGRSUP online application, e-stamp payment, SRO appointment, and Dakhil Kharij mutation.",
        "step": [
            {
                "@type": "HowToStep",
                "name": "Circle Rate Check & Property Valuation",
                "text": "Check the official Circle Rate of your property on igrsup.gov.in by entering District (Varanasi), Tehsil, and Khasra/Mohalla. Evaluate whether actual agreement price or circle rate is higher."
            },
            {
                "@type": "HowToStep",
                "name": "Sale Deed Drafting",
                "text": "Draft your Sale Deed with a certified property advocate, specifying exact boundary coordinates (Chauhaddi), Khasra number, area, and clear title warranties."
            },
            {
                "@type": "HowToStep",
                "name": "IGRSUP Online Application",
                "text": "Create an applicant account on igrsup.gov.in, fill in property details, buyer, seller, and witness Aadhaar details."
            },
            {
                "@type": "HowToStep",
                "name": "Online Stamp Duty Payment",
                "text": "Pay required Stamp Duty (7% Male / 6% Female) and Registration Fee (1%) online via IGRSUP Net Banking/UPI portal to receive an e-Stamp voucher."
            },
            {
                "@type": "HowToStep",
                "name": "Sub-Registrar Slot Booking",
                "text": "Book a 1-hour appointment slot at designated SRO (SRO Sadar, SRO Pindra, or SRO Rajatalab)."
            },
            {
                "@type": "HowToStep",
                "name": "SRO Physical Biometric Verification",
                "text": "Appear in person with buyer, seller, and 2 witnesses at SRO for physical document verification, facial photograph, and finger biometric capture."
            },
            {
                "@type": "HowToStep",
                "name": "Registered Deed Collection & Dakhil Kharij",
                "text": "Collect physical Registered Instrument Certificate and apply for revenue mutation (Dakhil Kharij) on upbhulekh.gov.in."
            }
        ]
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Where does property registration take place in Varanasi?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Property registration takes place at the jurisdictional Sub-Registrar Office (SRO) based on your plot’s Tehsil (SRO Sadar I & II at Collectrate Campus Kacheri, SRO Pindra at Pindra Tehsil, or SRO Rajatalab at Rajatalab Tehsil). The correct SRO is automatically assigned during online IGRSUP appointment booking."
                }
            },
            {
                "@type": "Question",
                "name": "What is the total property registry fee structure in Varanasi for 2026?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Male buyers pay 7% Stamp Duty + 1% Registration Fee (approx 8% total). Female buyers pay 6% Stamp Duty + 1% Registration Fee (approx 7% total). For female buyers, UP state grants a 1% stamp duty concession up to ₹1 Crore property value (maximum savings of ₹1,00,000)."
                }
            },
            {
                "@type": "Question",
                "name": "How do I book an online appointment for registry in Varanasi?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Visit igrsup.gov.in, navigate to Property Registration, create an applicant account, fill in property/buyer/seller details, pay e-Stamp duty online, and select a 1-hour appointment slot at your assigned SRO."
                }
            },
            {
                "@type": "Question",
                "name": "Can a property in Varanasi be registered below the Circle Rate?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "No. Under Section 47A of the UP Stamp Act, property registration below government Circle Rate is illegal. Stamp duty will always be levied on whichever is higher between the Circle Rate evaluation and actual deal value."
                }
            },
            {
                "@type": "Question",
                "name": "What is the difference between Property Registry and Dakhil Kharij?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Registry (Sale Deed) legally proves the sale transaction took place. Dakhil Kharij (Mutation) updates the government revenue record (Khatauni) with the new owner’s name. Both steps are mandatory for complete legal title."
                }
            },
            {
                "@type": "Question",
                "name": "How many witnesses are required for property registry in Varanasi?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "At least two independent witnesses with original Aadhaar cards and valid identity proofs are mandatory. Both witnesses must appear in person at the Sub-Registrar Office for biometric and photo verification."
                }
            },
            {
                "@type": "Question",
                "name": "How much time does it take to complete the registry process?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "At the Sub-Registrar Office, physical verification takes about 45 to 60 minutes during your booked appointment slot. Online document submission and appointment booking takes 1 to 3 days depending on slot availability."
                }
            },
            {
                "@type": "Question",
                "name": "Can NRIs register property in Varanasi without being physically present?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. NRIs can execute a registered, notarized, and apostilled Power of Attorney (POA) nominating a representative in India to execute the Sale Deed at the Sub-Registrar Office on their behalf."
                }
            },
            {
                "@type": "Question",
                "name": "What is the penalty for late registration after signing the Sale Deed?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Registration must occur within 4 months of signing the Sale Deed. Delays beyond 4 months require District Registrar condonation and incur fines up to 10 times the standard registration fee."
                }
            },
            {
                "@type": "Question",
                "name": "Is there a reduced stamp duty rate for property transfers between family members?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Property transfers between close blood relatives (parents, spouse, children, siblings) via Gift Deed or Partition incur a flat Stamp Duty of ₹5,000 plus nominal processing fees."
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
                "name": "Guides",
                "item": "https://propertypass.in/guides"
            },
            {
                "@type": "ListItem",
                "position": 3,
                "name": "Property Registry Process in Varanasi",
                "item": pageUrl
            }
        ]
    };

    return (
        <main className="bg-slate-50 min-h-screen font-sans selection:bg-green-100 selection:text-green-900">
            {/* Inject JSON-LD Schemas */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <Header />

            <div className="pt-24 pb-20 container mx-auto px-4 max-w-6xl">
                <RegistryProcessClient />
            </div>

            <Footer />
        </main>
    );
}
