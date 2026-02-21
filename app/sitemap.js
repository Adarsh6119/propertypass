import { localities } from './data/localities';

export default function sitemap() {
    const localityRoutes = localities.map((loc) => ({
        url: `https://propertypass.in/plot-verification/${loc.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.9,
    }));

    return [
        { url: 'https://propertypass.in', priority: 1 },
        { url: 'https://propertypass.in/plot-verification-varanasi', priority: 1 },
        ...localityRoutes,
        // add pillar pages
    ];
}