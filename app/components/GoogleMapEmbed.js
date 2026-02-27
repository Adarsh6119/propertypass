import { Map as MapIcon, Navigation } from 'lucide-react';

export default function GoogleMapEmbed({ lat, lng, localityName }) {
    if (!lat || !lng) return null;

    // Default to Varanasi coordinates if missing, but typically we have these
    const latitude = lat || 25.3176;
    const longitude = lng || 82.9739;

    // Using simple OpenStreetMap via iframe (no API key required) or basic Google Maps place search
    const mapUrl = `https://maps.google.com/maps?q=${latitude},${longitude}&hl=en&z=14&output=embed`;

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="flex flex-col md:flex-row gap-8 items-center mb-10">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-indigo-100 p-2.5 rounded-xl text-indigo-700">
                                <MapIcon className="h-6 w-6" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                                Area Map: <span className="text-indigo-600">{localityName}</span>
                            </h2>
                        </div>
                        <p className="text-lg text-gray-600">
                            Check the exact location, connectivity, and nearby infrastructure before you invest. Plot boundaries and VDA overlaps are confirmed separately during physical verification.
                        </p>
                    </div>

                    <a
                        href={`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:bg-gray-800 transition-colors whitespace-nowrap"
                    >
                        <Navigation className="h-4 w-4" /> Open in Google Maps
                    </a>
                </div>

                <div className="w-full h-[400px] md:h-[500px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-gray-100 relative">
                    <iframe
                        title={`Map of ${localityName}`}
                        src={mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="absolute inset-0 z-10"
                    ></iframe>

                    {/* Placeholder while loading */}
                    <div className="absolute inset-0 bg-gray-100 flex items-center justify-center -z-0">
                        <div className="animate-pulse w-full h-full flex flex-col items-center justify-center text-gray-400">
                            <MapIcon className="h-16 w-16 mb-4 opacity-20" />
                            <p>Loading Map View...</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
