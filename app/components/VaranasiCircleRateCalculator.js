'use client';

import React, { useState } from 'react';
import { Calculator, RefreshCw, CheckCircle2, ShieldAlert, Sparkles, ArrowRight, Info, Copy, Check } from 'lucide-react';
import { trackAndOpenWhatsApp } from '@/app/components/WhatsAppTracker';

const LOCALITY_PRESETS = [
    { name: 'Sigra / Bhelupur (Central)', rate: 45000, type: 'residential' },
    { name: 'Lanka / Sunderpur (BHU Belt)', rate: 35000, type: 'residential' },
    { name: 'Shivpur / Paharia (North)', rate: 22000, type: 'residential' },
    { name: 'Babatpur (Airport Road)', rate: 25000, type: 'residential' },
    { name: 'Rohania / Rajatalab (West)', rate: 18000, type: 'residential' },
    { name: 'Sarnath (Heritage Zone)', rate: 24000, type: 'residential' },
    { name: 'Ramnagar / Samne Ghat', rate: 20000, type: 'residential' },
    { name: 'Ring Road Phase-2 Hub', rate: 28000, type: 'residential' },
    { name: 'Sigra Commercial Main Road', rate: 85000, type: 'commercial' },
    { name: 'Custom Rate', rate: 0, type: 'custom' },
];

export default function VaranasiCircleRateCalculator() {
    const [activeTab, setActiveTab] = useState('calculator');

    // Calculator State
    const [selectedPreset, setSelectedPreset] = useState(LOCALITY_PRESETS[1]);
    const [customRate, setCustomRate] = useState(35000);
    const [areaValue, setAreaValue] = useState(1360); // Default 1 Biswa
    const [areaUnit, setAreaUnit] = useState('sqft'); // sqft, sqm, biswa, bigha, gaj, dhur
    const [propertyType, setPropertyType] = useState('plot'); // plot, house, flat, commercial
    const [builtUpArea, setBuiltUpArea] = useState(1000);
    const [constructionCostPerSqm, setConstructionCostPerSqm] = useState(12000);
    const [roadWidth, setRoadWidth] = useState('normal'); // normal, wide, highway
    const [isCornerPlot, setIsCornerPlot] = useState(false);
    const [buyerGender, setBuyerGender] = useState('female'); // male, female, joint_mf, joint_ff
    const [copied, setCopied] = useState(false);

    // Unit Converter State
    const [convValue, setConvValue] = useState(1);
    const [convFromUnit, setConvFromUnit] = useState('biswa');

    // Unit factors to Square Meters
    // 1 Biswa in Varanasi = 1,360 sq.ft = 126.348 sq.m
    // 1 Bigha in Varanasi = 20 Biswa = 27,200 sq.ft = 2,526.96 sq.m
    // 1 Dhur = 1/20 Biswa = 68 sq.ft = 6.317 sq.m
    // 1 Sq.Ft = 0.092903 sq.m
    // 1 Gaj (Sq.Yd) = 9 sq.ft = 0.836127 sq.m
    const getAreaInSqm = (value, unit) => {
        const val = parseFloat(value) || 0;
        switch (unit) {
            case 'sqm':
                return val;
            case 'sqft':
                return val * 0.092903;
            case 'biswa':
                return val * 126.348;
            case 'bigha':
                return val * 2526.96;
            case 'gaj':
                return val * 0.836127;
            case 'dhur':
                return val * 6.3174;
            default:
                return val * 0.092903;
        }
    };

    const getAreaInSqft = (value, unit) => {
        const sqm = getAreaInSqm(value, unit);
        return sqm * 10.7639;
    };

    // Calculate registry valuation
    const baseRatePerSqm = selectedPreset.type === 'custom' ? parseFloat(customRate) || 0 : selectedPreset.rate;
    const landAreaSqm = getAreaInSqm(areaValue, areaUnit);
    const landAreaSqft = getAreaInSqft(areaValue, areaUnit);

    // Multipliers
    let roadMultiplier = 1.0;
    if (roadWidth === 'wide') roadMultiplier += 0.10; // +10% for >= 30ft road
    if (roadWidth === 'highway') roadMultiplier += 0.20; // +20% for NH / Highway
    if (isCornerPlot) roadMultiplier += 0.10; // +10% corner plot

    let propMultiplier = 1.0;
    if (propertyType === 'commercial') propMultiplier = 1.6; // Commercial baseline multiplier

    const effectiveRatePerSqm = baseRatePerSqm * roadMultiplier * propMultiplier;
    const landValuation = Math.round(landAreaSqm * effectiveRatePerSqm);

    let constructionValuation = 0;
    if (propertyType === 'house') {
        const builtSqm = getAreaInSqm(builtUpArea, 'sqft');
        constructionValuation = Math.round(builtSqm * parseFloat(constructionCostPerSqm));
    } else if (propertyType === 'flat') {
        // Flat circle rate is calculated on super built-up area
        constructionValuation = 0; // Included in flat rate valuation
    }

    const totalValuation = landValuation + constructionValuation;

    // Stamp duty rates in UP (Varanasi)
    // Male: 6% stamp duty + 1% reg fee = 7%
    // Female: 6% stamp duty (with up to ₹10,000 rebate if valuation <= 10 Lakhs) + 1% reg fee
    // Joint M+F: 5.5% stamp duty + 1% reg fee = 6.5%
    // Joint F+F: 5.0% stamp duty + 1% reg fee = 6.0%
    let stampDutyPercent = 6.0;
    let regFeePercent = 1.0;
    let femaleRebate = 0;

    if (buyerGender === 'male') {
        stampDutyPercent = 6.0;
    } else if (buyerGender === 'female') {
        stampDutyPercent = 6.0;
        // UP government provides 1% rebate (max ₹10,000) for female buyers on property valuation up to ₹10 Lakhs
        if (totalValuation <= 1000000) {
            femaleRebate = Math.min(10000, Math.round(totalValuation * 0.01));
        } else {
            femaleRebate = 10000; // Flat ₹10,000 max rebate in UP for female buyers
        }
    } else if (buyerGender === 'joint_mf') {
        stampDutyPercent = 5.5;
    } else if (buyerGender === 'joint_ff') {
        stampDutyPercent = 5.0;
    }

    const grossStampDuty = Math.round(totalValuation * (stampDutyPercent / 100));
    const netStampDuty = Math.max(0, grossStampDuty - femaleRebate);

    // Reg fee in UP is capped at ₹20,000 or 1%
    const calculatedRegFee = Math.round(totalValuation * (regFeePercent / 100));
    const finalRegFee = Math.min(20000, calculatedRegFee);

    const totalRegistryCost = netStampDuty + finalRegFee;

    // Unit Converter Calculations
    const convSqm = getAreaInSqm(convValue, convFromUnit);
    const convResults = {
        biswa: (convSqm / 126.348).toFixed(3),
        bigha: (convSqm / 2526.96).toFixed(4),
        sqft: (convSqm * 10.7639).toFixed(1),
        sqm: convSqm.toFixed(2),
        gaj: (convSqm / 0.836127).toFixed(1),
        dhur: (convSqm / 6.3174).toFixed(2),
    };

    const copySummary = () => {
        const text = `Varanasi Property Registry Estimate:\n- Locality Rate: ₹${baseRatePerSqm.toLocaleString('en-IN')}/sq.m\n- Land Area: ${areaValue} ${areaUnit.toUpperCase()} (${landAreaSqm.toFixed(1)} sq.m / ${landAreaSqft.toFixed(0)} sq.ft)\n- Total Govt Valuation: ₹${totalValuation.toLocaleString('en-IN')}\n- Stamp Duty (${buyerGender}): ₹${netStampDuty.toLocaleString('en-IN')}\n- Registration Fee: ₹${finalRegFee.toLocaleString('en-IN')}\n- Total Registry Cost: ₹${totalRegistryCost.toLocaleString('en-IN')}\nCalculated via PropertyPass.in`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden my-8">
            {/* Header Tabs */}
            <div className="bg-slate-900 text-white p-4 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800">
                <div>
                    <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border border-orange-500/30">
                        <Sparkles className="h-3.5 w-3.5" /> UP IGRS 2025-2026 Ready
                    </div>
                    <h3 className="text-xl md:text-2xl font-black tracking-tight text-white">
                        Varanasi Stamp Duty & Circle Rate Suite
                    </h3>
                </div>
                <div className="flex bg-slate-800/90 p-1.5 rounded-2xl border border-slate-700/60 self-start sm:self-auto">
                    <button
                        onClick={() => setActiveTab('calculator')}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'calculator' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-300 hover:text-white'}`}
                    >
                        <Calculator className="h-4 w-4" /> Registry Calculator
                    </button>
                    <button
                        onClick={() => setActiveTab('converter')}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${activeTab === 'converter' ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-300 hover:text-white'}`}
                    >
                        <RefreshCw className="h-4 w-4" /> Land Unit Converter
                    </button>
                </div>
            </div>

            {activeTab === 'calculator' ? (
                <div className="p-6 md:p-8 grid lg:grid-cols-12 gap-8">
                    {/* Controls Column */}
                    <div className="lg:col-span-7 space-y-6">
                        {/* Preset Selector */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                1. Select Varanasi Area / Preset Circle Rate
                            </label>
                            <select
                                value={LOCALITY_PRESETS.findIndex(p => p.name === selectedPreset.name)}
                                onChange={(e) => setSelectedPreset(LOCALITY_PRESETS[e.target.value])}
                                className="w-full bg-slate-50 border border-gray-300 text-gray-900 rounded-xl px-4 py-3 text-sm font-semibold focus:ring-2 focus:ring-orange-500 focus:outline-none"
                            >
                                {LOCALITY_PRESETS.map((preset, idx) => (
                                    <option key={idx} value={idx}>
                                        {preset.name} {preset.rate > 0 ? `— ₹${preset.rate.toLocaleString('en-IN')}/sq.m` : ''}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Custom Rate Input if Selected */}
                        {selectedPreset.type === 'custom' && (
                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                    Enter Base Circle Rate (₹ per sq.meter)
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-3 text-gray-500 font-bold">₹</span>
                                    <input
                                        type="number"
                                        value={customRate}
                                        onChange={(e) => setCustomRate(e.target.value)}
                                        className="w-full bg-slate-50 border border-gray-300 text-gray-900 rounded-xl pl-8 pr-4 py-3 text-sm font-bold focus:ring-2 focus:ring-orange-500 focus:outline-none"
                                        placeholder="e.g. 25000"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Property Type */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                2. Property Type
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {[
                                    { id: 'plot', label: 'Open Plot' },
                                    { id: 'house', label: 'House / Villa' },
                                    { id: 'flat', label: 'Flat / Apt' },
                                    { id: 'commercial', label: 'Commercial' },
                                ].map((type) => (
                                    <button
                                        key={type.id}
                                        type="button"
                                        onClick={() => setPropertyType(type.id)}
                                        className={`py-2.5 px-3 text-xs font-bold rounded-xl border transition-all ${propertyType === type.id ? 'bg-orange-600 text-white border-orange-600 shadow-md' : 'bg-slate-50 text-gray-700 border-gray-200 hover:bg-slate-100'}`}
                                    >
                                        {type.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Area Value & Unit */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                    3. Plot / Property Area
                                </label>
                                <input
                                    type="number"
                                    value={areaValue}
                                    onChange={(e) => setAreaValue(e.target.value)}
                                    className="w-full bg-slate-50 border border-gray-300 text-gray-900 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-orange-500 focus:outline-none"
                                    placeholder="Enter area"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                    Area Unit
                                </label>
                                <select
                                    value={areaUnit}
                                    onChange={(e) => setAreaUnit(e.target.value)}
                                    className="w-full bg-slate-50 border border-gray-300 text-gray-900 rounded-xl px-4 py-3 text-sm font-semibold focus:ring-2 focus:ring-orange-500 focus:outline-none"
                                >
                                    <option value="sqft">Square Feet (sq.ft)</option>
                                    <option value="sqm">Square Meter (sq.m)</option>
                                    <option value="biswa">Biswa (Varanasi = 1,360 sq.ft)</option>
                                    <option value="bigha">Bigha (Varanasi = 27,200 sq.ft)</option>
                                    <option value="gaj">Gaj / Sq.Yard (9 sq.ft)</option>
                                    <option value="dhur">Dhur (68 sq.ft)</option>
                                </select>
                            </div>
                        </div>

                        {/* House Construction Inputs if House selected */}
                        {propertyType === 'house' && (
                            <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl space-y-4">
                                <p className="text-xs font-bold text-orange-950 uppercase tracking-wide">
                                    Built-up House Construction Valuation (UP PWD baseline)
                                </p>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">Built-up Area (sq.ft)</label>
                                        <input
                                            type="number"
                                            value={builtUpArea}
                                            onChange={(e) => setBuiltUpArea(e.target.value)}
                                            className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-sm font-bold"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-700 mb-1">Construction Rate (₹/sq.m)</label>
                                        <input
                                            type="number"
                                            value={constructionCostPerSqm}
                                            onChange={(e) => setConstructionCostPerSqm(e.target.value)}
                                            className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-sm font-bold"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Road Width & Corner Plot Modifiers */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                    4. Abutting Road Width
                                </label>
                                <select
                                    value={roadWidth}
                                    onChange={(e) => setRoadWidth(e.target.value)}
                                    className="w-full bg-slate-50 border border-gray-300 text-gray-900 rounded-xl px-4 py-3 text-sm font-semibold focus:ring-2 focus:ring-orange-500 focus:outline-none"
                                >
                                    <option value="normal">Normal Road (&lt; 30 Feet)</option>
                                    <option value="wide">Wide Road (30 - 60 Feet) [+10%]</option>
                                    <option value="highway">NH / Main Highway (&gt; 60 Feet) [+20%]</option>
                                </select>
                            </div>
                            <div className="flex items-center">
                                <label className="flex items-center gap-3 cursor-pointer bg-slate-50 border border-gray-300 p-3.5 rounded-xl w-full">
                                    <input
                                        type="checkbox"
                                        checked={isCornerPlot}
                                        onChange={(e) => setIsCornerPlot(e.target.checked)}
                                        className="h-4 w-4 text-orange-600 rounded focus:ring-orange-500"
                                    />
                                    <span className="text-xs font-bold text-gray-800">
                                        Corner Plot (+10% surcharge)
                                    </span>
                                </label>
                            </div>
                        </div>

                        {/* Buyer Category */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                5. Buyer Ownership & Gender Category (UP Stamp Act)
                            </label>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {[
                                    { id: 'female', label: 'Female (6%)' },
                                    { id: 'male', label: 'Male (7%)' },
                                    { id: 'joint_mf', label: 'Joint M+F (6.5%)' },
                                    { id: 'joint_ff', label: 'Joint F+F (6%)' },
                                ].map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setBuyerGender(cat.id)}
                                        className={`py-2.5 px-3 text-xs font-bold rounded-xl border transition-all ${buyerGender === cat.id ? 'bg-slate-900 text-white border-slate-900 shadow-md' : 'bg-slate-50 text-gray-700 border-gray-200 hover:bg-slate-100'}`}
                                    >
                                        {cat.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Results Breakdown Column */}
                    <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900 text-white p-6 md:p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/10 rounded-full blur-2xl"></div>

                        <div className="relative z-10 space-y-6">
                            <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
                                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">Estimated Breakdown</span>
                                <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-full">FY 2025–2026</span>
                            </div>

                            {/* Key Stats */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-baseline">
                                    <span className="text-xs text-slate-400 font-medium">Applied Base Rate:</span>
                                    <span className="text-sm font-bold text-white">₹{baseRatePerSqm.toLocaleString('en-IN')} / sq.m</span>
                                </div>
                                <div className="flex justify-between items-baseline">
                                    <span className="text-xs text-slate-400 font-medium">Calculated Area:</span>
                                    <span className="text-sm font-bold text-slate-200">{landAreaSqm.toFixed(1)} sq.m ({landAreaSqft.toFixed(0)} sq.ft)</span>
                                </div>
                                <div className="flex justify-between items-baseline border-t border-slate-800 pt-3">
                                    <span className="text-xs text-slate-300 font-semibold">Minimum Govt Land Valuation:</span>
                                    <span className="text-base font-extrabold text-orange-400">₹{landValuation.toLocaleString('en-IN')}</span>
                                </div>
                                {constructionValuation > 0 && (
                                    <div className="flex justify-between items-baseline">
                                        <span className="text-xs text-slate-400 font-medium">Construction Valuation:</span>
                                        <span className="text-sm font-bold text-white">₹{constructionValuation.toLocaleString('en-IN')}</span>
                                    </div>
                                )}
                                <div className="flex justify-between items-baseline border-t border-slate-800 pt-3">
                                    <span className="text-sm font-bold text-white">Total Registry Base Value:</span>
                                    <span className="text-lg font-black text-white">₹{totalValuation.toLocaleString('en-IN')}</span>
                                </div>
                            </div>

                            {/* Stamp Duty & Reg Fee Cards */}
                            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/60 space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-300 font-semibold">Stamp Duty ({stampDutyPercent}%):</span>
                                    <span className="font-bold text-emerald-400">₹{netStampDuty.toLocaleString('en-IN')}</span>
                                </div>
                                {femaleRebate > 0 && (
                                    <div className="flex justify-between items-center text-xs text-emerald-300 bg-emerald-950/60 p-2 rounded-xl border border-emerald-800/50">
                                        <span>Female Buyer Rebate Applied:</span>
                                        <span className="font-bold">-₹{femaleRebate.toLocaleString('en-IN')}</span>
                                    </div>
                                )}
                                <div className="flex justify-between items-center text-sm border-t border-slate-700/60 pt-2">
                                    <span className="text-slate-300 font-semibold">Registration Fee (1%):</span>
                                    <span className="font-bold text-amber-400">₹{finalRegFee.toLocaleString('en-IN')}</span>
                                </div>
                            </div>

                            {/* Total Payable Box */}
                            <div className="bg-gradient-to-r from-orange-600 to-orange-500 p-5 rounded-2xl text-white shadow-xl flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-orange-100 uppercase tracking-wider font-extrabold">Total Registry Cost</p>
                                    <p className="text-2xl md:text-3xl font-black">₹{totalRegistryCost.toLocaleString('en-IN')}</p>
                                </div>
                                <CheckCircle2 className="h-8 w-8 text-orange-200 flex-shrink-0" />
                            </div>

                            <p className="text-[11px] text-slate-400 leading-relaxed italic">
                                *Note: Final valuation may vary depending on exact sub-registrar Khasra code and municipal zone.
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="relative z-10 pt-6 space-y-3">
                            <button
                                onClick={copySummary}
                                className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 border border-slate-700"
                            >
                                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                                {copied ? 'Summary Copied to Clipboard!' : 'Copy Calculation Breakdown'}
                            </button>

                            <button
                                onClick={() => {
                                    const msg = `Hi PropertyPass, mujhe apne plot ka circle rate audit karwana hai. Valuation: Rs.${totalValuation.toLocaleString('en-IN')}, Area:${areaValue} ${areaUnit.toUpperCase()} in ${selectedPreset.name}`
                                    trackAndOpenWhatsApp({
                                        sourcePage: 'Varanasi Circle Rate Calculator',
                                        message: msg,
                                        locality: selectedPreset.name,
                                        metadata: { totalValuation, areaValue, areaUnit, buyerGender }
                                    })
                                }}
                                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black transition-all shadow-lg flex items-center justify-center gap-2"
                            >
                                Get Free Legal & Khasra Audit on WhatsApp <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                /* Unit Converter Tab */
                <div className="p-6 md:p-10 max-w-3xl mx-auto space-y-8">
                    <div className="text-center max-w-xl mx-auto space-y-2">
                        <h4 className="text-xl font-bold text-gray-900">Varanasi & Purvanchal Land Unit Converter</h4>
                        <p className="text-sm text-gray-600">
                            In Varanasi, land is traditionally measured in <strong>Biswa</strong>, <strong>Bigha</strong>, or <strong>Dhur</strong>, whereas official circle rates are published in <strong>Square Meters (sq.m)</strong>.
                        </p>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-2xl border border-gray-200 grid sm:grid-cols-2 gap-4 items-center">
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                Enter Quantity
                            </label>
                            <input
                                type="number"
                                value={convValue}
                                onChange={(e) => setConvValue(e.target.value)}
                                className="w-full bg-white border border-gray-300 text-gray-900 rounded-xl px-4 py-3 text-lg font-black focus:ring-2 focus:ring-orange-500 focus:outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                Select Input Unit
                            </label>
                            <select
                                value={convFromUnit}
                                onChange={(e) => setConvFromUnit(e.target.value)}
                                className="w-full bg-white border border-gray-300 text-gray-900 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-orange-500 focus:outline-none"
                            >
                                <option value="biswa">Biswa (Varanasi standard = 1,360 sq.ft)</option>
                                <option value="bigha">Bigha (Varanasi = 20 Biswa = 27,200 sq.ft)</option>
                                <option value="sqft">Square Feet (sq.ft)</option>
                                <option value="sqm">Square Meter (sq.m)</option>
                                <option value="gaj">Gaj / Sq.Yard (9 sq.ft)</option>
                                <option value="dhur">Dhur (68 sq.ft)</option>
                            </select>
                        </div>
                    </div>

                    {/* Output Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl">
                            <p className="text-xs text-orange-800 font-bold uppercase">Biswa (Varanasi)</p>
                            <p className="text-xl font-black text-orange-950 mt-1">{convResults.biswa}</p>
                            <p className="text-[11px] text-orange-700 mt-1">1 Biswa = 1,360 sq.ft</p>
                        </div>
                        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
                            <p className="text-xs text-emerald-800 font-bold uppercase">Square Meters (sq.m)</p>
                            <p className="text-xl font-black text-emerald-950 mt-1">{convResults.sqm}</p>
                            <p className="text-[11px] text-emerald-700 mt-1">Official Circle Rate Standard</p>
                        </div>
                        <div className="p-4 bg-slate-100 border border-slate-200 rounded-2xl">
                            <p className="text-xs text-slate-700 font-bold uppercase">Square Feet (sq.ft)</p>
                            <p className="text-xl font-black text-slate-900 mt-1">{convResults.sqft}</p>
                            <p className="text-[11px] text-slate-600 mt-1">1 sq.m = 10.764 sq.ft</p>
                        </div>
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl">
                            <p className="text-xs text-blue-800 font-bold uppercase">Bigha (Kashi)</p>
                            <p className="text-xl font-black text-blue-950 mt-1">{convResults.bigha}</p>
                            <p className="text-[11px] text-blue-700 mt-1">1 Bigha = 20 Biswa</p>
                        </div>
                        <div className="p-4 bg-purple-50 border border-purple-200 rounded-2xl">
                            <p className="text-xs text-purple-800 font-bold uppercase">Gaj (Sq.Yard)</p>
                            <p className="text-xl font-black text-purple-950 mt-1">{convResults.gaj}</p>
                            <p className="text-[11px] text-purple-700 mt-1">1 Gaj = 9 sq.ft</p>
                        </div>
                        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl">
                            <p className="text-xs text-amber-800 font-bold uppercase">Dhur</p>
                            <p className="text-xl font-black text-amber-950 mt-1">{convResults.dhur}</p>
                            <p className="text-[11px] text-amber-700 mt-1">1 Biswa = 20 Dhur</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
