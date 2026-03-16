import { Star, Quote, CheckCircle2 } from 'lucide-react';

export default function BuyerTestimonials({ testimonials, localityName }) {
    if (!testimonials || testimonials.length === 0) return null;

    return (
        <section className="py-20 bg-emerald-900 border-t border-emerald-800 text-white relative overflow-hidden">
            {/* Background design */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-800 rounded-full blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>

            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
                        What {localityName} Buyers Say
                    </h2>
                    <p className="text-emerald-100 text-lg max-w-2xl mx-auto">
                        Don't just take our word for it. Hear from real investors who secured their plots safely through PropertyPass.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testi, i) => (
                        <div key={i} className="bg-emerald-800/50 backdrop-blur-sm border border-emerald-700 p-8 rounded-[2rem] relative">
                            <Quote className="absolute top-6 right-6 h-12 w-12 text-emerald-700 opacity-50" />

                            <div className="flex items-center gap-1 mb-6 relative z-10">
                                {[...Array(5)].map((_, idx) => (
                                    <Star
                                        key={idx}
                                        className={`h-5 w-5 ${idx < (testi.rating || 5) ? 'fill-yellow-400 text-yellow-400' : 'text-emerald-700'}`}
                                    />
                                ))}
                            </div>

                            <p className="text-lg text-emerald-50 leading-relaxed mb-8 relative z-10 italic">
                                "{testi.text}"
                            </p>

                            <div className="flex items-center justify-between border-t border-emerald-700/50 pt-6">
                                <div>
                                    <p className="font-bold text-white text-lg flex items-center gap-2">
                                        {testi.name} <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                                    </p>
                                    <p className="text-emerald-300 text-sm mt-1">PropertyPass Verified • {testi.date}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
