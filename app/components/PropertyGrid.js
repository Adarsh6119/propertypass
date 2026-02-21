import { MapPin, IndianRupee, Ruler, Eye } from 'lucide-react';

export default function PropertyGrid({ localityName }) {
    const dummyProperties = [
        {
            id: 1,
            title: `Residential Plot in ${localityName} Extension`,
            price: "45.5 L",
            size: "1200 sq.ft",
            image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
            type: "Residential",
            verified: true
        },
        {
            id: 2,
            title: `Corner Plot near ${localityName} Main Road`,
            price: "82.0 L",
            size: "2150 sq.ft",
            image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=800&q=80",
            type: "Commercial",
            verified: true
        },
        {
            id: 3,
            title: `Investment Land in ${localityName} Phase 2`,
            price: "28.9 L",
            size: "800 sq.ft",
            image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80",
            type: "Residential",
            verified: false
        }
    ];

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">Available Plots in {localityName}</h2>
                        <p className="text-gray-600">Handpicked and verified listings for you.</p>
                    </div>
                    <button className="text-blue-600 font-semibold flex items-center gap-1 hover:underline">
                        View All <Eye className="h-4 w-4" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {dummyProperties.map((prop) => (
                        <div key={prop.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group">
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={prop.image}
                                    alt={prop.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                {prop.verified && (
                                    <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg">
                                        VERIFIED
                                    </div>
                                )}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-gray-900">
                                    {prop.type}
                                </div>
                            </div>

                            <div className="p-5">
                                <h3 className="font-bold text-gray-900 mb-3 truncate">{prop.title}</h3>
                                <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                                    <div className="flex items-center gap-1">
                                        <IndianRupee className="h-4 w-4" /> {prop.price}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Ruler className="h-4 w-4" /> {prop.size}
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-gray-400 text-xs mb-5">
                                    <MapPin className="h-3 w-3" /> Varanasi
                                </div>
                                <button className="w-full bg-gray-900 text-white py-2 rounded-xl font-semibold hover:bg-gray-800 transition-colors">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
