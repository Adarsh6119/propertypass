'use client';

import React, { useState } from 'react';
import { Search, MapPin, Building, ShieldCheck, Filter } from 'lucide-react';
import Link from 'next/link';

const LOCALITY_DATA = [
    { name: "Sigra", tehsil: "Sadar I", zone: "Central Varanasi", residential: "₹35,000 - ₹65,000", commercial: "₹60,000 - ₹1,20,000", status: "High Commercial Demand", link: "/varanasi-property-verification" },
    { name: "Bhelupur", tehsil: "Sadar I", zone: "Central Varanasi", residential: "₹35,000 - ₹65,000", commercial: "₹60,000 - ₹1,20,000", status: "Prime Residential", link: "/varanasi-property-verification" },
    { name: "Godaulia & Luxa", tehsil: "Sadar I", zone: "Central / Kashi Corridor", residential: "₹40,000 - ₹75,000", commercial: "₹80,000 - ₹1,50,000", status: "Heritage Zone", link: "/varanasi-property-verification" },
    { name: "Maldahia & Cantt", tehsil: "Sadar I", zone: "Central Varanasi", residential: "₹38,000 - ₹70,000", commercial: "₹70,000 - ₹1,30,000", status: "Railway Link Hub", link: "/varanasi-property-verification" },
    { name: "Mahmoorganj & Rathyatra", tehsil: "Sadar I", zone: "Central Varanasi", residential: "₹30,000 - ₹55,000", commercial: "₹50,000 - ₹95,000", status: "Premium NRI Hub", link: "/varanasi-property-verification" },
    { name: "Orderly Bazar & Nadesar", tehsil: "Sadar I", zone: "Central Varanasi", residential: "₹32,000 - ₹60,000", commercial: "₹60,000 - ₹1,10,000", status: "Administrative Zone", link: "/varanasi-property-verification" },
    { name: "Lanka & BHU Gate", tehsil: "Sadar II", zone: "South Varanasi", residential: "₹25,000 - ₹45,000", commercial: "₹45,000 - ₹85,000", status: "High Rental Yield", link: "/varanasi-property-verification" },
    { name: "Sunderpur", tehsil: "Sadar II", zone: "South Varanasi", residential: "₹25,000 - ₹45,000", commercial: "₹45,000 - ₹85,000", status: "BHU Outer Belt", link: "/varanasi-property-verification" },
    { name: "Durgakund & Kabir Nagar", tehsil: "Sadar II", zone: "South Varanasi", residential: "₹28,000 - ₹50,000", commercial: "₹50,000 - ₹90,000", status: "Established Market", link: "/varanasi-property-verification" },
    { name: "Nagwa & Samne Ghat", tehsil: "Sadar II", zone: "South Varanasi", residential: "₹22,000 - ₹40,000", commercial: "₹40,000 - ₹75,000", status: "Riverfront Corridor", link: "/varanasi-property-verification" },
    { name: "Chitaipur & Kandwa", tehsil: "Sadar II", zone: "South Varanasi", residential: "₹16,000 - ₹32,000", commercial: "₹30,000 - ₹60,000", status: "Rapid Residential", link: "/varanasi-property-verification" },
    { name: "Susuwahi & Karundi", tehsil: "Sadar II", zone: "South Varanasi", residential: "₹14,000 - ₹28,000", commercial: "₹28,000 - ₹55,000", status: "Expansion Belt", link: "/varanasi-property-verification" },
    { name: "Shivpur", tehsil: "Sadar I", zone: "North Varanasi", residential: "₹15,000 - ₹32,000", commercial: "₹30,000 - ₹60,000", status: "Top Residential Choice", link: "/varanasi-property-verification" },
    { name: "Paharia", tehsil: "Sadar I", zone: "North Varanasi", residential: "₹15,000 - ₹32,000", commercial: "₹30,000 - ₹60,000", status: "Ring Road Link", link: "/varanasi-property-verification" },
    { name: "Pandeypur & Azamgarh Road", tehsil: "Sadar I", zone: "North Varanasi", residential: "₹18,000 - ₹35,000", commercial: "₹35,000 - ₹65,000", status: "Commercial Hub", link: "/varanasi-property-verification" },
    { name: "Sarnath", tehsil: "Sadar I", zone: "North Varanasi", residential: "₹15,000 - ₹32,000", commercial: "₹30,000 - ₹60,000", status: "Heritage / Tourism", link: "/varanasi-property-verification" },
    { name: "Babatpur Airport Highway", tehsil: "Pindra", zone: "North Varanasi", residential: "₹15,000 - ₹32,000", commercial: "₹30,000 - ₹60,000", status: "High-ROI Highway", link: "/guides/circle-rate-[slug]" },
    { name: "Pindra Town & Phoolpur", tehsil: "Pindra", zone: "North Varanasi", residential: "₹8,000 - ₹18,000", commercial: "₹16,000 - ₹35,000", status: "VDA Expansion Zone", link: "/guides/circle-rate-[slug]" },
    { name: "Harhua Ring Road Exit", tehsil: "Pindra", zone: "North Varanasi", residential: "₹14,000 - ₹28,000", commercial: "₹28,000 - ₹55,000", status: "High ROI Corridor", link: "/varanasi-property-verification" },
    { name: "Tarna & Christ Nagar", tehsil: "Pindra", zone: "North Varanasi", residential: "₹13,000 - ₹26,000", commercial: "₹26,000 - ₹52,000", status: "Airport Suburb", link: "/varanasi-property-verification" },
    { name: "Rohania", tehsil: "Rajatalab", zone: "West Varanasi", residential: "₹12,000 - ₹28,000", commercial: "₹25,000 - ₹50,000", status: "Industrial Corridor", link: "/varanasi-property-verification" },
    { name: "Rajatalab GT Road", tehsil: "Rajatalab", zone: "West Varanasi", residential: "₹10,000 - ₹22,000", commercial: "₹22,000 - ₹45,000", status: "NH-2 Junction", link: "/varanasi-property-verification" },
    { name: "Lohta & Manduadih", tehsil: "Rajatalab", zone: "West Varanasi", residential: "₹12,000 - ₹28,000", commercial: "₹25,000 - ₹50,000", status: "Station Proximity", link: "/varanasi-property-verification" },
    { name: "Bhullanpur & DLW Outer", tehsil: "Rajatalab", zone: "West Varanasi", residential: "₹15,000 - ₹30,000", commercial: "₹30,000 - ₹60,000", status: "Residential Hub", link: "/varanasi-property-verification" },
    { name: "Lahartara & Baoliya", tehsil: "Sadar I", zone: "West Varanasi", residential: "₹18,000 - ₹35,000", commercial: "₹35,000 - ₹65,000", status: "Central Link", link: "/varanasi-property-verification" },
    { name: "DLW Colony & Kakarmatta", tehsil: "Sadar I", zone: "West Varanasi", residential: "₹20,000 - ₹40,000", commercial: "₹40,000 - ₹75,000", status: "Premium Green Zone", link: "/varanasi-property-verification" },
    { name: "Ramnagar Town", tehsil: "Sadar II", zone: "East Varanasi", residential: "₹14,000 - ₹30,000", commercial: "₹28,000 - ₹58,000", status: "Trans-Ganga Zone", link: "/varanasi-property-verification" },
    { name: "Tengra Mor & Padao", tehsil: "Sadar II", zone: "East Varanasi", residential: "₹12,000 - ₹26,000", commercial: "₹25,000 - ₹50,000", status: "Chandauli Border Link", link: "/varanasi-property-verification" },
    { name: "Ashapur & Ledhupur", tehsil: "Sadar I", zone: "East Varanasi", residential: "₹14,000 - ₹30,000", commercial: "₹28,000 - ₹58,000", status: "Ghazipur Highway", link: "/varanasi-property-verification" },
];

export default function VaranasiLocalityRateTable() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTehsil, setSelectedTehsil] = useState('all');

    const filteredLocalities = LOCALITY_DATA.filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.zone.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.tehsil.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTehsil = selectedTehsil === 'all' || item.tehsil.includes(selectedTehsil);
        return matchesSearch && matchesTehsil;
    });

    return (
        <div className="not-prose my-10 bg-white rounded-3xl border border-gray-200 shadow-lg overflow-hidden">
            {/* Table Control Bar */}
            <div className="p-5 md:p-6 bg-slate-50 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h3 className="text-lg md:text-xl font-extrabold text-slate-900 flex items-center gap-2">
                        <Building className="h-5 w-5 text-orange-600" />
                        Varanasi Locality Circle Rate Directory (2025–2026)
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                        Filtered by Tehsil / Sub-Registrar Jurisdiction • Sourced from UP IGRS Portal
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    {/* Search Input */}
                    <div className="relative">
                        <Search className="h-4 w-4 text-gray-400 absolute left-3.5 top-3" />
                        <input
                            type="text"
                            placeholder="Search locality (e.g. Sigra, Sarnath...)"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white border border-gray-300 text-gray-900 rounded-xl pl-9 pr-4 py-2 text-xs font-semibold focus:ring-2 focus:ring-orange-500 focus:outline-none w-full sm:w-64"
                        />
                    </div>

                    {/* Tehsil Filter */}
                    <div className="relative">
                        <select
                            value={selectedTehsil}
                            onChange={(e) => setSelectedTehsil(e.target.value)}
                            className="bg-white border border-gray-300 text-gray-900 rounded-xl px-4 py-2 text-xs font-semibold focus:ring-2 focus:ring-orange-500 focus:outline-none w-full"
                        >
                            <option value="all">All Tehsils</option>
                            <option value="Sadar I">Tehsil Sadar I (Central/North)</option>
                            <option value="Sadar II">Tehsil Sadar II (South/East)</option>
                            <option value="Pindra">Tehsil Pindra (Airport Zone)</option>
                            <option value="Rajatalab">Tehsil Rajatalab (West/NH-2)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Accessible Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full text-left border-collapse">
                    <thead className="bg-slate-900 text-white border-b border-slate-800">
                        <tr>
                            <th className="py-4 px-5 font-bold text-xs uppercase tracking-wider !text-white">Locality / Area</th>
                            <th className="py-4 px-5 font-bold text-xs uppercase tracking-wider !text-white">Tehsil Jurisdiction</th>
                            <th className="py-4 px-5 font-bold text-xs uppercase tracking-wider !text-white">Residential Rate (₹/sq.m)</th>
                            <th className="py-4 px-5 font-bold text-xs uppercase tracking-wider !text-white">Commercial Rate (₹/sq.m)</th>
                            <th className="py-4 px-5 font-bold text-xs uppercase tracking-wider !text-white">Market Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-sm">
                        {filteredLocalities.length > 0 ? (
                            filteredLocalities.map((item, idx) => (
                                <tr key={idx} className={idx % 2 === 0 ? "bg-slate-50/50 hover:bg-orange-50/40 transition-colors" : "bg-white hover:bg-orange-50/40 transition-colors"}>
                                    <td className="py-4 px-5">
                                        <div className="font-bold text-gray-900">{item.name}</div>
                                        <div className="text-[11px] text-gray-500">{item.zone}</div>
                                    </td>
                                    <td className="py-4 px-5 text-gray-700 font-medium">
                                        <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md text-xs font-semibold">
                                            <MapPin className="h-3 w-3 text-orange-600" /> {item.tehsil}
                                        </span>
                                    </td>
                                    <td className="py-4 px-5 font-bold text-emerald-700">{item.residential}</td>
                                    <td className="py-4 px-5 font-bold text-orange-700">{item.commercial}</td>
                                    <td className="py-4 px-5">
                                        <span className="inline-block bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-full font-medium border border-slate-200">
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="py-8 text-center text-gray-500 italic">
                                    No locality matching "{searchTerm}" found. Try searching another name or reset filters.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="p-4 bg-slate-50 border-t border-gray-200 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
                <span>Showing {filteredLocalities.length} of {LOCALITY_DATA.length} major Varanasi areas</span>
                <span className="font-semibold text-slate-700 flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" /> Sourced from Official UP Stamp & Registration Dept
                </span>
            </div>
        </div>
    );
}
