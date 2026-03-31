import { ShieldCheck, Award, Users, Scale } from 'lucide-react';

export default function TrustBadges() {
    const trustItems = [
        {
            icon: <ShieldCheck className="h-8 w-8 text-green-600" />,
            title: "Government Verified",
            description: "Cross-referenced with VDA & RERA databases for 100% authenticity."
        },
        {
            icon: <Award className="h-8 w-8 text-blue-600" />,
            title: "20+ Point Legal Check",
            description: "Our legal experts review chain of deeds, khata, and hidden litigations."
        },
        {
            icon: <Users className="h-8 w-8 text-purple-600" />,
            title: "Trusted by 500+ Buyers",
            description: "Helping Varanasi families secure their dream plots since 2024."
        },
        {
            icon: <Scale className="h-8 w-8 text-amber-600" />,
            title: "Fair Market Pricing",
            description: "No hidden costs or agent manipulation. Get the real deal directly."
        }
    ];

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Why PropertyPass Verification?</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto italic">"In a city where 65% of civil cases are property disputes, we are your shield against fraud."</p>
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
