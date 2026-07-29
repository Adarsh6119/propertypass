import { ShieldCheck, Award, FileSearch, Scale } from 'lucide-react';

export default function TrustBadges() {
    const trustItems = [
        {
            icon: <ShieldCheck className="h-8 w-8 text-green-600" />,
            title: "Government Records Check",
            description: "Cross-referenced with UP IGRS, Bhulekh, VDA & RERA portals."
        },
        {
            icon: <Award className="h-8 w-8 text-blue-600" />,
            title: "5-Step Legal Scan",
            description: "Detailed review of chain of deeds, khatauni, encumbrance, and court records."
        },
        {
            icon: <FileSearch className="h-8 w-8 text-purple-600" />,
            title: "Physical Site Inspection",
            description: "Ground verification to verify boundary dimensions and local layout status."
        },
        {
            icon: <Scale className="h-8 w-8 text-amber-600" />,
            title: "Independent Legal Assessment",
            description: "Unbiased reports directly protecting buyer interests without broker bias."
        }
    ];

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Why PropertyPass Verification?</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto italic">"Empowering Varanasi property buyers with complete legal clarity before paying token money."</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {trustItems.map((item, index) => (
                        <div key={index} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 transition-hover hover:shadow-lg">
                            <div className="mb-4">{item.icon}</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                            <p className="text-gray-600 text-sm">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

