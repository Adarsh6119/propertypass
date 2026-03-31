import { TrendingUp, TrendingDown, Minus, IndianRupee, MapPin } from 'lucide-react';

export default function PriceTrends2026({ priceTrend, localityName }) {
    if (!priceTrend) return null;

    const { avgPrice, priceRange, trend, yearlyGrowth, popularSizes } = priceTrend;

    const getTrendIcon = (t) => {
        if (t === 'up') return <TrendingUp className="h-6 w-6 text-emerald-500" />;
        if (t === 'down') return <TrendingDown className="h-6 w-6 text-red-500" />;
        return <Minus className="h-6 w-6 text-gray-400" />;
    };

    const getTrendColor = (t) => {
        if (t === 'up') return 'text-emerald-500';
        if (t === 'down') return 'text-red-500';
        return 'text-gray-500';
    };

    return (
        <section className="py-20 bg-gray-50 border-y border-gray-100">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Current Price Trends in <span className="text-emerald-600">{localityName}</span> (March 2026)
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Real-time property value insights based on recent verified transactions and VDA master plan impacts.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Avg Price */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-emerald-100 p-2.5 rounded-xl text-emerald-700">
                                <IndianRupee className="h-5 w-5" />
                            </div>
                            <p className="font-semibold text-gray-500 text-sm uppercase tracking-wide">Avg Price / Sq.ft</p>
                        </div>
                        <p className="text-3xl font-black text-gray-900">₹{avgPrice}</p>
                    </div>

                    {/* Price Range */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-blue-100 p-2.5 rounded-xl text-blue-700">
                                <MapPin className="h-5 w-5" />
                            </div>
                            <p className="font-semibold text-gray-500 text-sm uppercase tracking-wide">Typical Range</p>
                        </div>
                        <p className="text-2xl font-bold text-gray-800">{priceRange}</p>
                        <p className="text-xs text-gray-400 mt-2">Depending on road width & facing</p>
                    </div>

                    {/* Yearly Growth */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className={`p-2.5 rounded-xl ${trend === 'up' ? 'bg-emerald-100 text-emerald-700' : trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                                {getTrendIcon(trend)}
                            </div>
                            <p className="font-semibold text-gray-500 text-sm uppercase tracking-wide">1-Year Growth</p>
                        </div>
                        <p className={`text-3xl font-black ${getTrendColor(trend)}`}>
                            {trend === 'up' ? '+' : ''}{yearlyGrowth}%
                        </p>
                    </div>

                    {/* Popular Sizes */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <p className="font-semibold text-gray-500 text-sm uppercase tracking-wide">Popular Plot Sizes</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {popularSizes?.map(size => (
                                <span key={size} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium">
                                    {size} sq.ft
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <p className="mt-8 text-center text-sm text-gray-400 italic">
                    Data from Varanasi Development Authority & local market reports (March 2026)
                </p>
            </div>
        </section>
    );
}
