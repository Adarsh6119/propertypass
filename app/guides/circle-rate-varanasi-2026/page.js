import Link from 'next/link';

export const metadata = {
    title: 'Varanasi Circle Rate 2026 — Area-wise Government Land Rates | PropertyPass',
    description: 'Check official Varanasi circle rates (2025-2026) for Sigra, Lanka, Shivpur, Rohania, Sarnath & all localities. Sourced from UP Stamp & Registration Dept.',
    alternates: {
        canonical: 'https://propertypass.in/guides/circle-rate-varanasi-2026',
    },
};

export default function CircleRateGuidePage() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Varanasi mein circle rate kaise nikale?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Circle rate calculte karne ke liye pehle IGRS UP portal par district Varanasi aur apna sub-registrar office select karein. Land area (in sq.m) ko per sq.m circle rate se multiply karein."
                }
            },
            {
                "@type": "Question",
                "name": "Circle rate aur Market price mein kya farak hota hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Circle rate government dwara decide ki gayi minimum rate hoti hai jis par stamp duty pay ki jaati hai. Market price buyer aur seller ke beech agreed price hoti hai jo circle rate se zyada ho sakti hai."
                }
            }
        ]
    };

    const zoneRates = [
        { zone: "Central Varanasi (Sigra, Bhelupur, Godaulia, Maldahia)", residential: "₹35,000 - ₹65,000 / sq.m", commercial: "₹60,000 - ₹1,20,000 / sq.m" },
        { zone: "South Varanasi (Lanka, Sunderpur, Durgakund, Dafi)", residential: "₹25,000 - ₹45,000 / sq.m", commercial: "₹45,000 - ₹85,000 / sq.m" },
        { zone: "North Varanasi (Shivpur, Paharia, Sarnath, Babatpur)", residential: "₹15,000 - ₹32,000 / sq.m", commercial: "₹30,000 - ₹60,000 / sq.m" },
        { zone: "West Varanasi (Rohania, Rajatalab, Lohta, Manduadih)", residential: "₹12,000 - ₹28,000 / sq.m", commercial: "₹25,000 - ₹50,000 / sq.m" },
        { zone: "East Varanasi (Ramnagar, Samne Ghat, Difi Extension)", residential: "₹14,000 - ₹30,000 / sq.m", commercial: "₹28,000 - ₹58,000 / sq.m" },
    ];

    return (
        <main className="py-12 bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <article className="container mx-auto px-6 max-w-4xl">
                <nav className="text-sm text-gray-500 mb-6">
                    <Link href="/" className="hover:text-orange-600">Home</Link> &gt; <span className="text-gray-800">Guides</span> &gt; <span>Varanasi Circle Rate 2026</span>
                </nav>

                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                    Varanasi Circle Rate 2026 — Area-wise Government Land Rates
                </h1>

                <div className="p-4 bg-orange-50 border-l-4 border-orange-500 rounded-r-xl mb-8">
                    <p className="text-sm text-orange-900 font-medium">
                        Source: Uttar Pradesh Stamp & Registration Department (IGRS UP) • Updated for FY 2025–2026
                    </p>
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                    <p>
                        Varanasi (Kashi) mein property registry karwane se pehle government dwara nirdharit <strong>Circle Rate</strong> jaanna sabse zaroori step hai. Stamp Duty calculation aur registry valuation circle rate par hi aadharit hoti hai.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Varanasi Zone-wise Circle Rates (2025-2026)</h2>

                    <div className="overflow-x-auto my-6">
                        <table className="min-w-full bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                            <thead className="bg-slate-900 text-white">
                                <tr>
                                    <th className="py-3 px-4 text-left font-bold text-sm">Zone / Major Areas</th>
                                    <th className="py-3 px-4 text-left font-bold text-sm">Residential Rate Range</th>
                                    <th className="py-3 px-4 text-left font-bold text-sm">Commercial Rate Range</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 text-sm">
                                {zoneRates.map((r, i) => (
                                    <tr key={i} className={i % 2 === 0 ? "bg-gray-50" : "bg-white"}>
                                        <td className="py-3.5 px-4 font-semibold text-gray-900">{r.zone}</td>
                                        <td className="py-3.5 px-4 text-emerald-700 font-bold">{r.residential}</td>
                                        <td className="py-3.5 px-4 text-orange-700 font-bold">{r.commercial}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Stamp Duty in UP (Varanasi)</h2>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Male Buyer:</strong> 7% of total property valuation (6% Stamp Duty + 1% Registry Fee)</li>
                        <li><strong>Female Buyer:</strong> 6% of property valuation (up to ₹10 Lakh benefit on 1% stamp rebate)</li>
                        <li><strong>Joint Buyer (Male + Female):</strong> 6.5% of total property valuation</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Frequently Asked Questions</h2>
                    <div className="space-y-4 my-6">
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Varanasi mein circle rate kaise check karein online?</h3>
                            <p className="text-sm text-gray-600">
                                Official UP IGRS portal (igrsup.gov.in) par jakar "Khasra/Gata wise Circle Rate" section par click karein, Sub-Registrar Office select karein aur Village/Mohalla enter karke list download karein.
                            </p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                            <h3 className="font-bold text-gray-900 mb-2">Q. Kya circle rate se kam par registry ho sakti hai?</h3>
                            <p className="text-sm text-gray-600">
                                Nahi, UP Stamp Act ke under circle rate se kam valuation par registry allowed nahi hai. Yadi aap kam price pay karte hain, fir bhi stamp duty minimum circle rate par hi pay karni hogi.
                            </p>
                        </div>
                    </div>

                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-8 text-center mt-10">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Plot le rahe hain Varanasi mein?</h3>
                        <p className="text-gray-600 mb-6 text-sm">
                            PropertyPass team dwara 100% Free digital document check aur VDA map alignment service ka fayda uthayein.
                        </p>
                        <a
                            href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20circle%20rate%20aur%20plot%20verification%20chahiye"
                            className="inline-block bg-emerald-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg"
                        >
                            Verify Plot on WhatsApp →
                        </a>
                    </div>
                </div>
            </article>
        </main>
    );
}
