import Link from 'next/link';

export const metadata = {
    title: 'UP RERA Registration Number Kaise Verify Kare — Verification Guide | PropertyPass',
    description: 'UP RERA registration number verify karne ka aasan tarika. Check registered projects, promoter details & bank account compliance on uprera.gov.in.',
    alternates: {
        canonical: 'https://propertypass.in/guides/up-rera-verification',
    },
};

export default function RERAGuidePage() {
    return (
        <main className="py-12 bg-white">
            <article className="container mx-auto px-6 max-w-4xl">
                <nav className="text-sm text-gray-500 mb-6">
                    <Link href="/" className="hover:text-orange-600">Home</Link> &gt; <Link href="/guides/circle-rate-varanasi-2026" className="hover:text-orange-600">Guides</Link> &gt; <span>UP RERA Verification</span>
                </nav>

                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                    UP RERA Registration Number Kaise Verify Kare
                </h1>

                <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-xl mb-8">
                    <p className="text-sm text-emerald-900 font-medium">
                        Official UP RERA Verification Guide (uprera.gov.in)
                    </p>
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                    <p>
                        Varanasi aur pooray Uttar Pradesh mein multi-story apartments ya commercial plotting projects mein investment karne se pehle <strong>UP RERA Registration</strong> verify karna kanooni roop se mandatory hai.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Step-by-Step UP RERA Verification Process</h2>

                    <ol className="list-decimal pl-6 space-y-4">
                        <li>
                            <strong>Go to UP RERA Portal:</strong> Official website <a href="https://uprera.gov.in" target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-bold underline">uprera.gov.in</a> par jaayein.
                        </li>
                        <li>
                            <strong>Click on 'Projects' Search:</strong> Navigation bar mein "Projects" &gt; "Registered Projects" tab par click karein.
                        </li>
                        <li>
                            <strong>Enter RERA Registration Number / Project Name:</strong> Builder dwara diya gaya <code>UPRERAPRJXXXXX</code> format ka registration number enter karein.
                        </li>
                        <li>
                            <strong>Verify Promoter Details & Bank Account:</strong> RERA certificate par promoter name, land title document, approved building layout, aur designated RERA Escrow account details cross-check karein.
                        </li>
                    </ol>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Warning Signs in Unregistered RERA Projects</h2>
                    <ul className="list-disc pl-6 space-y-2 text-red-800 bg-red-50 p-6 rounded-2xl border border-red-200">
                        <li>Builder 500 sq.m se badi zameen par bina RERA number ke advertisement kar raha ho.</li>
                        <li>Payment personal account mein maang raha ho na ki RERA designated escrow bank account mein.</li>
                        <li>Completion date mention na ki gayi ho.</li>
                    </ul>

                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-8 text-center mt-10">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Want PropertyPass to verify your Builder's RERA status?</h3>
                        <p className="text-gray-600 mb-6 text-sm">
                            Humaari legal team dwara RERA title certificate aur bank encumbrance completely FREE screening karwayein.
                        </p>
                        <a
                            href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20RERA%20registration%20verify%20karwana%20hai"
                            className="inline-block bg-emerald-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg"
                        >
                            Verify RERA Status on WhatsApp →
                        </a>
                    </div>
                </div>
            </article>
        </main>
    );
}
