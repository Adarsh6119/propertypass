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
                        <Shield className="h-4 w-4" /> Property Legal Check Service
                    </div>
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
                    Plot Verification in <span className="text-orange-600">{locality.displayName || `${locality.name}, Varanasi`}</span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-700 mb-4 font-medium max-w-3xl mx-auto">
                    Verify Sale Deed, Khatauni, VDA Approval & RERA Status before buying property in {locality.name}.
                </p>

                <p className="text-sm text-gray-500 mb-6 italic">First document screening is 100% FREE for new property buyers</p>

                <div className="bg-orange-50/50 p-6 rounded-2xl mb-10 max-w-3xl mx-auto border border-orange-100 text-left">
                    <p className="text-base text-gray-700 leading-relaxed font-medium">
                        Buying a plot or flat in <span className="font-bold text-orange-700">{locality.name}</span>? Avoid unapproved layouts, fraudulent double-registries, and land dispute risks. Get a complete 5-layer legal check and physical site inspection from our Varanasi verification team before paying any advance.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                    <a
                        href={`https://wa.me/918400565666?text=Hi%20PropertyPass,%20I%20want%20to%20verify%20a%20property%20in%20${encodeURIComponent(locality.name)}`}
                        className="w-full md:w-auto bg-orange-600 text-white px-10 py-5 rounded-2xl text-lg font-bold hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20 active:scale-95 flex items-center justify-center gap-2"
                    >
                        Verify {locality.name} Property — Free First Check
                    </a>
                </div>

                <div className="mt-12 flex flex-wrap justify-center gap-8 items-center opacity-70 transition-all">
                    <div className="flex items-center gap-2 font-bold text-gray-600 text-xs tracking-wider"><Shield className="h-4 w-4 text-orange-600" /> VDA MASTER PLAN SCAN</div>
                    <div className="flex items-center gap-2 font-bold text-gray-600 text-xs tracking-wider"><Smartphone className="h-4 w-4 text-green-600" /> IGRS UP REVENUE SCAN</div>
                    <div className="flex items-center gap-2 font-bold text-gray-600 text-xs tracking-wider"><CheckCircle className="h-4 w-4 text-blue-600" /> RERA REGISTRATION CHECK</div>
                </div>
            </div>
        </section>
    );
}

