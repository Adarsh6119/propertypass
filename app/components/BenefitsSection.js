import { CheckCircle2 } from 'lucide-react';

export default function BenefitsSection({ localityName }) {
    const benefits = [
        {
            title: "100% Verified Plot Documents",
            description: "We check all 5 original documents from government portals + physical site visit."
        },
        {
            title: "No Fear of Scams or Fake Papers",
            description: "Every verified plot gets a tamper-proof QR code sticker. Scan it anytime and see full report."
        },
        {
            title: "Transparent Pricing",
            description: "Fixed fees – no hidden charges. You know exactly what you pay and what you get."
        },
        {
            title: "Faster Decision-Making + Zero Headache",
            description: "Complete report in 48–72 hours. You decide with full confidence."
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50">
            <div className="container mx-auto px-6 max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-12 text-center leading-tight">
                    How PropertyPass Helps You Buy the Best Plot in <span className="text-orange-600">{localityName}</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-10">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex gap-5 bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-md transition-all border border-orange-100/50">
                            <div className="flex-shrink-0">
                                <div className="bg-green-100 p-2 rounded-xl">
                                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl text-gray-900 mb-2">{benefit.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <div className="inline-block bg-white px-10 py-8 rounded-[3rem] shadow-lg border border-orange-200">
                        <p className="text-2xl md:text-3xl font-bold text-green-700 leading-tight">
                            Result: You get the best plot at a reasonable price with complete peace of mind.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
