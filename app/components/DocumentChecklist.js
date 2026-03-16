import { FileText, FileSearch, Home, ShieldCheck, MapPin, CheckCircle } from 'lucide-react';

export default function DocumentChecklist({ localityName }) {
    const checklist = [
        {
            title: "1. Sale Deed / Registry",
            desc: "We verify the original registered sale deed on the UP Bhulekh & IGRS portal. We check previous owners (minimum 30 years chain), stamp duty paid, and witness signatures.",
            icon: <FileText className="h-6 w-6" />,
            tag: "Verification",
            link: "https://igrsup.gov.in",
            linkLabel: "Verify on IGRS UP →"
        },
        {
            title: "2. Encumbrance Certificate",
            desc: "Most important document. We pull fresh EC (last 30 years) from the registration department and confirm no loans, disputes, or court cases on the plot.",
            icon: <FileSearch className="h-6 w-6" />,
            tag: "Legal Check",
            link: "https://igrsup.gov.in",
            linkLabel: "Check on IGRS UP →"
        },
        {
            title: "3. Khatauni + Tax Receipt",
            desc: "We cross-check names in revenue records and ensure all property taxes are paid till date to the Varanasi Municipal Corporation / VDA.",
            icon: <Home className="h-6 w-6" />,
            tag: "Revenue",
            link: "https://upbhulekh.gov.in",
            linkLabel: "Check on UP Bhulekh →"
        },
        {
            title: "4. RERA Registration",
            desc: "For plotted developments, we verify the project RERA number on the UP-RERA website to ensure the layout is legally approved.",
            icon: <ShieldCheck className="h-6 w-6" />,
            tag: "RERA",
            link: "https://uprera.gov.in",
            linkLabel: "Verify on UP RERA →"
        },
        {
            title: "5. Mutation & Site Visit",
            desc: "Final physical verification + demarcation check on standard grounds. We ensure the plot matches the papers 100%.",
            icon: <MapPin className="h-6 w-6" />,
            tag: "Physical",
            link: "https://nagarnigamvaranasi.com",
            linkLabel: "Varanasi Municipal Corporation →"
        }
    ];

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6">Our 5-Document Verification Checklist</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">We don't just "look" at documents. We verify them at the source for {localityName} plots.</p>
                </div>

                <div className="space-y-6">
                    {checklist.map((item, index) => (
                        <div key={index} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col md:flex-row gap-8 items-start hover:shadow-xl transition-all group">
                            <div className="bg-orange-600 text-white p-4 rounded-2xl shadow-lg group-hover:scale-110 transition-transform flex-shrink-0">
                                {item.icon}
                            </div>
                            <div className="flex-grow">
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="text-xl md:text-2xl font-bold text-gray-900">{item.title}</h3>
                                    <span className="bg-gray-100 text-gray-500 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">{item.tag}</span>
                                </div>
                                <p className="text-gray-600 text-lg leading-relaxed">{item.desc}</p>
                                {item.link && (
                                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-sm font-semibold text-orange-600 hover:text-orange-700 hover:underline transition-colors">
                                        {item.linkLabel}
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-lg font-bold bg-yellow-100 text-yellow-800 p-8 rounded-[2rem] border-2 border-yellow-200 inline-block w-full">
                        <CheckCircle className="inline-block h-6 w-6 mr-2 mb-1" />
                        After all 5 documents clear, we issue a QR code sticker that you can put on the plot. Future buyers will instantly know it is safe.
                    </p>
                </div>
            </div>
        </section>
    )
}
