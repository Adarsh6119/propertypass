export default function ProcessSection({ localityName }) {
    const steps = [
        {
            num: "1",
            title: "Send Plot Details",
            desc: "Send us registry copy, location pin, and owner name on WhatsApp."
        },
        {
            num: "2",
            title: "FREE First Check",
            desc: "For first-time users in 2026, we do the initial document screening for FREE."
        },
        {
            num: "3",
            title: "Full Report & QR",
            desc: "We deliver the manual physical verification report + QR code within 48–72 hours."
        },
        {
            num: "4",
            title: "Buy with Confidence",
            desc: "Close the deal knowing every legal aspect of the plot is verified by experts."
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-5xl">
                <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-16 text-center">
                    How to Get Your {localityName} Plot Verified in 10 Minutes
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, index) => (
                        <div key={index} className="relative group">
                            <div className="bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100 h-full hover:bg-orange-50 transition-colors">
                                <div className="text-5xl font-black text-orange-200 mb-6 group-hover:text-orange-400 transition-colors">{step.num}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                            </div>
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-1/2 -right-4 translate-x-1/2 -translate-y-1/2 text-gray-200 text-3xl">
                                    →
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
