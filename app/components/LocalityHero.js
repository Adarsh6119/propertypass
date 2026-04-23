import { Shield, CheckCircle, Smartphone } from 'lucide-react';

export default function LocalityHero({ locality }) {
    return (
        <section className="relative bg-white pt-24 pb-16 px-6 overflow-hidden">
            {/* Abstract background elements */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-orange-50 rounded-full blur-3xl opacity-50 z-0"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-green-50 rounded-full blur-3xl opacity-50 z-0"></div>

            <div className="container mx-auto max-w-5xl relative z-10 text-center">
                <div className="flex justify-center mb-6">
                    <div className="bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2">
                        <Shield className="h-4 w-4" /> Verification Ready
                    </div>
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                    Plot Verification in <span className="text-orange-600">{locality.displayName || `${locality.name}, Varanasi`}</span> — 100% Document Check
                </h1>

                <div className="space-y-4 mb-8">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                        2 BHK in {locality.name} Varanasi Under 60 Lakh – 100% Verified
                    </h2>
                    <h2 className="text-lg md:text-xl font-semibold text-gray-700">
                        Plot in {locality.name} Under 30 Lakh | Zero Risk with PropertyPass
                    </h2>
                </div>

                <p className="text-xl md:text-2xl text-gray-700 mb-4 font-medium">
                    {locality.verifiedPlots || 87} plots & flats already verified in {locality.name} • First verification <span className="text-green-600 font-bold uppercase tracking-wide">FREE</span>
                </p>
                <p className="text-sm text-gray-500 mb-2 italic">Verified by our legal team (see VDA & RERA cross-check below)</p>
                <p className="text-lg text-gray-800 mb-6 font-semibold">
                    WhatsApp: <a href="https://wa.me/918400565666" className="text-green-600 font-bold underline hover:text-green-700">8400-565-666</a>
                </p>

                <div className="bg-orange-50/50 p-6 rounded-2xl mb-10 max-w-4xl mx-auto border border-orange-100">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                        <span className="font-bold text-orange-700">{locality.name} mein 2 bhk flat under 60 lakh</span> ki demand sabse zyada hai. Lekin fake papers aur
                        unapproved layouts se bachne ke liye har smart buyer ab <span className="font-bold">PropertyPass QR verification</span> maang raha hai.
                        Stop worrying about fake VDA notices and temple land overlaps. Get 100% verified documents + your personal QR code before you pay a single rupee.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                    <a
                        href="https://wa.me/918400565666"
                        className="w-full md:w-auto bg-orange-600 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95 flex items-center justify-center gap-2"
                    >
                        Get {locality.name} Plot Verified – FREE First Check
                    </a>
                    <button className="w-full md:w-auto bg-gray-50 text-gray-900 border-2 border-gray-200 px-10 py-5 rounded-2xl text-lg font-bold hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
                        <CheckCircle className="h-5 w-5 text-green-600" /> View Sample Report
                    </button>
                </div>

                <div className="mt-12 flex flex-wrap justify-center gap-8 items-center opacity-60 grayscale hover:grayscale-0 transition-all">
                    <div className="flex items-center gap-2 font-bold text-gray-500"><Shield className="h-5 w-5" /> VDA RECORDS</div>
                    <div className="flex items-center gap-2 font-bold text-gray-500"><Smartphone className="h-5 w-5" /> QR VERIFIED</div>
                    <div className="flex items-center gap-2 font-bold text-gray-500"><CheckCircle className="h-5 w-5" /> LEGAL SCAN</div>
                </div>
            </div>
        </section>
    );
}
