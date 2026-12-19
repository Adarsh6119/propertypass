'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
    Calculator,
    IndianRupee,
    Building2,
    MapPin,
    FileText,
    CheckCircle2,
    Shield,
    Clock,
    AlertTriangle,
    Download,
    Printer,
    ExternalLink,
    ChevronRight,
    HelpCircle,
    Info,
    ArrowRight,
    Search,
    FileCheck,
    CheckSquare,
    Square,
    UserCheck,
    Scale,
    Sparkles,
    PhoneCall,
    User,
    UserRound,
    Users,
    Gift,
    Check
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import BuyerLeadForm from '@/app/components/BuyerLeadForm';
import FloatingWhatsAppCTA from '@/app/components/FloatingWhatsAppCTA';

export default function RegistryProcessClient() {
    // --- State for Calculator ---
    const [propertyValue, setPropertyValue] = useState(4400000);
    const [selectedLocality, setSelectedLocality] = useState('Sigra');
    const [buyerCategory, setBuyerCategory] = useState('male'); // male, female, joint_mf, joint_mm, joint_ff, blood_relation
    const [roadWidthSurcharge, setRoadWidthSurcharge] = useState(0); // 0%, 10%, 20%
    const [isCornerPlot, setIsCornerPlot] = useState(false);

    // --- State for Interactive Checklist ---
    const [checkedDocs, setCheckedDocs] = useState({});

    // --- State for SRO Search ---
    const [sroSearch, setSroSearch] = useState('');

    // Localities list for Varanasi
    const popularLocalities = [
        { name: 'Sigra', zone: 'Central Varanasi (Sadar)', estRate: '₹35,000 - ₹65,000 / sq.m' },
        { name: 'Bhelupur', zone: 'Central Varanasi (Sadar)', estRate: '₹30,000 - ₹55,000 / sq.m' },
        { name: 'Godaulia', zone: 'Central Varanasi (Sadar)', estRate: '₹50,000 - ₹95,000 / sq.m' },
        { name: 'Cantt / Nadesar', zone: 'Central Varanasi (Sadar)', estRate: '₹40,000 - ₹75,000 / sq.m' },
        { name: 'Lanka / BHU Gate', zone: 'South Varanasi (Sadar)', estRate: '₹35,000 - ₹70,000 / sq.m' },
        { name: 'Sundarpur', zone: 'South Varanasi (Sadar)', estRate: '₹25,000 - ₹45,000 / sq.m' },
        { name: 'Durgakund', zone: 'South Varanasi (Sadar)', estRate: '₹35,000 - ₹60,000 / sq.m' },
        { name: 'Shivpur', zone: 'North Varanasi (Sadar)', estRate: '₹18,000 - ₹35,000 / sq.m' },
        { name: 'Paharia', zone: 'North Varanasi (Sadar)', estRate: '₹20,000 - ₹38,000 / sq.m' },
        { name: 'Sarnath', zone: 'North Varanasi (Sadar)', estRate: '₹22,000 - ₹42,000 / sq.m' },
        { name: 'Pandeypur', zone: 'North Varanasi (Sadar)', estRate: '₹22,000 - ₹40,000 / sq.m' },
        { name: 'Rohania', zone: 'West Varanasi (Rajatalab)', estRate: '₹12,000 - ₹25,000 / sq.m' },
        { name: 'Rajatalab', zone: 'West Varanasi (Rajatalab)', estRate: '₹8,000 - ₹18,000 / sq.m' },
        { name: 'Lohta / Manduadih', zone: 'West Varanasi (Rajatalab)', estRate: '₹15,000 - ₹28,000 / sq.m' },
        { name: 'Babatpur Airport Belts', zone: 'Pindra Belt (Pindra)', estRate: '₹10,000 - ₹22,000 / sq.m' },
        { name: 'Phoolpur / Harhua', zone: 'Pindra Belt (Pindra)', estRate: '₹9,000 - ₹20,000 / sq.m' },
    ];

    // --- Calculator Logic ---
    const calculateCosts = () => {
        const baseVal = Number(propertyValue) || 0;
        let surchargeFactor = 1 + (Number(roadWidthSurcharge) / 100) + (isCornerPlot ? 0.1 : 0);
        const effectiveVal = Math.round(baseVal * surchargeFactor);

        let stampDutyRate = 0.07;
        let femaleRebate = 0;
        let isBloodRelation = false;

        if (buyerCategory === 'blood_relation') {
            isBloodRelation = true;
        } else if (buyerCategory === 'female' || buyerCategory === 'joint_ff') {
            stampDutyRate = 0.06;
            // UP July 2025 Cabinet decision: 1% stamp duty discount on property up to ₹1 Crore for female buyers (max ₹1 Lakh rebate)
            if (effectiveVal <= 10000000) {
                femaleRebate = Math.round(effectiveVal * 0.01);
            } else {
                femaleRebate = 100000; // Capped at ₹1 Lakh
            }
        } else if (buyerCategory === 'joint_mf') {
            stampDutyRate = 0.065; // Joint Male + Female rate
        } else {
            stampDutyRate = 0.07; // Male or Joint Male + Male
        }

        let stampDuty = 0;
        if (isBloodRelation) {
            stampDuty = 5000; // Flat ₹5,000 for family/blood relation transfers
        } else {
            stampDuty = Math.max(0, Math.round(effectiveVal * stampDutyRate - femaleRebate));
        }

        const registrationFee = Math.round(Math.min(effectiveVal * 0.01, 20000));
        const notaryFee = 500;
        const deedWritingFee = Math.round(Math.min(effectiveVal * 0.001, 10000));
        const miscFee = 1500;

        const totalGovtCost = stampDuty + registrationFee;
        const totalOtherCost = notaryFee + deedWritingFee + miscFee;
        const grandTotalCost = totalGovtCost + totalOtherCost;
        const totalPropertyCost = baseVal + grandTotalCost;

        return {
            baseVal,
            effectiveVal,
            stampDutyRate: isBloodRelation ? 'Flat ₹5,000' : `${(stampDutyRate * 100).toFixed(1)}%`,
            stampDuty,
            femaleRebate,
            registrationFee,
            notaryFee,
            deedWritingFee,
            miscFee,
            totalGovtCost,
            totalOtherCost,
            grandTotalCost,
            totalPropertyCost,
            isBloodRelation
        };
    };

    const calcResult = calculateCosts();

    const formatCurrency = (val) =>
        new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

    // --- Sub Registrar Offices Data ---
    const sroOffices = [
        {
            id: 'sadar-1',
            tehsil: 'Tehsil Sadar',
            name: 'Sub-Registrar Office Sadar I & II (कलेक्ट्रेट सब-रजिस्ट्रार सदर)',
            location: 'Collectrate Campus, Kacheri, Near District Court, Varanasi - 221002',
            jurisdiction: 'Urban & Central Varanasi: Sigra, Bhelupur, Cantt, Shivpur, Sarnath, Paharia, Maldahiya, Godaulia, Lanka, Durgakund, Sundarpur, Mahmoorganj, Pandeypur.',
            timings: '10:00 AM - 5:00 PM (Monday to Saturday, Govt Holidays excluded)',
            phone: '0542-2502655 (District Registrar Sadar Office)',
            badge: 'Highest Registry Volume'
        },
        {
            id: 'pindra',
            tehsil: 'Tehsil Pindra',
            name: 'Sub-Registrar Office Pindra (सब-रजिस्ट्रार कार्यालय पिंडरा)',
            location: 'Tehsil Campus Pindra, Near Babatpur Airport Road, Varanasi - 221206',
            jurisdiction: 'Northern & Airport Belt: Babatpur, Phoolpur, Harhua, Cholapur, Pindra Rural & VDA Expansion Zone.',
            timings: '10:00 AM - 5:00 PM (Monday to Saturday)',
            phone: '0542-2622100',
            badge: 'Fastest Growing Airport Corridor'
        },
        {
            id: 'rajatalab',
            tehsil: 'Tehsil Rajatalab',
            name: 'Sub-Registrar Office Rajatalab (सब-रजिस्ट्रार कार्यालय राजातालाब)',
            location: 'Tehsil Campus Rajatalab, GT Road Corridor, Varanasi - 221311',
            jurisdiction: 'Western & GT Road Belt: Rohania, Rajatalab, Lohta, Manduadih, Dafi, Gangapur, Mohan Serai.',
            timings: '10:00 AM - 5:00 PM (Monday to Saturday)',
            phone: '0542-2632240',
            badge: 'Industrial & NH-2 Corridor'
        }
    ];

    const filteredSros = sroOffices.filter(sro =>
        sro.name.toLowerCase().includes(sroSearch.toLowerCase()) ||
        sro.jurisdiction.toLowerCase().includes(sroSearch.toLowerCase()) ||
        sro.tehsil.toLowerCase().includes(sroSearch.toLowerCase())
    );

    // --- Document Checklist Items ---
    const documentChecklist = [
        {
            category: 'Personal Identification (Buyer & Seller)',
            items: [
                { id: 'aadhaar', label: 'Aadhaar Card (Original + 2 Self-Attested Photocopies) — Mandatory for biometric verification' },
                { id: 'pan', label: 'PAN Card (Original + 2 Photocopies) — Mandatory for both parties (Form 60 no longer accepted)' },
                { id: 'photos', label: 'Recent Passport Size Photographs (2 copies of Buyer, 2 copies of Seller)' },
                { id: 'address_proof', label: 'Secondary Address Proof (Voter ID / Driving License / Electricity Bill)' }
            ]
        },
        {
            category: 'Property & Title Documents',
            items: [
                { id: 'draft_deed', label: 'Draft Sale Deed / Agreement (Prepared by registered advocate or deed writer)' },
                { id: 'estamp', label: 'Online e-Stamp Duty Receipt / Certificate (Generated via IGRSUP portal)' },
                { id: 'title_deed', label: 'Original Mother Sale Deed / Conveyance Deed of Seller (Title ownership proof)' },
                { id: 'chain_deeds', label: 'Chain of Title Deeds (Past 13 to 30 years registry history)' },
                { id: 'khatauni', label: 'Updated Khatauni / Khasra Nakal (UP Bhulekh extract matching seller name for agricultural/rural land)' },
                { id: 'vda_map', label: 'VDA Approved Layout Plan / Site Map (For urban VDA approved plots & flats)' },
                { id: 'tax_receipt', label: 'Latest House Tax / Municipal Property Tax Receipt (Nagar Nigam Varanasi)' },
                { id: 'encumbrance', label: 'Encumbrance Certificate (EC) — Proves zero bank loan liens or court disputes' },
                { id: 'society_noc', label: 'Society / RWA No-Objection Certificate (NOC) (For apartments & group housing)' },
                { id: 'tds_26qb', label: 'Form 26QB (Proof of 1% TDS payment if property transaction exceeds ₹50 Lakhs)' },
                { id: 'poa', label: 'Registered Power of Attorney (POA) (If seller/buyer is represented by attorney)' }
            ]
        },
        {
            category: 'Witness Requirements (Gawah)',
            items: [
                { id: 'witness_ids', label: '2 Independent Witnesses with Original Aadhaar Cards & Photocopies' },
                { id: 'witness_bio', label: 'Presence of both Witnesses at Sub-Registrar Office for biometric & photo capture' }
            ]
        }
    ];

    const toggleDocCheck = (id) => {
        setCheckedDocs(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const totalDocsCount = documentChecklist.reduce((acc, cat) => acc + cat.items.length, 0);
    const completedDocsCount = Object.values(checkedDocs).filter(Boolean).length;
    const progressPercent = Math.round((completedDocsCount / totalDocsCount) * 100);

    return (
        <div className="space-y-16">
            {/* Quick Navigation Jump Bar */}
            <div className="sticky top-20 z-30 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm py-3 px-4">
                <div className="container mx-auto max-w-6xl flex items-center justify-between overflow-x-auto gap-4 no-scrollbar text-xs md:text-sm font-semibold text-gray-700">
                    <span className="text-green-700 flex items-center gap-1.5 flex-shrink-0">
                        <Sparkles className="w-4 h-4 text-green-600" /> Quick Index:
                    </span>
                    <a href="#overview" className="hover:text-green-600 transition-colors flex-shrink-0">1. Legal Meaning</a>
                    <a href="#tehsils" className="hover:text-green-600 transition-colors flex-shrink-0">2. Tehsils & SRO List</a>
                    <a href="#circle-rates" className="hover:text-green-600 transition-colors flex-shrink-0">3. Circle Rates</a>
                    <a href="#stamp-duty" className="hover:text-green-600 transition-colors flex-shrink-0">4. Stamp Duty 2026</a>
                    <a href="#calculator" className="hover:text-green-600 transition-colors text-green-700 font-bold flex-shrink-0">Cost Calculator</a>
                    <a href="#checklist" className="hover:text-green-600 transition-colors flex-shrink-0">5. Checklist</a>
                    <a href="#process-steps" className="hover:text-green-600 transition-colors flex-shrink-0">6. 7-Step Guide</a>
                    <a href="#dakhil-kharij" className="hover:text-green-600 transition-colors flex-shrink-0">7. Dakhil Kharij</a>
                    <a href="#faqs" className="hover:text-green-600 transition-colors flex-shrink-0">8. FAQs</a>
                </div>
            </div>

            {/* --- Hero Section --- */}
            <section className="relative bg-gradient-to-br from-gray-900 via-green-950 to-slate-900 text-white rounded-3xl p-8 md:p-14 shadow-2xl overflow-hidden border border-green-800/40">
                <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="relative z-10 max-w-4xl space-y-6">
                    <div className="inline-flex flex-wrap items-center gap-2">
                        <Badge className="bg-green-500/20 text-green-300 border-green-500/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                            Verified Legal Guide 2026
                        </Badge>
                        <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/40 px-3 py-1 text-xs font-semibold">
                            UP Cabinet July 2025 Stamp Duty Rebate Updated
                        </Badge>
                    </div>

                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
                        Property Registry Process in Varanasi 2026: <span className="text-green-400">Step-by-Step Guide</span>, Stamp Duty, Fees & SRO Locations
                    </h1>

                    <p className="text-base md:text-xl text-gray-300 font-normal leading-relaxed max-w-3xl">
                        Comprehensive legal and operational handbook for registering land, plots, houses, or flats in Varanasi (Kashi). Includes online IGRSUP portal steps, updated 2026 Stamp Duty rates (7% Male / 6% Female), circle rates across 3 tehsils, required document checklists, and post-registry land mutation (Dakhil Kharij).
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-white/10 text-xs md:text-sm">
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/10 backdrop-blur-sm">
                            <span className="text-gray-400 block">Stamp Duty (Male)</span>
                            <span className="text-lg font-bold text-green-400">7.0%</span>
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/10 backdrop-blur-sm">
                            <span className="text-gray-400 block">Stamp Duty (Female)</span>
                            <span className="text-lg font-bold text-emerald-400">6.0% <span className="text-[10px] text-amber-300">(Rebate up to ₹1L)</span></span>
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/10 backdrop-blur-sm">
                            <span className="text-gray-400 block">Registration Fee</span>
                            <span className="text-lg font-bold text-blue-400">1.0% <span className="text-[10px] text-gray-400">(Max ₹20k)</span></span>
                        </div>
                        <div className="bg-white/5 p-3 rounded-2xl border border-white/10 backdrop-blur-sm">
                            <span className="text-gray-400 block">Blood Relation Transfer</span>
                            <span className="text-lg font-bold text-amber-400">Flat ₹5,000</span>
                        </div>
                    </div>

                    <div className="pt-2 flex flex-wrap gap-4">
                        <a href="#calculator" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5">
                            <Calculator className="w-5 h-5" /> Open Cost Calculator
                        </a>
                        <a href="#checklist" className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 backdrop-blur-sm transition-all">
                            <FileCheck className="w-5 h-5" /> Download Checklist
                        </a>
                    </div>
                </div>
            </section>

            {/* Statutory Disclaimer Box */}
            <div className="bg-amber-50/80 border-l-4 border-amber-500 rounded-2xl p-5 md:p-6 shadow-sm flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                <div className="text-xs md:text-sm text-amber-950 leading-relaxed">
                    <strong className="font-bold text-amber-900 block mb-1 text-sm md:text-base">
                        Important Official Note on Stamp Duty & Circle Rates (September 2026 Status)
                    </strong>
                    Stamp duty rates, registration fee caps, and circle rates are subject to updates by the Uttar Pradesh State Government. The details provided below reflect public notifications and official guidelines available up to September 2026 (including the landmark July 2025 Cabinet policy update for female buyers). Prior to executing your Sale Deed, always confirm exact rates on the official Uttar Pradesh Stamp & Registration Portal at <a href="https://igrsup.gov.in" target="_blank" rel="noopener noreferrer" className="underline font-bold text-amber-900 hover:text-green-700">igrsup.gov.in</a> or at your designated Sub-Registrar Office.
                </div>
            </div>

            {/* --- Section 1: Meaning & Mandatory Legal Status --- */}
            <section id="overview" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-2">Section 1</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        1. What Property Registry Means in Varanasi & Why It Is Mandatory
                    </h2>
                </div>

                <div className="grid md:grid-cols-12 gap-8 items-start">
                    <div className="md:col-span-8 space-y-4 text-gray-700 leading-relaxed text-base md:text-lg">
                        <p>
                            Whenever a plot, house, flat, or agricultural land is bought or sold in Varanasi (Kashi), the financial transaction gains legal validity only when its official <strong>Sale Deed (बैनामा / Bainama)</strong> is registered at the jurisdictional <strong>Sub-Registrar Office (SRO)</strong>. This entire legal procedure is commonly referred to as <strong>Property Registry</strong>.
                        </p>
                        <p>
                            Under <strong>Section 17 of the Registration Act, 1908</strong>, registering any transfer of immovable property above a value of ₹100 is legally compulsory in India. Carrying out a transaction on non-judicial stamp paper without registering the Sale Deed at the Sub-Registrar Office carries extreme legal risks:
                        </p>

                        <ul className="space-y-3 pt-2">
                            {[
                                { title: 'No Legal Title Proof:', desc: 'The buyer cannot legally prove ownership rights in court or against third-party claims.' },
                                { title: 'Bank Loan Rejection:', desc: 'Nationalized and private banks strictly reject home loan or property loan applications without a registered Sale Deed.' },
                                { title: 'Inadmissibility in Property Disputes:', desc: 'An unregistered Sale Deed is inadmissible as evidence of ownership in civil court litigation under Section 49 of the Registration Act.' },
                                { title: 'Blocked Land Mutation (Dakhil Kharij):', desc: 'Revenue authorities (Tehsildar / Revenue Court) will not update the government Khatauni or revenue record without a registered deed number.' }
                            ].map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3 bg-red-50/60 p-3.5 rounded-xl border border-red-100 text-sm md:text-base">
                                    <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <strong className="text-red-950 font-bold">{item.title} </strong>
                                        <span className="text-red-900">{item.desc}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <div className="bg-green-50 p-5 rounded-2xl border border-green-200 mt-4 text-sm md:text-base text-green-950">
                            <strong className="font-bold text-green-900 flex items-center gap-2 mb-1">
                                <Shield className="w-5 h-5 text-green-600" /> Essential Distinction:
                            </strong>
                            Property Registry proves that a legal transaction took place and was officially recorded. Full, flawless legal ownership is confirmed by verifying the complete chain of past title deeds, Encumbrance Certificate (EC), VDA approval, and revenue Khatauni records.
                        </div>
                    </div>

                    <div className="md:col-span-4 space-y-4">
                        <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-900 to-green-950 text-white rounded-3xl">
                            <CardHeader>
                                <CardTitle className="text-xl font-bold flex items-center gap-2">
                                    <Scale className="w-5 h-5 text-green-400" /> Key Legal Enactments
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4 text-sm text-gray-300">
                                <div>
                                    <span className="font-bold text-white block">Registration Act, 1908 (Section 17 & 49)</span>
                                    <p className="text-xs text-gray-400 mt-0.5">Mandates compulsory registration of immovable property deeds.</p>
                                </div>
                                <div className="border-t border-white/10 pt-3">
                                    <span className="font-bold text-white block">Indian Stamp Act, 1899 (Section 47A)</span>
                                    <p className="text-xs text-gray-400 mt-0.5">Empowers Collector/Sub-Registrar to penalize undervaluation below Circle Rate.</p>
                                </div>
                                <div className="border-t border-white/10 pt-3">
                                    <span className="font-bold text-white block">UP Revenue Code, 2006</span>
                                    <p className="text-xs text-gray-400 mt-0.5">Governs post-registry Khatauni land mutation (Dakhil Kharij).</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* --- Section 2: Administrative Structure (3 Tehsils & SROs) --- */}
            <section id="tehsils" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-2">Section 2</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        2. Administrative Structure of Varanasi: 3 Tehsils & Sub-Registrar Offices
                    </h2>
                </div>

                <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                    Many online property portals mistakenly list Varanasi as having 4 tehsils. According to official records from the District Administration of Varanasi (<a href="https://varanasi.nic.in" target="_blank" rel="noopener noreferrer" className="text-green-700 underline font-semibold">varanasi.nic.in</a>), Varanasi district is administrative divided into <strong>three official Tehsils</strong>:
                </p>

                {/* Tehsil Table */}
                <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
                    <table className="w-full text-left border-collapse text-sm md:text-base">
                        <thead>
                            <tr className="bg-gray-900 text-white">
                                <th className="p-4 font-bold">Tehsil Name</th>
                                <th className="p-4 font-bold">Key Localities Covered</th>
                                <th className="p-4 font-bold">Designated Sub-Registrar Office</th>
                                <th className="p-4 font-bold">Administrative Head</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 font-medium">
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">
                                    Tehsil Sadar (सदर)
                                </td>
                                <td className="p-4 text-gray-700">
                                    Sigra, Bhelupur, Cantt, Shivpur, Sarnath, Paharia, Maldahiya, Godaulia, Lanka, Durgakund, Sundarpur, Mahmoorganj, Pandeypur
                                </td>
                                <td className="p-4 text-green-800 font-bold">
                                    SRO Sadar I & II (Collectrate Campus, Kacheri, Varanasi)
                                </td>
                                <td className="p-4 text-gray-600">SDM Sadar / Tehsildar Sadar</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">
                                    Tehsil Pindra (पिंडरा)
                                </td>
                                <td className="p-4 text-gray-700">
                                    Babatpur Airport Belts, Phoolpur, Harhua, Cholapur, Pindra Rural & VDA Expansion Zones
                                </td>
                                <td className="p-4 text-green-800 font-bold">
                                    SRO Pindra (Pindra Tehsil Campus, Airport Road)
                                </td>
                                <td className="p-4 text-gray-600">SDM Pindra / Tehsildar Pindra</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">
                                    Tehsil Rajatalab (राजातालाब)
                                </td>
                                <td className="p-4 text-gray-700">
                                    Rohania, GT Road Corridor, Lohta, Manduadih, Dafi, Gangapur, Mohan Serai
                                </td>
                                <td className="p-4 text-green-800 font-bold">
                                    SRO Rajatalab (Rajatalab Tehsil Campus, GT Road)
                                </td>
                                <td className="p-4 text-gray-600">SDM Rajatalab / Tehsildar Rajatalab</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* SRO Finder & Directory */}
                <div className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-gray-200 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                <Building2 className="w-6 h-6 text-green-600" /> Varanasi Sub-Registrar Offices (SRO) Directory
                            </h3>
                            <p className="text-sm text-gray-600">Search your locality or SRO to get office addresses and jurisdiction boundaries.</p>
                        </div>
                        <div className="relative w-full md:w-72">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input
                                type="text"
                                placeholder="Search area (e.g. Sigra, Pindra)..."
                                value={sroSearch}
                                onChange={(e) => setSroSearch(e.target.value)}
                                className="pl-9 bg-white rounded-xl text-sm"
                            />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {filteredSros.map((sro) => (
                            <Card key={sro.id} className="border border-gray-200 shadow-sm bg-white rounded-2xl hover:shadow-md transition-shadow">
                                <CardHeader className="pb-3 border-b border-gray-100">
                                    <Badge className="bg-green-100 text-green-800 text-[10px] uppercase w-fit mb-1">{sro.badge}</Badge>
                                    <CardTitle className="text-base font-bold text-gray-900">{sro.name}</CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 space-y-3 text-xs md:text-sm text-gray-600">
                                    <div>
                                        <strong className="text-gray-900 block font-semibold flex items-center gap-1">
                                            <MapPin className="w-3.5 h-3.5 text-green-600" /> Location Address:
                                        </strong>
                                        <p className="mt-0.5">{sro.location}</p>
                                    </div>
                                    <div>
                                        <strong className="text-gray-900 block font-semibold">Jurisdiction:</strong>
                                        <p className="mt-0.5 text-gray-700">{sro.jurisdiction}</p>
                                    </div>
                                    <div className="border-t pt-2 flex justify-between text-gray-500">
                                        <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {sro.timings}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-gray-200 text-xs md:text-sm text-gray-700 flex items-center justify-between">
                        <span className="flex items-center gap-2">
                            <Info className="w-4 h-4 text-green-600 flex-shrink-0" />
                            <strong>Pro Tip:</strong> When you enter your plot's Gata/Khasra number or Mohalla on the IGRSUP portal during online booking, the system automatically assigns your correct SRO office.
                        </span>
                        <a href="https://igrsup.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 font-bold hover:underline flex items-center gap-1">
                            IGRSUP Portal <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                    </div>
                </div>
            </section>

            {/* --- Section 3: Varanasi Circle Rate 2026 --- */}
            <section id="circle-rates" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-2">Section 3</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        3. Varanasi Circle Rate (2026 Evaluation) & Market Rate Analysis
                    </h2>
                </div>

                <div className="space-y-4 text-gray-700 leading-relaxed text-base md:text-lg">
                    <p>
                        The <strong>Circle Rate (सर्किल रेट / Valuation Rate)</strong> is the minimum benchmark price fixed by the UP District Collector below which no property registration is permitted under <strong>Section 47A of the UP Stamp Act</strong>. Even if your actual deal value is lower, stamp duty will strictly be charged on the official Circle Rate (or actual agreement value, whichever is higher).
                    </p>

                    <div className="bg-amber-50 p-5 rounded-2xl border border-amber-200 text-sm md:text-base text-amber-950 space-y-2">
                        <strong className="font-bold text-amber-900 block text-base">
                            Income Tax Risk on Under-Valuation (Section 50C & Section 56(2)(x)):
                        </strong>
                        In high-demand Varanasi belts like Sigra, Lanka, or Babatpur Highway, actual market rates are often 1.5x to 3x higher than circle rates. Under Section 50C of the Income Tax Act (for seller capital gains) and Section 56(2)(x) (for buyer tax on undervalued purchases), registering below government evaluation creates severe income tax penalties and audit notices.
                    </div>
                </div>

                {/* Indicative Rate Table */}
                <div className="space-y-3">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-green-600" /> Indicative Residential Circle Rates by Varanasi Belt (2026)
                    </h3>
                    <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
                        <table className="w-full text-left border-collapse text-sm md:text-base">
                            <thead>
                                <tr className="bg-green-900 text-white">
                                    <th className="p-4 font-bold">Zone / Area Belt</th>
                                    <th className="p-4 font-bold">Representative Localities</th>
                                    <th className="p-4 font-bold">Estimated Circle Rate Range (₹/sq.m)</th>
                                    <th className="p-4 font-bold">Market Demand Rating</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 font-medium">
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Central Varanasi</td>
                                    <td className="p-4 text-gray-700">Sigra, Bhelupur, Godaulia, Cantt, Nadesar</td>
                                    <td className="p-4 text-green-800 font-bold">₹35,000 – ₹95,000 / sq.m</td>
                                    <td className="p-4"><Badge className="bg-red-100 text-red-800">Highest (Commercial/Heritage)</Badge></td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">South Varanasi</td>
                                    <td className="p-4 text-gray-700">Lanka, Sundarpur, Durgakund, Nagwa, BHU Corridor</td>
                                    <td className="p-4 text-green-800 font-bold">₹25,000 – ₹70,000 / sq.m</td>
                                    <td className="p-4"><Badge className="bg-orange-100 text-orange-800">High Rental Demand</Badge></td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">North Varanasi</td>
                                    <td className="p-4 text-gray-700">Shivpur, Paharia, Sarnath, Pandeypur, Ring Road</td>
                                    <td className="p-4 text-green-800 font-bold">₹18,000 – ₹42,000 / sq.m</td>
                                    <td className="p-4"><Badge className="bg-green-100 text-green-800">Rapid Development</Badge></td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">West Varanasi</td>
                                    <td className="p-4 text-gray-700">Rohania, Rajatalab, Lohta, Manduadih, GT Road</td>
                                    <td className="p-4 text-green-800 font-bold">₹8,000 – ₹28,000 / sq.m</td>
                                    <td className="p-4"><Badge className="bg-blue-100 text-blue-800">Affordable / NH-2 Corridor</Badge></td>
                                </tr>
                                <tr className="hover:bg-gray-50">
                                    <td className="p-4 font-bold text-gray-900">Pindra & Airport Belt</td>
                                    <td className="p-4 text-gray-700">Babatpur Airport Road, Phoolpur, Harhua, VDA Zone</td>
                                    <td className="p-4 text-green-800 font-bold">₹9,000 – ₹22,000 / sq.m</td>
                                    <td className="p-4"><Badge className="bg-emerald-100 text-emerald-800">High Investment Growth</Badge></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* How to Check Official PDF */}
                <Card className="border-0 shadow-md bg-white rounded-2xl p-6 space-y-3 border-l-4 border-green-600">
                    <h4 className="font-bold text-gray-900 text-base md:text-lg flex items-center gap-2">
                        <Download className="w-5 h-5 text-green-600" /> How to Download Official Varanasi Circle Rate PDF (IGRSUP)
                    </h4>
                    <ol className="list-decimal list-inside space-y-2 text-sm md:text-base text-gray-700 font-medium">
                        <td>Visit the official portal at <a href="https://igrsup.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 underline font-bold">igrsup.gov.in</a>.</td>
                        <td>Click on the <strong>"मूल्यांकन सूची" (Evaluation List)</strong> section on the homepage.</td>
                        <td>Select District <strong>"Varanasi"</strong> and choose your relevant Tehsil (Sadar, Pindra, or Rajatalab).</td>
                        <td>Enter your specific Mohalla / Village / Khasra number to download the exact PDF rate sheet.</td>
                    </ol>
                </Card>
            </section>

            {/* --- Section 4: Stamp Duty & Registration Fees 2026 --- */}
            <section id="stamp-duty" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-2">Section 4</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        4. Varanasi Stamp Duty & Registration Fee Structure (2026 Updated Rates)
                    </h2>
                </div>

                {/* Rate Table */}
                <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
                    <table className="w-full text-left border-collapse text-sm md:text-base">
                        <thead>
                            <tr className="bg-slate-900 text-white">
                                <th className="p-4 font-bold">Buyer Category</th>
                                <th className="p-4 font-bold">Stamp Duty Rate</th>
                                <th className="p-4 font-bold">Registration Fee</th>
                                <th className="p-4 font-bold">Total Govt Overhead Cost</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 font-medium">
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">Male Buyer (Sole Owner)</td>
                                <td className="p-4 text-green-800 font-bold">7.0%</td>
                                <td className="p-4 text-blue-800 font-bold">1.0% (Max ₹20,000)</td>
                                <td className="p-4 text-gray-900 font-extrabold">≈ 8.0%</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">Female Buyer (Sole Owner)</td>
                                <td className="p-4 text-green-800 font-bold">6.0% <span className="text-xs font-normal text-amber-700 block">(1% Rebate up to ₹1 Cr property value)</span></td>
                                <td className="p-4 text-blue-800 font-bold">1.0% (Max ₹20,000)</td>
                                <td className="p-4 text-gray-900 font-extrabold">≈ 7.0%</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">Joint Male + Female Buyers</td>
                                <td className="p-4 text-green-800 font-bold">6.5%</td>
                                <td className="p-4 text-blue-800 font-bold">1.0% (Max ₹20,000)</td>
                                <td className="p-4 text-gray-900 font-extrabold">≈ 7.5%</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">Joint Male + Male Buyers</td>
                                <td className="p-4 text-green-800 font-bold">7.0%</td>
                                <td className="p-4 text-blue-800 font-bold">1.0% (Max ₹20,000)</td>
                                <td className="p-4 text-gray-900 font-extrabold">≈ 8.0%</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">Joint Female + Female Buyers</td>
                                <td className="p-4 text-green-800 font-bold">6.0%</td>
                                <td className="p-4 text-blue-800 font-bold">1.0% (Max ₹20,000)</td>
                                <td className="p-4 text-gray-900 font-extrabold">≈ 7.0%</td>
                            </tr>
                            <tr className="bg-green-50/70 hover:bg-green-100/60">
                                <td className="p-4 font-bold text-green-950">Blood Relation Transfer (Gift Deed/Partition)</td>
                                <td className="p-4 text-green-900 font-bold">Flat ₹5,000</td>
                                <td className="p-4 text-blue-900 font-bold">1% (Max ₹10,000)</td>
                                <td className="p-4 text-green-950 font-extrabold">Flat ₹5,000 + Proc Fee</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Major Cabinet Policy Update Highlight */}
                <div className="bg-gradient-to-r from-emerald-900 to-green-900 text-white rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
                    <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1 rounded-full text-xs font-bold uppercase">
                        <Sparkles className="h-3.5 w-3.5" /> Major Policy Update (July 2025 Cabinet Decision)
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold">
                        1% Stamp Duty Discount Extended for Female Buyers up to ₹1 Crore!
                    </h3>
                    <p className="text-gray-200 text-sm md:text-base leading-relaxed">
                        In a historic cabinet decision chaired by Chief Minister Yogi Adityanath on July 22, 2025, Uttar Pradesh extended the 1% stamp duty concession for female buyers from the old ₹10 Lakh cap to properties valued up to <strong>₹1 Crore (₹10,000,000)</strong>. This increases the maximum stamp duty savings for women from ₹10,000 to <strong>₹1,00,000 (₹1 Lakh)</strong>!
                    </p>
                    <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm text-xs md:text-sm text-green-100 flex items-start gap-3">
                        <Info className="w-5 h-5 text-green-300 flex-shrink-0 mt-0.5" />
                        <div>
                            <strong>Co-Ownership Benefit:</strong> Married couples registering property jointly with the wife as primary co-owner can leverage joint concession rates (6.5%), ensuring both co-ownership legal security and substantial stamp duty savings.
                        </div>
                    </div>
                </div>

                {/* Blood Relation Scheme */}
                <Card className="border border-green-200 shadow-sm bg-green-50/50 rounded-2xl p-6 space-y-2">
                    <h4 className="font-bold text-green-950 text-base md:text-lg flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-green-700" /> Family & Blood Relation Property Transfer Scheme
                    </h4>
                    <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                        Under UP government notifications, property transfers between close blood relatives (parents, spouse, son, daughter, brother, sister, grandson, granddaughter) via Gift Deed or Family Partition incur a <strong>flat stamp duty of ₹5,000</strong> instead of the standard 6–7% valuation rates. This scheme offers immense financial relief for ancestral property distribution in Varanasi.
                    </p>
                </Card>
            </section>

            {/* --- INTERACTIVE CALCULATOR SECTION --- */}
            <section id="calculator" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-600 text-white mb-2">Interactive Tool</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        Varanasi Property Registry Cost Calculator (2026 Edition)
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base mt-1">
                        Calculate exact UP Stamp Duty, Sub-Registrar Fee, Deed Writing, and total out-of-pocket registry expenses instantly.
                    </p>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    {/* Controls */}
                    <Card className="lg:col-span-6 border-0 shadow-xl rounded-3xl bg-white overflow-hidden">
                        <CardHeader className="bg-gradient-to-r from-gray-900 to-green-950 text-white p-6">
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <Calculator className="w-5 h-5 text-green-400" /> Property Inputs
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-5">
                            {/* Property Value Input */}
                            <div>
                                <label className="block text-sm font-bold text-gray-900 mb-2">
                                    Plot / Property Valuation Amount (₹)
                                </label>
                                <div className="relative">
                                    <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <Input
                                        type="number"
                                        value={propertyValue}
                                        onChange={(e) => setPropertyValue(e.target.value)}
                                        className="pl-10 h-12 text-lg font-bold text-gray-900 rounded-xl"
                                        placeholder="e.g. 4400000"
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                    <Info className="w-3.5 h-3.5 text-green-600" /> Must be higher of Circle Rate evaluation or actual Deal Value.
                                </p>
                            </div>

                            {/* Locality Dropdown */}
                            <div>
                                <label className="block text-sm font-bold text-gray-900 mb-2">
                                    Select Area / Locality in Varanasi
                                </label>
                                <select
                                    value={selectedLocality}
                                    onChange={(e) => setSelectedLocality(e.target.value)}
                                    className="w-full h-12 px-4 rounded-xl border border-gray-200 text-gray-900 font-semibold bg-white text-sm"
                                >
                                    {popularLocalities.map((loc) => (
                                        <option key={loc.name} value={loc.name}>
                                            {loc.name} ({loc.zone})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Buyer Category Buttons */}
                            <div>
                                <label className="block text-sm font-bold text-gray-900 mb-2">
                                    Buyer Category & Ownership Type
                                </label>
                                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                                    {[
                                        { id: 'male', icon: User, label: 'Sole Male (7%)' },
                                        { id: 'female', icon: UserRound, label: 'Sole Female (6%)' },
                                        { id: 'joint_mf', icon: Users, label: 'Joint Male + Female (6.5%)' },
                                        { id: 'joint_ff', icon: Users, label: 'Joint Female + Female (6%)' },
                                        { id: 'joint_mm', icon: Users, label: 'Joint Male + Male (7%)' },
                                        { id: 'blood_relation', icon: Gift, label: 'Family Gift Deed (Flat ₹5,000)' }
                                    ].map((opt) => (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() => setBuyerCategory(opt.id)}
                                            className={`p-3 rounded-xl border text-left transition-all ${buyerCategory === opt.id
                                                    ? 'bg-green-700 text-white border-green-700 shadow-md font-bold'
                                                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                                                }`}
                                        >
                                            <span className="flex items-center gap-2"><opt.icon className="h-4 w-4 shrink-0" />{opt.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Extra Surcharges (Road Width & Corner) */}
                            <div className="border-t pt-4 space-y-3">
                                <label className="block text-sm font-bold text-gray-900">
                                    Road Width & Corner Surcharges (Optional)
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <span className="text-xs text-gray-600 block mb-1">Road Width Surcharge</span>
                                        <select
                                            value={roadWidthSurcharge}
                                            onChange={(e) => setRoadWidthSurcharge(e.target.value)}
                                            className="w-full h-10 px-3 rounded-lg border border-gray-200 text-xs font-semibold bg-white"
                                        >
                                            <option value={0}>Normal Road (&lt; 30 ft) — 0%</option>
                                            <option value={10}>Wide Road (30-60 ft) — +10%</option>
                                            <option value={20}>Main Highway (&gt; 60 ft) — +20%</option>
                                        </select>
                                    </div>
                                    <div>
                                        <span className="text-xs text-gray-600 block mb-1">Corner Plot</span>
                                        <button
                                            type="button"
                                            onClick={() => setIsCornerPlot(!isCornerPlot)}
                                            className={`w-full h-10 px-3 rounded-lg border text-xs font-bold transition-all ${isCornerPlot ? 'bg-amber-600 text-white border-amber-600' : 'bg-gray-50 text-gray-700 border-gray-200'
                                                }`}
                                        >
                                            {isCornerPlot ? <><Check className="mr-1 inline-block h-3.5 w-3.5 align-[-2px]" />Corner Plot (+10%)</> : '+ Add Corner Surcharge (+10%)'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Cost Output Card */}
                    <Card className="lg:col-span-6 border-0 shadow-2xl rounded-3xl bg-white overflow-hidden sticky top-28">
                        <CardHeader className="bg-gradient-to-r from-green-800 to-emerald-900 text-white p-6">
                            <span className="text-xs uppercase tracking-widest font-semibold text-green-200 block">
                                Estimated Total Registry Outlay — {selectedLocality}, Varanasi
                            </span>
                            <CardTitle className="text-3xl md:text-4xl font-extrabold mt-1">
                                {formatCurrency(calcResult.grandTotalCost)}
                            </CardTitle>
                            <p className="text-xs md:text-sm text-green-100 mt-1">
                                Total Registry Expenses (Government Duty + Fees)
                            </p>
                        </CardHeader>

                        <CardContent className="p-6 space-y-4">
                            <div className="space-y-3 text-sm border-b border-gray-100 pb-4">
                                <div className="flex justify-between font-semibold text-gray-900">
                                    <span>Declared Property Value:</span>
                                    <span>{formatCurrency(calcResult.baseVal)}</span>
                                </div>

                                {(roadWidthSurcharge > 0 || isCornerPlot) && (
                                    <div className="flex justify-between text-xs text-amber-700 font-medium">
                                        <span>Evaluated Surcharge Value:</span>
                                        <span>{formatCurrency(calcResult.effectiveVal)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between items-center bg-green-50 p-2.5 rounded-xl text-green-900 font-bold">
                                    <span className="flex items-center gap-1.5">
                                        <span className="w-2.5 h-2.5 rounded-full bg-green-600"></span>
                                        UP Stamp Duty ({calcResult.stampDutyRate})
                                    </span>
                                    <span>{formatCurrency(calcResult.stampDuty)}</span>
                                </div>

                                {calcResult.femaleRebate > 0 && (
                                    <div className="flex justify-between text-xs text-emerald-700 font-bold px-2">
                                        <span>Female Buyer Concession Applied:</span>
                                        <span>- {formatCurrency(calcResult.femaleRebate)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between text-gray-700">
                                    <span>Sub-Registrar Registration Fee (1% max ₹20k):</span>
                                    <span className="font-bold text-gray-900">{formatCurrency(calcResult.registrationFee)}</span>
                                </div>

                                <div className="flex justify-between text-gray-600 text-xs">
                                    <span>Notary Verification Charge:</span>
                                    <span>{formatCurrency(calcResult.notaryFee)}</span>
                                </div>

                                <div className="flex justify-between text-gray-600 text-xs">
                                    <span>Deed Writing & Advocate Draft Charge:</span>
                                    <span>{formatCurrency(calcResult.deedWritingFee)}</span>
                                </div>

                                <div className="flex justify-between text-gray-600 text-xs">
                                    <span>Biometric, Misc & Transport:</span>
                                    <span>{formatCurrency(calcResult.miscFee)}</span>
                                </div>
                            </div>

                            <div className="bg-slate-900 text-white p-4 rounded-2xl flex justify-between items-center">
                                <div>
                                    <span className="text-[10px] text-green-400 font-bold uppercase tracking-wider block">
                                        Grand Net Outlay (Property + All Registry Charges)
                                    </span>
                                    <span className="text-xl md:text-2xl font-extrabold text-white">
                                        {formatCurrency(calcResult.totalPropertyCost)}
                                    </span>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-2">
                                <Button
                                    type="button"
                                    onClick={() => window.print()}
                                    variant="outline"
                                    className="flex-1 rounded-xl h-11 border-gray-300 font-semibold text-gray-700"
                                >
                                    <Printer className="w-4 h-4 mr-2" /> Print Breakdown
                                </Button>
                                <a
                                    href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20Varanasi%20mein%20property%20registry%20aur%20verification%20ki%20help%20chahiye"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1"
                                >
                                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl h-11">
                                        Ask Expert on WhatsApp <ArrowRight className="w-4 h-4 ml-1.5" />
                                    </Button>
                                </a>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* --- Section 5: Document Checklist (Interactive Tracker) --- */}
            <section id="checklist" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-2">Section 5</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        5. Complete Document Checklist for Property Registration in Varanasi
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base mt-1">
                        Use this interactive checklist to prepare all original documents and photocopies before your Sub-Registrar appointment.
                    </p>
                </div>

                {/* Progress Bar Card */}
                <Card className="border border-green-200 bg-green-50/50 rounded-2xl p-5 space-y-3">
                    <div className="flex justify-between items-center text-sm md:text-base font-bold text-gray-900">
                        <span className="flex items-center gap-2">
                            <FileCheck className="w-5 h-5 text-green-600" /> Checklist Preparation Progress
                        </span>
                        <span className="text-green-800">{completedDocsCount} of {totalDocsCount} Checked ({progressPercent}%)</span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-green-600 transition-all duration-300 rounded-full"
                            style={{ width: `${progressPercent}%` }}
                        ></div>
                    </div>
                </Card>

                {/* Checklist Categories */}
                <div className="space-y-6">
                    {documentChecklist.map((cat, idx) => (
                        <Card key={idx} className="border border-gray-200 shadow-sm bg-white rounded-2xl overflow-hidden">
                            <CardHeader className="bg-gray-50 border-b border-gray-100 py-3.5 px-6">
                                <CardTitle className="text-base font-bold text-gray-900 flex items-center gap-2">
                                    <CheckSquare className="w-4 h-4 text-green-600" /> {cat.category}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 md:p-6 divide-y divide-gray-100">
                                {cat.items.map((item) => {
                                    const isChecked = !!checkedDocs[item.id];
                                    return (
                                        <div
                                            key={item.id}
                                            onClick={() => toggleDocCheck(item.id)}
                                            className="py-3 flex items-start gap-3.5 cursor-pointer group hover:bg-gray-50/80 px-2 rounded-xl transition-colors"
                                        >
                                            <div className="mt-0.5">
                                                {isChecked ? (
                                                    <CheckSquare className="w-5 h-5 text-green-600 flex-shrink-0" />
                                                ) : (
                                                    <Square className="w-5 h-5 text-gray-300 group-hover:text-gray-400 flex-shrink-0" />
                                                )}
                                            </div>
                                            <span className={`text-sm md:text-base ${isChecked ? 'line-through text-gray-400 font-normal' : 'text-gray-800 font-medium'}`}>
                                                {item.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </section>

            {/* --- Section 6: Step-by-Step Registration Guide --- */}
            <section id="process-steps" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-2">Section 6</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        6. Step-by-Step Property Registration Workflow in Varanasi (Online & SRO)
                    </h2>
                </div>

                <div className="relative space-y-6 before:absolute before:inset-0 before:left-6 md:before:left-8 before:w-1 before:bg-green-200">
                    {[
                        {
                            step: 1,
                            title: 'Step 1: Circle Rate Check & Property Valuation',
                            desc: 'Check the official Circle Rate of your property on igrsup.gov.in by entering District (Varanasi), Tehsil, and Khasra/Mohalla. Evaluate whether actual agreement price or circle rate is higher.'
                        },
                        {
                            step: 2,
                            title: 'Step 2: Sale Deed Drafting by Certified Advocate',
                            desc: 'Hire an experienced document writer or property advocate in Varanasi (Kacheri Collectrate or Tehsil). The draft must contain detailed property boundary coordinates (Chauhaddi), Khasra/Plot number, exact area, sale consideration, seller clear title declaration, and encumbrance-free warranty.'
                        },
                        {
                            step: 3,
                            title: 'Step 3: Online Application Creation on IGRSUP Portal',
                            desc: 'Visit igrsup.gov.in -> Property Registration -> New Applicant. Generate a secure Application Number and Password. Fill in property specifications, buyer, seller, and witness Aadhaar details.'
                        },
                        {
                            step: 4,
                            title: 'Step 4: Online e-Stamp Duty & Registration Fee Payment',
                            desc: 'The IGRSUP portal automatically calculates required stamp duty based on gender, location, and evaluation. Pay online via Net Banking, UPI, or Debit/Credit card. Receive your e-Stamp Certificate Voucher Number.'
                        },
                        {
                            step: 5,
                            title: 'Step 5: Sub-Registrar Appointment Slot Booking',
                            desc: 'Choose an available date and a strict 1-hour time slot at your designated SRO (Sadar, Pindra, or Rajatalab). Arrive 15 minutes before your slot; missed slots require re-booking.'
                        },
                        {
                            step: 6,
                            title: 'Step 6: Physical Biometric & Document Verification at SRO',
                            desc: 'All parties (Buyer, Seller, and 2 Witnesses) must appear in person before the Sub-Registrar. SRO officials physically verify original documents, capture digital finger biometrics and facial photographs, and collect signatures on the Sale Deed instrument.'
                        },
                        {
                            step: 7,
                            title: 'Step 7: Issuance of Registered Instrument Certificate & Tracking',
                            desc: 'Once approved by the Sub-Registrar, the Sale Deed is assigned a unique Registry Volume and Page Index Number. Collect your physical Registered Deed certificate. Track digital status anytime on IGRSUP using your Application Number.'
                        }
                    ].map((st) => (
                        <div key={st.step} className="relative flex items-start gap-4 md:gap-6 pl-2">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-green-600 text-white rounded-full flex items-center justify-center font-extrabold text-base md:text-lg shadow-md flex-shrink-0 z-10">
                                {st.step}
                            </div>
                            <Card className="flex-1 border border-gray-200 shadow-sm bg-white rounded-2xl p-5 md:p-6 space-y-2">
                                <h3 className="text-lg font-bold text-gray-900">{st.title}</h3>
                                <p className="text-sm md:text-base text-gray-700 leading-relaxed font-medium">{st.desc}</p>
                            </Card>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- Section 7: Timelines & Delay Penalties --- */}
            <section id="timelines" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-2">Section 7</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        7. Statutory Timelines & Delay Penalties for Registration
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <Card className="border border-gray-200 shadow-sm bg-white rounded-2xl p-6 space-y-3">
                        <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                            <Clock className="w-5 h-5 text-green-600" /> Mandatory 4-Month Execution Limit
                        </h3>
                        <p className="text-sm md:text-base text-gray-700 leading-relaxed font-medium">
                            Under <strong>Section 23 of the Registration Act, 1908</strong>, a Sale Deed must be presented for registration within <strong>4 months from the date of execution (signing)</strong>.
                        </p>
                    </Card>

                    <Card className="border border-red-200 bg-red-50/50 rounded-2xl p-6 space-y-3">
                        <h3 className="font-bold text-red-950 text-lg flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-red-600" /> Condonation Penalty for Delays
                        </h3>
                        <p className="text-sm md:text-base text-red-900 leading-relaxed font-medium">
                            If registration is delayed beyond 4 months due to unavoidable urgency, the District Registrar may condone an additional 4 months delay (under Section 25), imposing a heavy penalty up to <strong>10 times the original registration fee</strong>. Beyond 8 months, the deed cannot be accepted for registration.
                        </p>
                    </Card>
                </div>
            </section>

            {/* --- Section 8: Post-Registry Dakhil Kharij (Land Mutation) --- */}
            <section id="dakhil-kharij" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-2">Section 8</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        8. Post-Registry Land Mutation (Dakhil Kharij / नामांतरण) Guide
                    </h2>
                </div>

                <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-10 shadow-xl space-y-6">
                    <div className="space-y-2">
                        <h3 className="text-xl md:text-3xl font-extrabold text-green-400">
                            Why Property Registry is Incomplete Without Dakhil Kharij!
                        </h3>
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                            Registry certifies that a financial transaction took place between buyer and seller. <strong>Dakhil Kharij (Mutation / Namantaran)</strong> replaces the seller’s name with the buyer’s name in the official UP Revenue Khatauni records (राजस्व खतौनी).
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 pt-2 text-xs md:text-sm">
                        <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                            <span className="font-bold text-white block mb-1">Step 1: Online Application</span>
                            <span className="text-gray-300">Apply via UP Bhulekh portal (upbhulekh.gov.in) or e-District UP within 30 days of registry.</span>
                        </div>
                        <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                            <span className="font-bold text-white block mb-1">Step 2: Lekhpal Inspection</span>
                            <span className="text-gray-300">Area Lekhpal conducts physical site verification & issues public notice for objections.</span>
                        </div>
                        <div className="bg-white/10 p-4 rounded-2xl border border-white/10">
                            <span className="font-bold text-white block mb-1">Step 3: Tehsildar Order</span>
                            <span className="text-gray-300">If no objections are filed within 35 days, Tehsildar passes final Khatauni mutation order.</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Section 9: 6 Costly Mistakes to Avoid --- */}
            <section id="mistakes" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-red-100 text-red-800 hover:bg-red-100 mb-2">Section 9</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        9. 6 Common & Costly Mistakes to Avoid During Varanasi Property Registration
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        {
                            num: '01',
                            title: 'Name Spelling Mismatches',
                            desc: 'Discrepancies in name spellings across Aadhaar, PAN, and seller Khatauni cause immediate SRO application rejection.'
                        },
                        {
                            num: '02',
                            title: 'Ignoring Surcharges',
                            desc: 'Failing to include 10–20% surcharges for corner plots or wide roads leads to Stamp Duty Deficit notices under Section 47A.'
                        },
                        {
                            num: '03',
                            title: 'Arriving Late for SRO Slots',
                            desc: 'SRO 1-hour appointment slots are strictly enforced. Late arrivals result in automatic cancellation of appointment.'
                        },
                        {
                            num: '04',
                            title: 'Unprepared Witnesses',
                            desc: 'Witnesses lacking original Aadhaar cards or failing biometric identity verification stall registry on the spot.'
                        },
                        {
                            num: '05',
                            title: 'Neglecting Dakhil Kharij',
                            desc: 'Skipping revenue mutation leaves seller’s name on government Khatauni, creating future bank loan & resale hurdles.'
                        },
                        {
                            num: '06',
                            title: 'Skipping Encumbrance Checks',
                            desc: 'Registering without an Encumbrance Certificate (EC) risks acquiring land tied up in existing bank mortgages or court stays.'
                        }
                    ].map((m) => (
                        <Card key={m.num} className="border border-gray-200 shadow-sm bg-white rounded-2xl p-6 space-y-3">
                            <span className="text-2xl font-black text-red-500 block">{m.num}</span>
                            <h3 className="font-bold text-gray-900 text-base md:text-lg">{m.title}</h3>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium">{m.desc}</p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* --- Section 10: Quick Expert Tips --- */}
            <section id="pro-tips" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-2">Section 10</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        10. Expert Checklist & Summary Recommendations
                    </h2>
                </div>

                <Card className="border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 md:p-8 shadow-sm space-y-4">
                    <ul className="space-y-3 text-sm md:text-base text-gray-800 font-medium">
                        {[
                            'Verify latest 2026 circle rates directly on igrsup.gov.in before signing agreement.',
                            'Hire a certified Varanasi property advocate for Sale Deed drafting to ensure comprehensive Chauhaddi description.',
                            'Opt for Female Primary Ownership or Joint Ownership to save up to ₹1,00,000 on UP Stamp Duty.',
                            'Utilize the flat ₹5,000 stamp duty scheme for intra-family gift deeds or blood-relation ancestral partition.',
                            'Keep 2 photocopies and scanned PDF copies of all documents prepared before the SRO appointment.',
                            'Apply for revenue mutation (Dakhil Kharij) on upbhulekh.gov.in within 30 days after registry completion.'
                        ].map((tip, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                                <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                <span>{tip}</span>
                            </li>
                        ))}
                    </ul>
                </Card>
            </section>

            {/* --- Section 11: Comprehensive FAQs --- */}
            <section id="faqs" className="scroll-mt-32 space-y-6">
                <div className="border-b border-gray-200 pb-4">
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100 mb-2">Section 11</Badge>
                    <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900">
                        11. Frequently Asked Questions (FAQs) — Varanasi Property Registration
                    </h2>
                </div>

                <div className="space-y-4">
                    {[
                        {
                            q: 'Q1: Where does property registration take place in Varanasi?',
                            a: 'Property registration takes place at the jurisdictional Sub-Registrar Office (SRO) based on your plot’s Tehsil (SRO Sadar I & II at Collectrate Campus Kacheri, SRO Pindra at Pindra Tehsil, or SRO Rajatalab at Rajatalab Tehsil). The correct SRO is automatically assigned during online IGRSUP appointment booking.'
                        },
                        {
                            q: 'Q2: What is the total property registry fee structure in Varanasi for 2026?',
                            a: 'Male buyers pay 7% Stamp Duty + 1% Registration Fee (approx 8% total). Female buyers pay 6% Stamp Duty + 1% Registration Fee (approx 7% total). For female buyers, UP state grants a 1% stamp duty concession up to ₹1 Crore property value (maximum savings of ₹1,00,000).'
                        },
                        {
                            q: 'Q3: How do I book an online appointment for registry in Varanasi?',
                            a: 'Visit igrsup.gov.in, navigate to Property Registration, create an applicant account, fill in property/buyer/seller details, pay e-Stamp duty online, and select a 1-hour appointment slot at your assigned SRO.'
                        },
                        {
                            q: 'Q4: Can a property in Varanasi be registered below the Circle Rate?',
                            a: 'No. Under Section 47A of the UP Stamp Act, property registration below government Circle Rate is illegal. Stamp duty will always be levied on whichever is higher between the Circle Rate evaluation and actual deal value.'
                        },
                        {
                            q: 'Q5: What is the difference between Property Registry and Dakhil Kharij?',
                            a: 'Registry (Sale Deed) legally proves the sale transaction took place. Dakhil Kharij (Mutation) updates the government revenue record (Khatauni) with the new owner’s name. Both steps are mandatory for complete legal title.'
                        },
                        {
                            q: 'Q6: How many witnesses are required for property registry in Varanasi?',
                            a: 'At least two independent witnesses with original Aadhaar cards and valid identity proofs are mandatory. Both witnesses must appear in person at the Sub-Registrar Office for biometric and photo verification.'
                        },
                        {
                            q: 'Q7: How much time does it take to complete the registry process?',
                            a: 'At the Sub-Registrar Office, physical verification takes about 45 to 60 minutes during your booked appointment slot. Online document submission and appointment booking takes 1 to 3 days depending on slot availability.'
                        },
                        {
                            q: 'Q8: Can NRIs register property in Varanasi without being physically present?',
                            a: 'Yes. NRIs can execute a registered, notarized, and apostilled Power of Attorney (POA) nominating a representative in India to execute the Sale Deed at the Sub-Registrar Office on their behalf.'
                        },
                        {
                            q: 'Q9: What is the penalty for late registration after signing the Sale Deed?',
                            a: 'Registration must occur within 4 months of signing the Sale Deed. Delays beyond 4 months require District Registrar condonation and incur fines up to 10 times the standard registration fee.'
                        },
                        {
                            q: 'Q10: Is there a reduced stamp duty rate for property transfers between family members?',
                            a: 'Yes. Property transfers between close blood relatives (parents, spouse, children, siblings) via Gift Deed or Partition incur a flat Stamp Duty of ₹5,000 plus nominal processing fees.'
                        }
                    ].map((faq, i) => (
                        <Card key={i} className="border border-gray-200 shadow-sm bg-white rounded-2xl p-5 md:p-6 space-y-2">
                            <h3 className="font-bold text-gray-900 text-base md:text-lg flex items-start gap-2">
                                <HelpCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                                {faq.q}
                            </h3>
                            <p className="text-sm md:text-base text-gray-700 leading-relaxed font-medium pl-7">
                                {faq.a}
                            </p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* Lead Form CTA */}
            <section className="pt-6">
                <BuyerLeadForm localityName="Varanasi Property Registry" />
            </section>

            <FloatingWhatsAppCTA />
        </div>
    );
}
