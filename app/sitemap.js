import { localities } from './data/localities';
import { vdaLocalities } from './data/vda-localities';

export default function sitemap() {
    const localityRoutes = localities.map((loc) => ({
        url: `https://propertypass.in/plot-verification/${loc.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
    }));

    const vdaRoutes = Object.keys(vdaLocalities).map((slug) => ({
        url: `https://propertypass.in/vda-approved-properties/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    const guideRoutes = [
        'circle-rate-varanasi-2026',
        'vda-approved-plot-check',
        'up-rera-verification',
        'sale-deed-vs-agreement'
    ].map((slug) => ({
        url: `https://propertypass.in/guides/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    return [
        { url: 'https://propertypass.in', lastModified: new Date(), priority: 1 },
        { url: 'https://propertypass.in/plot-verification-varanasi', lastModified: new Date(), priority: 1 },
        { url: 'https://propertypass.in/verified-properties-under-50-lakh-varanasi', lastModified: new Date(), priority: 0.9 },
        { url: 'https://propertypass.in/vda-approved-hub', lastModified: new Date(), priority: 0.9 },
        { url: 'https://propertypass.in/blog/varanasi-s-trusted-plot-verification-service-500-plots-protected-first-verification-free', lastModified: new Date(), priority: 0.8 },
        ...guideRoutes,
        ...vdaRoutes,
        ...localityRoutes,
    ];
}
