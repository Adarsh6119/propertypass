import { localities } from './data/localities';
import { vdaLocalities } from './data/vda-localities';
import { staticBlogPosts } from './data/blog-posts';
import { staticFeaturedProperties, getInitialProperties } from './data/properties-data';

export const revalidate = 3600;
export const dynamic = 'force-dynamic';

const BASE = 'https://propertypass.in';

// lastModified is only sent where we actually know the date (blog posts and
// listings). Stamping every URL with "now" on every request teaches Google to
// ignore the field for the whole site.
function entry(path, changeFrequency, priority, lastModified) {
    const item = { url: `${BASE}${path}`, changeFrequency, priority };
    if (lastModified && !Number.isNaN(lastModified.getTime())) item.lastModified = lastModified;
    return item;
}

function toDate(value) {
    return value ? new Date(value) : null;
}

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

    const cleanSlugs = localities.map(loc => loc.slug.replace('-varanasi', '').trim()).filter(Boolean);

    const staticRoutes = [
        entry('', 'daily', 1),
        entry('/residential-plot-in-varanasi', 'daily', 1),
        entry('/commercial-plot-in-varanasi', 'daily', 1),
        entry('/vda-approved-plot-in-varanasi', 'daily', 1),
        entry('/nagar-nigam-plots-in-varanasi', 'daily', 1),
        entry('/invest-in-land-in-varanasi', 'weekly', 1),
        entry('/registry-process-in-varanasi', 'weekly', 1),
        entry('/varanasi-property-verification', 'weekly', 1),
        entry('/verified-properties-under-50-lakh-varanasi', 'weekly', 0.9),
        entry('/vda-approved-hub', 'weekly', 0.9),
        entry('/blog', 'weekly', 0.8),
        entry('/for-agents', 'monthly', 0.7),
        entry('/about', 'monthly', 0.6),
        entry('/contact', 'monthly', 0.6),
        entry('/add-property', 'monthly', 0.5),
        entry('/privacy', 'yearly', 0.3),
        entry('/terms', 'yearly', 0.3),
    ];

    // Only the canonical spelling of each page is listed (no "-lakhs" duplicates,
    // and no /property-in-* URLs, which never existed and returned 404).
    const budgetRoutes = ['10-lakh', '20-lakh', '30-lakh', '50-lakh', '1-crore']
        .map(b => entry(`/plots-under-${b}-varanasi`, 'daily', 0.9));

    const toolRoutes = ['stamp-duty-calculator', 'circle-rate-finder', 'document-checklist']
        .map(slug => entry(`/tools/${slug}`, 'weekly', 0.9));

    const guideRoutes = [
        'circle-rate-varanasi-2026',
        'registry-cost-varanasi',
        'property-scam-varanasi',
        'fake-layout-varanasi',
        'illegal-colonies-varanasi',
        'vda-approved-plot-check',
        'up-rera-verification',
        'sale-deed-vs-agreement',
        'residential-plot-areas-varanasi',
    ].map(slug => entry(`/guides/${slug}`, 'monthly', 0.8));

    const blogRoutes = staticBlogPosts.map(post =>
        entry(`/blog/${post.slug}`, 'weekly', 0.8, toDate(post.updated_at || post.published_at || post.created_at || post.date)));

    const propertyDetailRoutes = Array.from(propertyMap.values()).map(prop =>
        entry(`/property/${prop.id}`, 'daily', 0.9, toDate(prop.updated_at || prop.createdAt || prop.created_at)));

    const plotsForSaleRoutes = cleanSlugs.map(slug => entry(`/plots-for-sale-in-${slug}-varanasi`, 'weekly', 0.7));
    const circleRateRoutes = localities.map(loc =>
        entry(`/guides/circle-rate-${loc.name.toLowerCase().replace(/\s+/g, '-')}`, 'weekly', 0.7));
    const vdaRoutes = [...new Set([...Object.keys(vdaLocalities), ...cleanSlugs])]
        .map(slug => entry(`/vda-approved-properties/${slug}`, 'weekly', 0.7));
    const plotVerificationRoutes = localities.map(loc => entry(`/plot-verification/${loc.slug}`, 'weekly', 0.7));

    const all = [
        ...staticRoutes,
        ...budgetRoutes,
        ...toolRoutes,
        ...guideRoutes,
        ...blogRoutes,
        ...propertyDetailRoutes,
        ...plotsForSaleRoutes,
        ...circleRateRoutes,
        ...vdaRoutes,
        ...plotVerificationRoutes,
    ];

    // Guard against the same URL being emitted twice.
    const seen = new Set();
    return all.filter(item => (seen.has(item.url) ? false : seen.add(item.url)));
}
