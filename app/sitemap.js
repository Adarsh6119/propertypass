import { localities } from './data/localities';
import { vdaLocalities } from './data/vda-localities';
import { staticBlogPosts } from './data/blog-posts';
import { staticFeaturedProperties, getInitialProperties } from './data/properties-data';

export const revalidate = 3600;
export const dynamic = 'force-dynamic';

export default async function sitemap() {
    let dbProperties = [];
    try {
        dbProperties = await getInitialProperties();
    } catch (err) {
        console.warn('Sitemap: DB fetch failed, using static properties only:', err.message);
    }
    const propertyMap = new Map();
    [...staticFeaturedProperties, ...(dbProperties || [])].forEach(p => {
        if (p && p.id) propertyMap.set(p.id, p);
    });
    const allPropertiesList = Array.from(propertyMap.values());

    const commercialPlotRoutes = localities.map((loc) => {
        const cleanSlug = loc.slug.replace('-varanasi', '').trim();
        return {
            url: `https://propertypass.in/plots-for-sale-in-${cleanSlug}-varanasi`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        };
    });

    const localityRoutes = localities.map((loc) => ({
        url: `https://propertypass.in/plot-verification/${loc.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.9,
    }));

    const propertyInLocalityRoutes = localities.map((loc) => {
        const cleanSlug = loc.slug.replace('-varanasi', '').trim();
        return {
            url: `https://propertypass.in/property-in-${cleanSlug}-varanasi`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        };
    });

    const vdaRoutes = localities.map((loc) => {
        const cleanSlug = loc.slug.replace('-varanasi', '').trim();
        return {
            url: `https://propertypass.in/vda-approved-properties/${cleanSlug}`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        };
    });

    const budgetRoutes = [
        '10-lakh',
        '20-lakh',
        '30-lakh',
        '50-lakh',
        '1-crore'
    ].flatMap((b) => [
        {
            url: `https://propertypass.in/plots-under-${b}-varanasi`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        },
        ...(b.endsWith('-lakh') ? [{
            url: `https://propertypass.in/plots-under-${b}s-varanasi`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.9,
        }] : [])
    ]);

    const guideRoutes = [
        'circle-rate-varanasi-2026',
        'registry-cost-varanasi',
        'property-scam-varanasi',
        'fake-layout-varanasi',
        'illegal-colonies-varanasi',
        'vda-approved-plot-check',
        'up-rera-verification',
        'sale-deed-vs-agreement',
        'residential-plot-areas-varanasi'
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

    const blogRoutes = staticBlogPosts.map((post) => ({
        url: `https://propertypass.in/blog/${post.slug}`,
        lastModified: new Date(post.date || Date.now()),
        changeFrequency: 'weekly',
        priority: 0.8,
    }));

    const propertyDetailRoutes = allPropertiesList.map((prop) => ({
        url: `https://propertypass.in/property/${prop.id}`,
        lastModified: new Date(prop.createdAt || prop.created_at || Date.now()),
        changeFrequency: 'daily',
        priority: 0.9,
    }));

    return [
        { url: 'https://propertypass.in', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
        { url: 'https://propertypass.in/residential-plot-in-varanasi', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
        { url: 'https://propertypass.in/commercial-plot-in-varanasi', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
        { url: 'https://propertypass.in/vda-approved-plot-in-varanasi', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
        { url: 'https://propertypass.in/nagar-nigam-plots-in-varanasi', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
        { url: 'https://propertypass.in/invest-in-land-in-varanasi', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
        { url: 'https://propertypass.in/registry-process-in-varanasi', lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
        { url: 'https://propertypass.in/varanasi-property-verification', lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
        { url: 'https://propertypass.in/verified-properties-under-50-lakh-varanasi', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
        { url: 'https://propertypass.in/vda-approved-hub', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
        { url: 'https://propertypass.in/add-property', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
        { url: 'https://propertypass.in/blog', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
        { url: 'https://propertypass.in/privacy', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
        { url: 'https://propertypass.in/terms', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
        ...commercialPlotRoutes,
        ...propertyInLocalityRoutes,
        ...budgetRoutes,
        ...toolRoutes,
        ...blogRoutes,
        ...propertyDetailRoutes,
        ...guideRoutes,
        ...colonyCircleRateRoutes,
        ...vdaRoutes,
        ...localityRoutes,
    ];
}
