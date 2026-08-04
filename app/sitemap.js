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
        'registry-cost-varanasi',
        'property-scam-varanasi',
        'fake-layout-varanasi',
        'illegal-colonies-varanasi',
        'vda-approved-plot-check',
        'up-rera-verification',
        'sale-deed-vs-agreement'
    ].map((slug) => ({
        url: `https://propertypass.in/guides/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    const colonyCircleRateRoutes = localities.map((loc) => ({
        url: `https://propertypass.in/guides/circle-rate-${loc.name.toLowerCase().replace(/\s+/g, '-')}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
    }));

    const toolRoutes = [
        'stamp-duty-calculator',
        'circle-rate-finder',
        'document-checklist'
    ].map((slug) => ({
        url: `https://propertypass.in/tools/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
    }));

    const blogRoutes = [
        'property-fraud-varanasi',
        'mutation-process-varanasi',
        'encumbrance-certificate-varanasi'
    ].map((slug) => ({
        url: `https://propertypass.in/blog/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
    }));

    return [
        { url: 'https://propertypass.in', lastModified: new Date(), priority: 1 },
        { url: 'https://propertypass.in/plot-verification-varanasi', lastModified: new Date(), priority: 1 },
        { url: 'https://propertypass.in/verified-properties-under-50-lakh-varanasi', lastModified: new Date(), priority: 0.9 },
        { url: 'https://propertypass.in/vda-approved-hub', lastModified: new Date(), priority: 0.9 },
        { url: 'https://propertypass.in/blog', lastModified: new Date(), priority: 0.8 },
        ...toolRoutes,
        ...blogRoutes,
        ...guideRoutes,
        ...colonyCircleRateRoutes,
        ...vdaRoutes,
        ...localityRoutes,
    ];
}
