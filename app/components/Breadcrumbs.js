import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ zone, localityName }) {
    // Generate zone anchor link ID
    const zoneId = zone ? zone.toLowerCase().replace(/\s+/g, '-') : '';

    return (
        <nav className="flex items-center text-sm text-gray-500 font-medium py-4 overflow-x-auto whitespace-nowrap hide-scrollbar">
            <Link href="/" className="hover:text-green-600 transition-colors flex items-center">
                <Home className="h-4 w-4 mr-1" />
                Home
            </Link>
            <ChevronRight className="h-4 w-4 mx-2 flex-shrink-0" />
            
            <Link href="/varanasi-property-verification" className="hover:text-green-600 transition-colors">
                Varanasi
            </Link>
            
            {zone && (
                <>
                    <ChevronRight className="h-4 w-4 mx-2 flex-shrink-0" />
                    <Link href={`/varanasi-property-verification#${zoneId}`} className="hover:text-green-600 transition-colors">
                        {zone}
                    </Link>
                </>
            )}
            
            {localityName && (
                <>
                    <ChevronRight className="h-4 w-4 mx-2 flex-shrink-0" />
                    <span className="text-gray-900 font-semibold truncate">{localityName}</span>
                </>
            )}
        </nav>
    );
}
