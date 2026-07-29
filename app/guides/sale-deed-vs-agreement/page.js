import Link from 'next/link';

export const metadata = {
    title: 'Sale Deed vs Sale Agreement — Kya Farak Hai | PropertyPass Legal Guide',
    description: 'Sale Deed (Bainama) aur Sale Agreement (Ekrarnama) mein kya antar hai? Stamp duty, registration rules aur ownership rights samajhein.',
    alternates: {
        canonical: 'https://propertypass.in/guides/sale-deed-vs-agreement',
    },
};

export default function SaleDeedGuidePage() {
    return (
        <main className="py-12 bg-white">
            <article className="container mx-auto px-6 max-w-4xl">
                <nav className="text-sm text-gray-500 mb-6">
                    <Link href="/" className="hover:text-orange-600">Home</Link> &gt; <Link href="/guides/circle-rate-varanasi-2026" className="hover:text-orange-600">Guides</Link> &gt; <span>Sale Deed vs Sale Agreement</span>
                </nav>

                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                    Sale Deed vs Sale Agreement — Kya Farak Hai?
                </h1>

                <div className="p-4 bg-orange-50 border-l-4 border-orange-500 rounded-r-xl mb-8">
                    <p className="text-sm text-orange-900 font-medium">
                        Property Property Ownership & Legal Registration Comparison Guide
                    </p>
                </div>

                <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                    <p>
                        Property khareedte samay sabse zyada log <strong>Agreement to Sell (Ekrarnama)</strong> aur <strong>Sale Deed (Bainama)</strong> ke beech confuse hote hain. In dono documents mein zameen aasmaan ka farak hai.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Comparison Table</h2>

                    <div className="overflow-x-auto my-6">
                        <table className="min-w-full bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                            <thead className="bg-slate-900 text-white">
                                <tr>
                                    <th className="py-3 px-4 text-left font-bold text-sm">Feature</th>
                                    <th className="py-3 px-4 text-left font-bold text-sm">Sale Agreement (Ekrarnama)</th>
                                    <th className="py-3 px-4 text-left font-bold text-sm">Sale Deed (Bainama)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 text-sm">
                                <tr>
                                    <td className="py-3.5 px-4 font-bold">Ownership Transfer</td>
                                    <td className="py-3.5 px-4 text-red-600">Nahi hota (Sirf promise to transfer)</td>
                                    <td className="py-3.5 px-4 text-emerald-600 font-bold">100% legal ownership transfer hota hai</td>
                                </tr>
                                <tr className="bg-gray-50">
                                    <td className="py-3.5 px-4 font-bold">Stamp Duty</td>
                                    <td className="py-3.5 px-4">Minimal stamp (₹100 - ₹1000)</td>
                                    <td className="py-3.5 px-4 font-bold">Full Stamp Duty (6% - 7%)</td>
                                </tr>
                                <tr>
                                    <td className="py-3.5 px-4 font-bold">Registration</td>
                                    <td className="py-3.5 px-4">Notarized ya Registered dona ho sakta hai</td>
                                    <td className="py-3.5 px-4 font-bold">Sub-Registrar office mein mandatory</td>
                                </tr>
                                <tr className="bg-gray-50">
                                    <td className="py-3.5 px-4 font-bold">Khatauni Mutation</td>
                                    <td className="py-3.5 px-4 text-red-600">Nahi ho sakta</td>
                                    <td className="py-3.5 px-4 text-emerald-600 font-bold">Dakhil-Kharij ke liye valid document</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Important Advice for Property Buyers</h2>
                    <p>
                        Sirf Sale Agreement banwa kar payment kar dena kanooni roop se aapko zameen ka malik nahi banata. Jab tak Sub-Registrar office mein full Sale Deed execute hokar dakhil-kharij (mutation) na ho jaye, ownership transfer complete nahi maana jata.
                    </p>

                    <div className="bg-orange-50 border-2 border-orange-200 rounded-2xl p-8 text-center mt-10">
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Need Chain of Title Deed Check?</h3>
                        <p className="text-gray-600 mb-6 text-sm">
                            PropertyPass legal team se 30-year chain of title deed verification karwayein.
                        </p>
                        <a
                            href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20Sale%20Deed%20chain%20verify%20karwani%20hai"
                            className="inline-block bg-orange-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-orange-700 transition-colors shadow-lg"
                        >
                            Verify Sale Deed on WhatsApp →
                        </a>
                    </div>
                </div>
            </article>
        </main>
    );
}
