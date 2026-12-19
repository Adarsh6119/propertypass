'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, IndianRupee, Ruler, Eye, Loader2, MessageCircle } from 'lucide-react';
import PropertyCard from '@/app/components/PropertyCard';
import { trackAndOpenWhatsApp } from '@/app/components/WhatsAppTracker';

export default function PropertyGrid({ localityName, localitySlug }) {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const res = await fetch(`/api/properties/public?locality=${localitySlug}`);
                if (res.ok) {
                    const data = await res.json();
                    setProperties(data.properties || []);
                }
            } catch (err) {
                console.error('Failed to fetch properties:', err);
            } finally {
                setLoading(false);
            }
        };

        if (localitySlug) {
            fetchProperties();
        }
    }, [localitySlug]);

    const formatPrice = (price) => {
        if (price >= 10000000) return `${(price / 10000000).toFixed(2)} Cr`
        if (price >= 100000) return `${(price / 100000).toFixed(2)} L`
        return price?.toLocaleString('en-IN')
    }

    return (
        <section className="border-t border-gray-200 bg-gray-50 py-16">
            <div className="container mx-auto">
                <div className="mb-10 flex items-end justify-between gap-6">
                    <div>
                        <span className="pp-eyebrow">Verified Listings</span>
                        <h2 className="pp-section-title mt-3">Available Plots in {localityName}</h2>
                        <p className="mt-2 text-gray-600">Handpicked and verified listings for you.</p>
                    </div>
                    <Link href="/residential-plot-in-varanasi" className="pp-link hidden shrink-0 text-sm sm:inline">
                        View All
                    </Link>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {loading ? (
                        <div className="col-span-full flex flex-col items-center justify-center py-20 grayscale opacity-50">
                            <Loader2 className="h-10 w-10 animate-spin text-gray-400 mb-4" />
                            <p className="text-gray-500 font-medium">Loading verified properties...</p>
                        </div>
                    ) : properties.length === 0 ? (
                        <div className="col-span-full bg-white rounded-3xl border-2 border-dashed border-green-200 flex flex-col items-center justify-center p-12 text-center shadow-sm">
                            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-4">
                                <MapPin className="h-7 w-7 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">No active listings in {localityName || 'this locality'} yet</h3>
                            <p className="text-gray-500 max-w-md mb-6 text-sm">
                                Have a plot in {localityName || 'Varanasi'}? Get it verified by PropertyPass and reach 100% genuine buyers.
                            </p>
                            <a
                                href="https://wa.me/918400565666?text=Hi%20PropertyPass%2C%20I%20want%20to%20list%20and%20verify%20my%20plot"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-md text-sm flex items-center gap-2"
                            >
                                Submit Plot for Verification
                            </a>
                        </div>
                    ) : (
                        properties.map((prop) => (
                            <PropertyCard
                                key={prop.id}
                                prop={prop}
                                headingLevel="h3"
                                onWhatsApp={(item, message) => trackAndOpenWhatsApp({
                                    sourcePage: `Locality Grid (${localityName || 'Public'})`,
                                    message,
                                    locality: item.locality || localitySlug || 'General',
                                    metadata: { propertyId: item.id, title: item.title, price: item.price }
                                })}
                            />
                        ))
                    )}
                </div>
            </div>
        </section>
    );
}
