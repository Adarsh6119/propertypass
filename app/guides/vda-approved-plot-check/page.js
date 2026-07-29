import Link from 'next/link';

export const metadata = {
    title: 'VDA Approved Plot Kaise Check Kare — Step by Step Verification Guide | PropertyPass',
    description: 'Varanasi Development Authority (VDA) approved layout kaise verify karein? Complete step-by-step guide to check master plan alignment & legal plot status.',
    alternates: {
        canonical: 'https://propertypass.in/guides/vda-approved-plot-check',
    },
};

export default function VDAGuidePage() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "Unapproved layout par makan banana legal hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Nahi, VDA dwara aisi construction ko illegal mana jata hai aur section 27 ke under notice/demolition action ho sakta hai."
                }
            },
            {
                "@type": "Question",
                "name": "143 Land Conversion kya hota hai?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "UP Revenue Code section 143 ke under krishi bhoomi (agricultural land) ko aawasiya (residential) mein convert karwaya jata hai. Bina 143 conversion residential layout illegal hai."
                }
            }
        ]
    };

    return (
        <main className="py-12 bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <article className="container mx-auto px-6 max-w-4xl">
                <nav className="text-sm text-gray-500 mb-6">
                    <Link href="/" className="hover:text-orange-600">Home</Link> &gt; <Link href="/guides/circle-rate-varanasi-2026" className="hover:text-orange-600">Guides</Link> &gt; <span>VDA Approval Check Guide</span>
                </nav>

                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                    VDA Approved Plot Kaise Check Kare — Step by Step Guide
                </h1>

                <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-xl mb-8">
                    <p className="text-sm text-blue-900 font-medium">
                        Varanasi Development Authority (VDA) Official Verification Guidelines (Master Plan 2031)
                    </p>
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                    <p>
                        Varanasi mein zameen ya plot khareedte samay sabse bada khatra <strong>Unapproved Layouts</strong> aur fake VDA notices ka hota hai. Yahan janein step-by-step tarika jisse aap check kar sakte hain ki aapka plot VDA approved hai ya nahi.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">5 Steps to Verify VDA Plot Approval</h2>

                    <div className="space-y-4 my-6">
                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Step 1: Builder / Seller se VDA Approved Layout Map Copy Maangein</h3>
                            <p className="text-sm text-slate-600">
                                Seller se VDA ki seal aur approval letter number (dispatch number) wala original layout map maangein. Copy par VDA secretary / town planner ke signature hone zaroori hain.
                            </p>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Step 2: Khasra / Gata Number Cross-check Karein</h3>
                            <p className="text-sm text-slate-600">
                                Sale Deed ya Khatauni par likha Khasra number VDA approved map ke Khasra number se 100% match hona chahiye. Sub-division unapproved nahi hona chahiye.
                            </p>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Step 3: Section 143 Land Conversion Status Dekhein</h3>
                            <p className="text-sm text-slate-600">
                                SDM court dwara ZALR Act Section 143 (ab UP Revenue Code Section 80) ki order sheet check karein jo yeh prove kare ki krishi zameen aawasiya ho chuki hai.
                            </p>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Step 4: Master Plan 2031 Alignment Verify Karein</h3>
                            <p className="text-sm text-slate-600">
                                Verify karein ki plot kisi proposed 45ft / 60ft wide PWD road, green belt, river bank buffer zone (Ganga 200m rule), ya railway corridor mein toh nahi aa raha.
                            </p>
                        </div>

                        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
                            <h3 className="text-lg font-bold text-slate-900 mb-2">Step 5: Physical Boundary Scan (PropertyPass QR Verification)</h3>
                            <p className="text-sm text-slate-600">
                                Site inspection karke dekhein ki mouke par nali, sadak aur electric poles map ke anusar bane hain ya nahi.
                            </p>
                        </div>
                    </div>

                    <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-8 text-center mt-10">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Doubt regarding VDA Approval?</h3>
                        <p className="text-gray-600 mb-6 text-sm">
                            Humaari legal team dwara apna VDA layout map aur Khasra number FREE verify karwayein.
                        </p>
                        <a
                            href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20VDA%20approval%20check%20karwana%20hai"
                            className="inline-block bg-orange-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-orange-700 transition-colors shadow-lg"
                        >
                            Verify VDA Approval on WhatsApp →
                        </a>
                    </div>
                </div>
            </article>
        </main>
    );
}
