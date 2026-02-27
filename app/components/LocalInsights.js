import { Navigation, Building2, TrendingUp, CheckCircle, Info } from 'lucide-react';

export default function LocalInsights({ insights, name }) {
    if (!insights || insights.length === 0) return null;

    // Use predefined icons for common insight types or default to info
    const getIcon = (type) => {
        switch (type?.toLowerCase()) {
            case 'connectivity': return <Navigation className="h-6 w-6 text-blue-500" />;
            case 'infrastructure': return <Building2 className="h-6 w-6 text-purple-500" />;
            case 'growth': return <TrendingUp className="h-6 w-6 text-emerald-500" />;
            case 'advantage': return <CheckCircle className="h-6 w-6 text-orange-500" />;
            default: return <Info className="h-6 w-6 text-blue-400" />;
        }
    };

    const getColor = (type) => {
        switch (type?.toLowerCase()) {
            case 'connectivity': return 'bg-blue-50 border-blue-100 text-blue-900';
            case 'infrastructure': return 'bg-purple-50 border-purple-100 text-purple-900';
            case 'growth': return 'bg-emerald-50 border-emerald-100 text-emerald-900';
            case 'advantage': return 'bg-orange-50 border-orange-100 text-orange-900';
            default: return 'bg-gray-50 border-gray-200 text-gray-900';
        }
    };

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
                        Why the hype around <span className="text-blue-600">{name}</span>?
                    </h2>
                    <p className="text-xl text-gray-500 font-medium">
                        Local factors driving plot demand and appreciation currently.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {insights.map((insight, i) => (
                        <div
                            key={i}
                            className={`p-8 rounded-3xl border-2 hover:-translate-y-1 transition-transform duration-300 shadow-sm hover:shadow-xl ${getColor(insight.type)}`}
                        >
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-white p-3 rounded-2xl shadow-sm">
                                    {getIcon(insight.type)}
                                </div>
                                <h3 className="text-xl font-bold">{insight.title}</h3>
                            </div>
                            <p className="text-lg opacity-80 leading-relaxed font-medium">
                                {insight.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
