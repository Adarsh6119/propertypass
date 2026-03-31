export default function FAQSchema({ faqs, localityName }) {
    if (!faqs || faqs.length === 0) return null;

    const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
            }
        }))
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
            />

            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-12 text-center">
                        Frequently Asked Questions – <span className="text-orange-600">Plot Verification in {localityName}</span>
                    </h2>

                    <div className="space-y-6">
                        {faqs.map((faq, index) => (
                            <div key={index} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all">
                                <h3 className="text-xl font-bold text-gray-900 mb-4 flex gap-3">
                                    <span className="text-orange-500">Q.</span> {faq.q}
                                </h3>
                                <div className="pl-8 border-l-2 border-orange-100">
                                    <p className="text-gray-600 leading-relaxed">
                                        {faq.a}
                                    </p>
                                </div>
                            </div>
                        ))}

                        <div className="bg-orange-600 text-white p-10 rounded-[3rem] text-center mt-12 shadow-2xl shadow-orange-600/20">
                            <h3 className="text-3xl font-bold mb-4">Have another question about {localityName}?</h3>
                            <p className="text-xl text-orange-100 mb-8">Our team is happy to help. First verification is completely free.</p>
                            <a href="https://wa.me/918400565666" className="inline-block bg-white text-orange-600 px-12 py-5 rounded-2xl text-xl font-bold hover:bg-gray-100 transition-transform active:scale-95 shadow-lg">
                                Need help? Reach out to us
                            </a>
                        </div>
                    </div>

                    <div className="mt-16 text-center text-sm text-gray-500 font-medium">
                        Also serving nearby: <a href="/plot-verification/lanka-varanasi" className="hover:text-orange-600 underline">Lanka</a> •
                        <a href="/plot-verification/mahmoorganj-varanasi" className="hover:text-orange-600 underline">Mahmoorganj</a> •
                        <a href="/plot-verification/sunderpur-varanasi" className="hover:text-orange-600 underline">Sunderpur</a>
                    </div>
                </div>
            </section>
        </>
    );
}
