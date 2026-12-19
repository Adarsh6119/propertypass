'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Calculator, CheckCircle2, IndianRupee, ShieldAlert, FileText,
    HelpCircle, ChevronRight, Info, ArrowRight, Printer, AlertTriangle,
    FileCheck, Scale, ExternalLink, Sparkles, Building2, MapPin, User, UserRound, Users, Gift
} from 'lucide-react';

export default function StampDutyCalculatorClient() {
    const [propertyValue, setPropertyValue] = useState(5000000); // Default ₹50 Lakhs
    const [propertyType, setPropertyType] = useState('residential'); // 'residential', 'commercial', 'agricultural'
    const [gender, setGender] = useState('female'); // 'male', 'female', 'joint', 'blood_relation'

    // Calculations according to UP Stamp & Registration Rules 2026
    const calculateFees = () => {
        const val = Number(propertyValue) || 0;
        let stampRate = 0.07;
        let isBloodRelation = false;
        let femaleDiscount = 0;

        if (gender === 'blood_relation') {
            isBloodRelation = true;
        } else if (gender === 'female') {
            // UP rebate for women: 6% if value <= 10L, or flat ₹10,000 discount (and extended up to ₹1 Cr in 2025/2026 policy)
            if (val <= 1000000) {
                stampRate = 0.06;
            } else {
                stampRate = 0.07;
                femaleDiscount = 10000;
            }
        } else if (gender === 'joint') {
            stampRate = 0.065;
        } else {
            stampRate = 0.07;
        }

        let stampDuty = 0;
        if (isBloodRelation) {
            stampDuty = 5000; // Flat ₹5,000 for family blood relation transfers
        } else {
            stampDuty = Math.max(0, Math.round(val * stampRate - femaleDiscount));
        }

        // Registration Fee in UP is 1% of property value (max capped at ₹20,000)
        const registrationFee = isBloodRelation
            ? Math.min(20000, Math.round(val * 0.01))
            : Math.min(20000, Math.round(val * 0.01));

        const advocateLegalFee = Math.round(val * 0.005); // Estimated ~0.5%
        const govtFeeTotal = stampDuty + registrationFee;
        const totalCost = val + govtFeeTotal;

        return {
            propertyValue: val,
            stampDuty,
            stampRate: isBloodRelation ? 'Flat ₹5,000' : `${((stampDuty / (val || 1)) * 100).toFixed(1)}%`,
            registrationFee,
            advocateLegalFee,
            totalCost,
            govtFeeTotal,
            isBloodRelation,
            femaleDiscount
        };
    };

    const result = calculateFees();

    const formatINR = (val) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(val);
    };

    return (
        <div className="space-y-12">
            {/* Intro Section (H1 ke baad) */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-sm space-y-4 text-gray-700 text-base md:text-lg leading-relaxed">
                <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 flex items-center gap-2">
                    <Scale className="w-6 h-6 text-green-600" />
                    Stamp Duty Kya Hoti Hai aur Ye Kyun Zaroori Hai?
                </h2>
                <p>
                    Stamp duty ek tax hai jo UP sarkar kisi bhi property sale deed (registry) par leti hai — ye Indian Stamp Act, 1899 ke tehat lagti hai jaisa ki Uttar Pradesh me apply hota hai. Iske saath registration fee alag se lagti hai, jo UP Registration Act, 1908 ki Section 17 ke tehat mandatory hai — kyunki is value se upar ki koi bhi immovable property transaction bina registration ke legally valid nahi maani jaati.
                </p>
                <p>
                    Varanasi (<Link href="/guides/circle-rate-sigra" className="text-green-700 font-bold underline hover:text-green-800">Sigra</Link>, <Link href="/guides/circle-rate-lanka" className="text-green-700 font-bold underline hover:text-green-800">Lanka</Link>, Shivpur, Babatpur, <Link href="/guides/circle-rate-rohania" className="text-green-700 font-bold underline hover:text-green-800">Rohania</Link>, Sarnath, Pindra aur 200+ localities) me plot ya makaan register karwane se pehle, ye calculator aapko exact govt charges batata hai — taaki budget planning karte waqt koi surprise na aaye. Neeche calculator me apni property ki value, buyer type aur property type daalo aur turant Stamp Duty + Registration Fee + Total Outflow dekho.
                </p>
                <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-2xl text-xs md:text-sm text-amber-950 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <strong className="font-bold text-amber-900 block mb-0.5">Yaad Rakhein:</strong>
                        Stamp duty hamesha <Link href="/guides/circle-rate-varanasi-2026" className="text-amber-950 underline font-bold">Circle Rate</Link> ya Deal Value, jo bhi zyada ho, uspar calculate hoti hai. Agar aap circle rate se kam price pe deal karte hain, tab bhi govt circle rate ke hisaab se hi duty vasool karegi.
                    </div>
                </div>
            </div>

            {/* Main Calculator Inputs & Results */}
            <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Inputs Section */}
                <div className="lg:col-span-6 space-y-6">
                    <Card className="border-0 shadow-xl rounded-3xl overflow-hidden bg-white">
                        <CardHeader className="bg-gradient-to-r from-gray-900 to-green-950 text-white p-6">
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <Calculator className="w-5 h-5 text-green-400" /> Property Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6 space-y-6">
                            {/* Property Value */}
                            <div>
                                <label className="block text-sm font-bold text-gray-900 mb-2">
                                    Property Market Value or Circle Rate (₹)
                                </label>
                                <div className="relative">
                                    <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <Input
                                        type="number"
                                        value={propertyValue}
                                        onChange={(e) => setPropertyValue(e.target.value)}
                                        className="pl-10 h-12 text-lg font-bold text-gray-900 rounded-xl"
                                        placeholder="e.g. 5000000"
                                    />
                                </div>
                                <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
                                    <Info className="w-3.5 h-3.5 text-green-600" /> Stamp duty applies on whichever is higher: <Link href="/guides/circle-rate-varanasi-2026" className="text-green-700 underline font-bold">Circle Rate</Link> or Deal Value.
                                </p>
                            </div>

                            {/* Buyer Gender / Type */}
                            <div>
                                <label className="block text-sm font-bold text-gray-900 mb-2">
                                    Buyer Type (UP Govt Concession)
                                </label>
                                <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                                    {[
                                        { id: 'male', icon: User, label: 'Male (7%)' },
                                        { id: 'female', icon: UserRound, label: 'Female (6%)' },
                                        { id: 'joint', icon: Users, label: 'Joint (6.5%)' },
                                        { id: 'blood_relation', icon: Gift, label: 'Family Gift (Flat ₹5k)' }
                                    ].map((opt) => (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() => setGender(opt.id)}
                                            className={`p-3 rounded-xl border text-left transition-all ${gender === opt.id
                                                    ? 'bg-green-700 text-white border-green-700 shadow-md font-bold'
                                                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                                                }`}
                                        >
                                            <span className="flex items-center gap-2"><opt.icon className="h-4 w-4 shrink-0" />{opt.label}</span>
                                        </button>
                                    ))}
                                </div>
                                <p className="text-[11px] text-gray-500 mt-2">
                                    * Note: Women buyers extra rebate caps and schemes are periodically revised — verify exact current caps on <a href="https://igrsup.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 underline font-semibold">igrsup.gov.in</a>.
                                </p>
                            </div>

                            {/* Property Category */}
                            <div>
                                <label className="block text-sm font-bold text-gray-900 mb-2">
                                    Property Type
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { id: 'residential', label: 'Residential Plot' },
                                        { id: 'commercial', label: 'Commercial' },
                                        { id: 'agricultural', label: 'Agricultural' }
                                    ].map((t) => (
                                        <button
                                            key={t.id}
                                            type="button"
                                            onClick={() => setPropertyType(t.id)}
                                            className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all ${propertyType === t.id
                                                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                                                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                                                }`}
                                        >
                                            {t.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Warning Box */}
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3.5">
                        <ShieldAlert className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-amber-900 leading-relaxed">
                            <strong className="block font-bold mb-1">Warning Before Registering Plot in Varanasi:</strong>
                            Bina <Link href="/vda-approved-hub" className="text-amber-950 font-bold underline">VDA masterplan alignment</Link> aur title clearance check kiye stamp duty pay mat karein. Fraudulent ya disputed plot registered nahi ho sakta, aur paid stamp duty ka refund process lamba aur uncertain hota hai.
                        </div>
                    </div>
                </div>

                {/* Result Output Card */}
                <div className="lg:col-span-6">
                    <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden bg-white sticky top-28">
                        <CardHeader className="bg-gradient-to-r from-green-800 to-emerald-900 text-white p-6">
                            <p className="text-xs uppercase tracking-wider font-semibold text-green-200 mb-1">
                                Calculation Summary (UP IGRS Norms 2026)
                            </p>
                            <CardTitle className="text-3xl md:text-4xl font-extrabold">
                                {formatINR(result.govtFeeTotal)}
                            </CardTitle>
                            <p className="text-sm text-green-100 mt-1">
                                Total Govt Charges (Stamp Duty + Registration)
                            </p>
                        </CardHeader>

                        <CardContent className="p-6 space-y-4">
                            <div className="space-y-3 border-b border-gray-100 pb-4">
                                <div className="flex justify-between items-center text-sm font-semibold text-gray-900">
                                    <span>Property Consideration Value</span>
                                    <span>{formatINR(result.propertyValue)}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-600 font-medium flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                        Stamp Duty ({result.stampRate})
                                    </span>
                                    <span className="font-bold text-green-700">{formatINR(result.stampDuty)}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-600 font-medium flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                        Registration Fee (1% max ₹20k)
                                    </span>
                                    <span className="font-bold text-blue-700">{formatINR(result.registrationFee)}</span>
                                </div>
                            </div>

                            {/* Total Cost Outflow */}
                            <div className="bg-green-50 p-4 rounded-2xl flex justify-between items-center">
                                <div>
                                    <span className="text-xs text-green-700 font-bold uppercase block">Total Net Outflow</span>
                                    <span className="text-[11px] text-gray-500">(Property Value + Stamp Duty + Registration)</span>
                                </div>
                                <span className="text-xl font-extrabold text-green-800">{formatINR(result.totalCost)}</span>
                            </div>

                            <div className="pt-2 flex flex-col sm:flex-row gap-3">
                                <Button
                                    type="button"
                                    onClick={() => window.print()}
                                    variant="outline"
                                    className="flex-1 rounded-xl h-11 border-gray-300 font-semibold text-gray-700"
                                >
                                    <Printer className="w-4 h-4 mr-2" /> Print Summary
                                </Button>
                                <Link href="/varanasi-property-verification" className="flex-1">
                                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl h-11">
                                        Verify Plot Free <ArrowRight className="w-4 h-4 ml-1.5" />
                                    </Button>
                                </Link>
                            </div>
                            <p className="text-[11px] text-center text-gray-500 pt-1">
                                Get instant 100% free legal & title clearance check on <Link href="/varanasi-property-verification" className="text-green-700 font-bold underline">Varanasi Property Verification Hub</Link>.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Section 2: Buyer-Type Comparison Table */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-sm space-y-6">
                <div>
                    <Badge className="bg-green-100 text-green-800 mb-2">Comparison Table</Badge>
                    <h2 className="text-2xl font-extrabold text-gray-900">
                        UP Stamp Duty Rate — Buyer Type ke Hisaab Se (2026)
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base mt-1">
                        Registration fee hamesha flat 1% hoti hai (capped at ₹20,000) — buyer ke gender se iska koi relation nahi. Sirf stamp duty % gender/ownership type se change hoti hai.
                    </p>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-gray-200">
                    <table className="w-full text-left border-collapse text-sm md:text-base">
                        <thead>
                            <tr className="bg-slate-900 text-white">
                                <th className="p-4 font-bold">Buyer Type</th>
                                <th className="p-4 font-bold">Stamp Duty Rate</th>
                                <th className="p-4 font-bold">Registration Fee</th>
                                <th className="p-4 font-bold">Kab Use Hota Hai</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 font-medium text-gray-700">
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">Male (Single)</td>
                                <td className="p-4 text-green-700 font-bold">7%</td>
                                <td className="p-4 text-blue-700 font-bold">1% (max ₹20,000)</td>
                                <td className="p-4">Standard rate — sabse common</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">Female (Single)</td>
                                <td className="p-4 text-green-700 font-bold">6%</td>
                                <td className="p-4 text-blue-700 font-bold">1% (max ₹20,000)</td>
                                <td className="p-4">Property wife/beti ke naam registry karwane par 1% ki chhoot</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="p-4 font-bold text-gray-900">Joint (Male + Female)</td>
                                <td className="p-4 text-green-700 font-bold">6.5%</td>
                                <td className="p-4 text-blue-700 font-bold">1% (max ₹20,000)</td>
                                <td className="p-4">Husband-wife joint ownership me part-concession milta hai</td>
                            </tr>
                            <tr className="bg-green-50/70 hover:bg-green-100/60">
                                <td className="p-4 font-bold text-green-950">Blood Relative Transfer (Gift Deed)</td>
                                <td className="p-4 text-green-900 font-bold">Flat ₹5,000 + ₹1,000 proc fee</td>
                                <td className="p-4 text-blue-900 font-bold">Capped at ₹20,000</td>
                                <td className="p-4 text-green-950 font-semibold">Parents, spouse, children, siblings, grandparents ke beech transfer</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <p className="text-xs text-gray-500 bg-gray-50 p-3 rounded-xl border border-gray-200">
                    * Note: Women buyers ke liye extra rebate caps aur schemes samay-samay par revise hote hain — exact current cap <a href="https://igrsup.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 font-bold underline">igrsup.gov.in</a> par verify karna best practice hai.
                </p>
            </div>

            {/* Section 3: Worked Examples */}
            <div className="space-y-6">
                <div>
                    <Badge className="bg-green-100 text-green-800 mb-2">Real Calculations</Badge>
                    <h2 className="text-2xl font-extrabold text-gray-900">
                        Worked Examples: Real Numbers for Varanasi Property Registry
                    </h2>
                    <p className="text-gray-600 text-sm md:text-base mt-1">
                        See exact government charges and net investment outflows for common plot budgets in Varanasi.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {/* Example 1 */}
                    <Card className="border border-gray-200 shadow-md bg-white rounded-3xl overflow-hidden">
                        <CardHeader className="bg-slate-900 text-white p-5">
                            <span className="text-xs text-green-400 font-bold uppercase tracking-wider block">Example 1</span>
                            <CardTitle className="text-xl font-extrabold">₹20 Lakh Plot (Male Buyer)</CardTitle>
                        </CardHeader>
                        <CardContent className="p-5 space-y-2 text-sm text-gray-700 font-medium">
                            <div className="flex justify-between"><span>Stamp Duty (7%):</span><span className="font-bold text-green-700">₹1,40,000</span></div>
                            <div className="flex justify-between"><span>Registration Fee (1%):</span><span className="font-bold text-blue-700">₹20,000</span></div>
                            <div className="border-t pt-2 flex justify-between font-bold text-gray-900"><span>Total Govt Charges:</span><span>₹1,60,000</span></div>
                            <div className="bg-green-50 p-3 rounded-xl flex justify-between font-extrabold text-green-900 text-base mt-2">
                                <span>Total Outflow:</span><span>₹21,60,000</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Example 2 */}
                    <Card className="border border-gray-200 shadow-md bg-white rounded-3xl overflow-hidden">
                        <CardHeader className="bg-gradient-to-r from-green-800 to-emerald-900 text-white p-5">
                            <span className="text-xs text-green-300 font-bold uppercase tracking-wider block">Example 2</span>
                            <CardTitle className="text-xl font-extrabold">₹50 Lakh Plot (Female Buyer)</CardTitle>
                        </CardHeader>
                        <CardContent className="p-5 space-y-2 text-sm text-gray-700 font-medium">
                            <div className="flex justify-between"><span>Stamp Duty (6%):</span><span className="font-bold text-green-700">₹3,00,000</span></div>
                            <div className="flex justify-between"><span>Registration Fee (1% max):</span><span className="font-bold text-blue-700">₹20,000</span></div>
                            <div className="border-t pt-2 flex justify-between font-bold text-gray-900"><span>Total Govt Charges:</span><span>₹3,20,000</span></div>
                            <div className="bg-green-50 p-3 rounded-xl flex justify-between font-extrabold text-green-900 text-base mt-2">
                                <span>Total Outflow:</span><span>₹53,20,000</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Example 3 */}
                    <Card className="border border-gray-200 shadow-md bg-white rounded-3xl overflow-hidden">
                        <CardHeader className="bg-slate-900 text-white p-5">
                            <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">Example 3</span>
                            <CardTitle className="text-xl font-extrabold">₹75 Lakh Plot (Joint Couple)</CardTitle>
                        </CardHeader>
                        <CardContent className="p-5 space-y-2 text-sm text-gray-700 font-medium">
                            <div className="flex justify-between"><span>Stamp Duty (6.5%):</span><span className="font-bold text-green-700">₹4,87,500</span></div>
                            <div className="flex justify-between"><span>Registration Fee (capped):</span><span className="font-bold text-blue-700">₹20,000</span></div>
                            <div className="border-t pt-2 flex justify-between font-bold text-gray-900"><span>Total Govt Charges:</span><span>₹5,07,500</span></div>
                            <div className="bg-green-50 p-3 rounded-xl flex justify-between font-extrabold text-green-900 text-base mt-2">
                                <span>Total Outflow:</span><span>₹80,07,500</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Section 4: Varanasi Registration Process & Documents */}
            <div className="grid lg:grid-cols-12 gap-8 items-start">
                <Card className="lg:col-span-7 border border-gray-200 shadow-sm bg-white rounded-3xl p-6 md:p-8 space-y-4">
                    <h2 className="text-xl md:text-2xl font-extrabold text-gray-900 flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-green-600" />
                        Sale Deed Registration Kaise Hoti Hai (IGRS UP ke through)
                    </h2>
                    <ol className="relative border-l border-green-200 space-y-4 ml-3 pl-6 text-sm md:text-base text-gray-700 font-medium">
                        <li>
                            <strong className="text-gray-900 block font-bold">1. Sale Deed Draft Karwao:</strong> Lawyer ya registered deed-writer se property details, buyer-seller details aur consideration value ke saath sale deed banwao.
                        </li>
                        <li>
                            <strong className="text-gray-900 block font-bold">2. E-Stamp Kharido:</strong> Calculated stamp duty value ka e-stamp online ya authorized vendor se purchase karo.
                        </li>
                        <li>
                            <strong className="text-gray-900 block font-bold">3. IGRS UP Portal Par Slot Book Karo:</strong> <a href="https://igrsup.gov.in" target="_blank" rel="noopener noreferrer" className="text-green-700 underline font-bold">igrsup.gov.in</a> par registration application file karo aur Sub-Registrar Office (SRO) ka appointment slot lo.
                        </li>
                        <li>
                            <strong className="text-gray-900 block font-bold">4. SRO Office Visit:</strong> Buyer aur seller dono original documents ke saath tay time par Sub-Registrar Office jaayein.
                        </li>
                        <li>
                            <strong className="text-gray-900 block font-bold">5. Biometric Verification:</strong> Dono parties aur 2 gawahon ki photo + biometric thumb impression li jaati hai.
                        </li>
                        <li>
                            <strong className="text-gray-900 block font-bold">6. Registered Deed Milta Hai:</strong> Verification ke baad registered sale deed issue ho jaata hai, jo aapki legal ownership proof hai.
                        </li>
                    </ol>
                </Card>

                <Card className="lg:col-span-5 border border-gray-200 shadow-sm bg-white rounded-3xl p-6 md:p-8 space-y-4">
                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                        <FileCheck className="w-5 h-5 text-green-600" />
                        Registration Ke Liye Required Documents
                    </h3>
                    <ul className="space-y-2.5 text-xs md:text-sm text-gray-700 font-medium">
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" /> Original Sale Deed / Draft Bainama</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" /> Seller ka title document (previous registry / khatauni)</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" /> Identity Proof (Aadhaar & PAN) — buyer aur seller dono ka</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" /> Passport-size photos (dono parties ki 2-2 copies)</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" /> Property tax receipt / khatauni-khasra copy</li>
                        <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" /> No Objection Certificate (NOC) (agar <Link href="/vda-approved-hub" className="text-green-700 underline font-bold">VDA layout</Link> areas me ho)</li>
                    </ul>
                </Card>
            </div>

            {/* Section 5: Extra Charges Beyond Stamp Duty */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-sm space-y-4">
                <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">
                    5. Stamp Duty Se Alag — Ye Extra Charges Bhi Yaad Rakhein
                </h2>
                <p className="text-gray-600 text-sm md:text-base">
                    Kai buyers sirf stamp duty + registration ka hisaab lagate hain aur ye miss kar dete hain:
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs md:text-sm">
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
                        <strong className="text-gray-900 block font-bold">Pasting/Processing Fee</strong>
                        <p className="text-gray-600">Deed ke saath lagne wala nominal fee (₹100–₹200 range).</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
                        <strong className="text-gray-900 block font-bold">Mutation (Dakhil-Kharij) Fee</strong>
                        <p className="text-gray-600">Registry ke baad Tehsil me naam transfer karwane ka alag charge (registration fee me included nahi hota).</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
                        <strong className="text-gray-900 block font-bold">Deed Writer / Lawyer Fee</strong>
                        <p className="text-gray-600">Sale deed draft karwane ka professional draft charge.</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-1">
                        <strong className="text-gray-900 block font-bold">Encumbrance Certificate Fee</strong>
                        <p className="text-gray-600">12–30 saal ka title history IGRS UP se nikalwane ka nominal application charge.</p>
                    </div>
                </div>
            </div>

            {/* Section 6: Income Tax Angle */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-green-950 text-white rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
                <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-300 border border-green-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase">
                    <Scale className="h-3.5 w-3.5" /> Income Tax Act Compliance
                </div>
                <h2 className="text-xl md:text-3xl font-extrabold text-white">
                    Income Tax Angle: Circle Rate Rules You Must Know
                </h2>
                <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                    <Link href="/guides/circle-rate-varanasi-2026" className="text-green-400 font-bold underline">Circle rate</Link> sirf stamp duty tak limited nahi hai — Income Tax Act me bhi iska direct impact hai:
                </p>
                <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-200">
                    <div className="bg-white/10 p-5 rounded-2xl border border-white/10 space-y-2">
                        <strong className="text-white text-base font-bold block">Section 50C (Seller Angle)</strong>
                        <p>Agar seller circle rate se kam price par property beche, to Income Tax Department capital gains circle rate ke hisaab se assess karta hai — actual sale price se nahi.</p>
                    </div>
                    <div className="bg-white/10 p-5 rounded-2xl border border-white/10 space-y-2">
                        <strong className="text-white text-base font-bold block">Section 56(2)(x) (Buyer Angle)</strong>
                        <p>Agar buyer circle rate se kam par property khareede, to circle rate aur actual price ka difference buyer ki "income from other sources" maan kar tax kiya ja sakta hai.</p>
                    </div>
                </div>
                <p className="text-xs text-green-300 font-semibold pt-1">
                    Isliye circle rate se neeche deal karna sirf risky nahi — dono parties ke liye extra tax liability create kar sakta hai.
                </p>
            </div>

            {/* Section 7: Common Mistakes */}
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-200 shadow-sm space-y-4">
                <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">
                    7. Common Mistakes Buyers Make During Registry
                </h2>
                <div className="grid md:grid-cols-3 gap-6 text-xs md:text-sm">
                    <Card className="border border-red-200 bg-red-50/50 rounded-2xl p-5 space-y-2">
                        <strong className="text-red-950 font-bold text-base block">1. Blood-relative concession miss karna</strong>
                        <p className="text-red-900 leading-relaxed font-medium">Family transfers me flat ₹5,000 wala rebate available hone ke bawajood log standard 7%/6% rate se registry karwa lete hain.</p>
                    </Card>
                    <Card className="border border-red-200 bg-red-50/50 rounded-2xl p-5 space-y-2">
                        <strong className="text-red-950 font-bold text-base block">2. Circle rate verify na karna</strong>
                        <p className="text-red-900 leading-relaxed font-medium">Locality-specific <Link href="/guides/circle-rate-varanasi-2026" className="text-red-950 underline font-bold">circle rate</Link> check kiye bina budget bana lena, jo baad me actual govt charge se mismatch ho jaata hai.</p>
                    </Card>
                    <Card className="border border-red-200 bg-red-50/50 rounded-2xl p-5 space-y-2">
                        <strong className="text-red-950 font-bold text-base block">3. Stamp duty pehle, verification baad me</strong>
                        <p className="text-red-900 leading-relaxed font-medium">Bina <Link href="/vda-approved-hub" className="text-red-950 underline font-bold">VDA masterplan alignment</Link> aur title clearance check kiye stamp duty pay kar dena. Fraudulent plot registered nahi ho sakta aur refund process mushkil hota hai.</p>
                    </Card>
                </div>
            </div>

            {/* Section 8 & 9: Expanded FAQ Section */}
            <div className="bg-white rounded-3xl p-6 md:p-10 border border-gray-200 shadow-sm space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <HelpCircle className="w-6 h-6 text-green-600" /> Frequently Asked Questions (FAQs)
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                    {[
                        {
                            q: "Varanasi mein stamp duty kitni lagti hai?",
                            a: "Uttar Pradesh (Varanasi) mein male buyers ke liye stamp duty 7% hai, female buyers ke liye 6%, aur joint (male+female) buyers ke liye 6.5% hai."
                        },
                        {
                            q: "Varanasi mein registration fee kitni hoti hai?",
                            a: "UP registration rules ke mutabiq registration fee property value ka 1% hoti hai, jiski maximum cap ₹20,000 hai."
                        },
                        {
                            q: "Blood relatives ke beech property transfer par stamp duty kitni hai?",
                            a: "Parents, spouse, children, siblings ya grandparents ke beech gift deed transfer par flat ₹5,000 stamp duty plus ₹1,000 processing fee lagta hai, aur registration fee ₹20,000 tak cap rehti hai."
                        },
                        {
                            q: "Varanasi mein stamp duty online kaise pay kar sakte hain?",
                            a: "Stamp duty igrsup.gov.in (official UP Stamps & Registration Department portal) ke through online e-stamp generate karke pay ki ja sakti hai. Payment ke baad e-stamp certificate ko IGRS portal ke Verify E-stamp module se genuine confirm bhi kiya ja sakta hai."
                        },
                        {
                            q: "Kya agricultural land par bhi same stamp duty lagti hai?",
                            a: "Haan, stamp duty ka rate (7%/6%/6.5%) property type — residential, commercial ya agricultural — sabme same rehta hai. Sirf circle rate land-use category ke hisaab se alag hoti hai. Agar agricultural plot par ghar banana hai, to Section 143/80 ke tehat land-use conversion alag se zaroori hai."
                        },
                        {
                            q: "Circle rate se kam par registry ho sakti hai kya?",
                            a: "Nahi. Registry hamesha circle rate ya actual deal value, jo bhi zyada ho, uspar hoti hai. Kam price declare karne se stamp duty kam nahi hoti — Sub-Registrar Office circle rate ke hisaab se hi minimum valuation apply karta hai."
                        },
                        {
                            q: "Registration fee bhi negotiate ho sakti hai kya?",
                            a: "Nahi, registration fee (property value ka 1%, max ₹20,000) sabhi buyers ke liye — gender ya property type se independent — fixed hai. Ye Sub-Registrar Office ko directly jaati hai."
                        },
                        {
                            q: "Kya ye calculator ka result final amount hota hai?",
                            a: "Ye calculator UP IGRS ke published norms par based hai aur ek accurate estimate deta hai. Lekin locality-specific circle rate revisions ya special scheme rebates ke chalte final amount thoda vary kar sakta hai — final confirmation ke liye Sub-Registrar Office ya IGRS UP portal check karein."
                        },
                        {
                            q: "Plot kharidne se pehle Stamp Duty kis value pe calculate hoti hai?",
                            a: "Stamp duty Circle Rate (Government minimum rate) ya actual Agreement Sale Value - dono mein se jo BADA (higher) hoga uspar calculate hoti hai."
                        }
                    ].map((faq, i) => (
                        <div key={i} className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                            <h3 className="font-bold text-gray-900 text-base">{faq.q}</h3>
                            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
