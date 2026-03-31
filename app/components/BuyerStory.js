import { Quote, Star, Calendar, UserCheck } from 'lucide-react';

export default function BuyerStory({ story, localityName }) {
    const defaultStory = {
        title: `Real Buyer Story from ${localityName} – How We Saved ₹32 Lakh`,
        text: `I was about to pay the token amount for a plot in ${localityName}. The registry looked clean. But PropertyPass found a bank lien that wasn't updated on IGRS. Their catch saved me years of litigation.`,
        author: "Harshit Tiwari",
        date: "February 2026"
    };

    const activeStory = story || defaultStory;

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
                            {activeStory.title}
                        </h2>

                        <div className="prose prose-invert prose-lg mb-12">
                            <p className="text-gray-300 leading-relaxed">
                                {activeStory.text}
                            </p>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-10 border-t border-gray-800">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-orange-400/30 p-1">
                                    <img src={`https://i.pravatar.cc/150?u=${activeStory.author}`} alt="Buyer" className="w-full h-full object-cover rounded-full" />
                                </div>
                                <div>
                                    <p className="text-xl font-bold flex items-center gap-2">
                                        {activeStory.author} <UserCheck className="h-4 w-4 text-green-400" />
                                    </p>
                                    <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                                        <Calendar className="h-3 w-3" /> {activeStory.date} • Verified in {localityName}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-2xl border border-white/10 text-center">
                                <p className="text-blue-400 font-black text-2xl">SAVED ₹62L</p>
                                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Estimated Savings</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
