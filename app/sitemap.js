import { MongoClient } from 'mongodb';
import { localities } from './data/localities';
import { vdaLocalities } from './data/vda-localities';

export default async function sitemap() {
    const baseUrl = 'https://propertypass.in';

    // 1. Static Routes
    const staticRoutes = [
        { url: `${baseUrl}`, lastModified: new Date(), priority: 1.0 },
        { url: `${baseUrl}/plot-verification-varanasi`, lastModified: new Date(), priority: 1.0 },
        { url: `${baseUrl}/verified-properties-under-50-lakh-varanasi`, lastModified: new Date(), priority: 0.9 },
        { url: `${baseUrl}/vda-approved-hub`, lastModified: new Date(), priority: 0.9 },
        { url: `${baseUrl}/blog`, lastModified: new Date(), priority: 0.8 },
    ];

    // 2. Locality Routes
    const localityRoutes = localities.map((loc) => ({
        url: `${baseUrl}/plot-verification/${loc.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.9,
    }));

    // 3. VDA Routes
    const vdaRoutes = Object.keys(vdaLocalities).map((slug) => ({
        url: `${baseUrl}/vda-approved-properties/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
    }));

    // 4. Dynamic Blog Routes
    let blogRoutes = [];
    try {
        const client = new MongoClient(process.env.MONGO_URL);
        await client.connect();
        const db = client.db(process.env.DB_NAME);
        const posts = await db.collection('blog_posts').find({ status: 'published' }).toArray();
        
        blogRoutes = posts.map(post => ({
            url: `${baseUrl}/blog/${post.slug}`,
            lastModified: new Date(post.updated_at || post.published_at || new Date()),
            changeFrequency: 'weekly',
            priority: 0.7,
        }));
        await client.close();
    } catch (e) {
        console.error("Sitemap Blog Fetch Error:", e);
    }

    return [
        ...staticRoutes,
        ...localityRoutes,
        ...vdaRoutes,
        ...blogRoutes,
    ];
}