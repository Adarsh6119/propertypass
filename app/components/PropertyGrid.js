'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { MapPin, IndianRupee, Ruler, Eye, Loader2, MessageCircle } from 'lucide-react';
import { getDefaultPropertyImage } from '@/lib/utils';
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
                    {loading ? (
                        <div className="col-span-full flex flex-col items-center justify-center py-20 grayscale opacity-50">
                            <Loader2 className="h-10 w-10 animate-spin text-gray-400 mb-4" />
                            <p className="text-gray-500 font-medium">Loading verified properties...</p>
                        </div>
                    ) : properties.length === 0 ? (
                        <div className="col-span-full">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {/* Sample Property Card */}
                                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group relative">
                                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-center py-1 text-xs font-bold z-10">
                                        SAMPLE VERIFIED PROPERTY
                                    </div>
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={getDefaultPropertyImage(localitySlug)}
                                            alt={`Sample plot in ${localityName}`}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute top-8 left-4 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg">
                                            VERIFIED
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <h3 className="font-bold text-gray-900 mb-3">1200 Sq.ft Residential Plot</h3>
                                        <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                                            <div className="flex items-center gap-1">
                                                <IndianRupee className="h-4 w-4" /> 42.00 L
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Ruler className="h-4 w-4" /> 1200 sq.ft
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 text-gray-400 text-xs mb-5">
                                            <MapPin className="h-3 w-3" /> {localityName}, Varanasi
                                        </div>
                                        <a href="https://wa.me/918400565666" className="block w-full bg-green-600 text-white py-2 rounded-xl font-semibold hover:bg-green-700 transition-colors text-center">
                                            View QR Report
                                        </a>
                                    </div>
                                </div>

                                {/* CTA Card */}
                                <div className="col-span-1 md:col-span-1 lg:col-span-2 bg-white rounded-2xl border-2 border-dashed border-green-200 flex flex-col items-center justify-center p-12 text-center">
                                    <MapPin className="h-12 w-12 text-green-300 mb-4" />
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">More Properties Coming Soon</h3>
                                    <p className="text-gray-500 mb-4">Want to list your verified property in {localityName}?</p>
                                    <a href="https://wa.me/918400565666" className="bg-green-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-green-700 transition-colors">
                                        List Your Property
                                    </a>
                                </div>
                            </div>
                        </div>
                    ) : (
                        properties.map((prop) => (
                            <div key={prop.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group flex flex-col justify-between">
                                <Link href={`/property/${prop.id}`}>
                                    <div className="relative aspect-video overflow-hidden bg-gray-100 cursor-pointer">
                                        <img
                                            src={(prop.photos && prop.photos.length > 0) ? prop.photos[0] : getDefaultPropertyImage(prop.property_type)}
                                            alt={prop.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-md">
                                            VERIFIED
                                        </div>
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-gray-900">
                                            {prop.property_type ? prop.property_type.toUpperCase() : 'PLOT'}
                                        </div>
                                    </div>

                                    <div className="p-5">
                                        <h3 className="font-bold text-gray-900 mb-3 truncate group-hover:text-green-600 transition-colors">{prop.title}</h3>
                                        <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                                            <div className="flex items-center gap-1 font-extrabold text-gray-900">
                                                <IndianRupee className="h-4 w-4 text-green-600" /> {formatPrice(prop.price)}
                                            </div>
                                            <div className="flex items-center gap-1 font-bold">
                                                <Ruler className="h-4 w-4 text-slate-400" /> {prop.size} {prop.size && !prop.size.toLowerCase().includes('sq') ? 'sq.ft' : ''}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 text-gray-400 text-xs mb-5">
                                            <MapPin className="h-3.5 w-3.5 text-red-500 flex-shrink-0" /> {prop.location || 'Varanasi'}
                                        </div>
                                    </div>
                                </Link>

                                <div className="p-5 pt-0 flex gap-2">
                                    <Link href={`/property/${prop.id}`} className="flex-1">
                                        <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 cursor-pointer text-xs">
                                            <Eye className="h-4 w-4 text-green-400" /> View Details
                                        </button>
                                    </Link>
                                    <button
                                        onClick={() => {
                                            const msg = `Hi PropertyPass, I want details & site visit for: ${prop.title} (Rs.${formatPrice(prop.price)}) in ${localityName || prop.location || 'Varanasi'}`
                                            trackAndOpenWhatsApp({
                                                sourcePage: `Locality Grid (${localityName || 'Public'})`,
                                                message: msg,
                                                locality: prop.locality || localitySlug || 'General',
                                                metadata: { propertyId: prop.id, title: prop.title, price: prop.price }
                                            })
                                        }}
                                        className="bg-green-50 hover:bg-green-100 text-green-700 p-3 rounded-xl font-bold flex items-center justify-center transition-all cursor-pointer"
                                        title="Quick WhatsApp"
                                    >
                                        <MessageCircle className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
}
