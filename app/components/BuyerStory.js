import { Quote, Star, Calendar, UserCheck, ShieldCheck, ArrowRight } from 'lucide-react';

export default function BuyerStory({ story, localityName }) {
    if (!story || !story.isVerified) {
        return (
            <section className="py-16 bg-white">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="bg-gray-900 rounded-[2.5rem] p-8 md:p-12 text-white text-center border border-gray-800 shadow-xl">
                        <ShieldCheck className="h-12 w-12 text-green-400 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold mb-3 text-orange-400">
                            Be the First Verified Buyer from {localityName}
                        </h3>
                        <p className="text-gray-300 max-w-xl mx-auto mb-6 leading-relaxed">
                            Are you buying property in {localityName}? Get your documents verified with PropertyPass to avoid land disputes, fake VDA notices, and registry fraud.
                        </p>
                        <a
                            href={`https://wa.me/918400565666?text=Hi%20PropertyPass,%20I%20want%20to%20verify%20a%20property%20in%20${encodeURIComponent(localityName)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block bg-orange-600 hover:bg-orange-500 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-lg hover:scale-105"
                        >
                            Get Free First Check on WhatsApp →
                        </a>
                    </div>
                </div>
            </section>
        );
    }

    const initialLetter = story.author ? story.author.charAt(0).toUpperCase() : 'B';

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="bg-gray-900 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl">
                    <Quote className="absolute top-10 right-10 h-24 w-24 text-white/5" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-1 mb-6">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-5 w-5 fill-orange-400 text-orange-400" />)}
                        </div>

                        <h2 className="text-3xl md:text-4xl font-extrabold mb-8 leading-tight italic text-orange-400">
                            {story.title}
                        </h2>

                        <div className="prose prose-invert prose-lg mb-12">
                            <p className="text-gray-300 leading-relaxed">
                                {story.text}
                            </p>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-10 border-t border-gray-800">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full bg-orange-500/20 border-2 border-orange-400/40 flex items-center justify-center text-orange-400 font-bold text-xl">
                                    {initialLetter}
                                </div>
                                <div>
                                    <p className="text-xl font-bold flex items-center gap-2">
                                        {story.author} <UserCheck className="h-4 w-4 text-green-400" />
                                    </p>
                                    <div className="flex items-center gap-2 text-gray-400 text-sm font-medium">
                                        <Calendar className="h-3 w-3" /> {story.date} • Verified in {localityName}
                                    </div>
                                </div>
                            </div>

                            {story.savedAmount && (
                                <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-2xl border border-white/10 text-center">
                                    <p className="text-blue-400 font-black text-2xl">SAVED {story.savedAmount}</p>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Verified Result</p>
                                </div>
                            )}
                        </div>

                        {/* Inline Conversion CTA */}
                        <div className="mt-10 pt-8 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <p className="text-sm text-gray-300">
                                Want similar legal protection for your {localityName} property purchase?
                            </p>
                            <a
                                href={`https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20${encodeURIComponent(localityName)}%20mein%20plot%20title%20verify%20karwana%20hai`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-500 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md text-sm flex-shrink-0"
                            >
                                Verify Your Plot Now <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
