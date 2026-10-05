import { localities } from './localities.js';
import dns from 'dns';

try {
    dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (e) {
    // Ignore DNS errors if unsupported
}

const VARIED_PLOT_PHOTOS = [
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=75&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=75&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1524813686514-a57563d77965?q=75&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1592595896551-12b371d546d5?q=75&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=75&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500076656116-558758c991c1?q=75&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?q=75&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=75&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=75&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=75&w=800&auto=format&fit=crop'
];

export const staticFeaturedProperties = [];

let cachedClient = null;
let cachedDb = null;

function getTargetDbName() {
    if (process.env.DB_NAME) return process.env.DB_NAME;
    const url = process.env.MONGO_URL || '';
    const match = url.match(/\/([a-zA-Z0-9_-]+)\?/);
    if (match && match[1]) return match[1];
    return 'test';
}

async function getMongoDb() {
    if (process.env.NEXT_PHASE === 'phase-production-build') return null;
    if (cachedDb) return cachedDb;
    if (!process.env.MONGO_URL) return null;
    try {
        try {
            const dns = await import('dns');
            dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
        } catch (e) {}

        if (!cachedClient) {
            const { MongoClient } = await import('mongodb');
            cachedClient = new MongoClient(process.env.MONGO_URL, {
                serverSelectionTimeoutMS: 5000,
                connectTimeoutMS: 5000,
                socketTimeoutMS: 30000,
                maxPoolSize: 10,
            });
            await cachedClient.connect();
        }
        const dbName = getTargetDbName();
        const testDb = cachedClient.db(dbName);
        await testDb.command({ ping: 1 });
        cachedDb = testDb;
        return cachedDb;
    } catch (err) {
        cachedClient = null;
        cachedDb = null;
        console.warn('MongoDB connection warning in properties-data:', err.message);
        return null;
    }
}

function sanitizePropertyPhotos(prop) {
    if (!prop) return prop;
    let cleanPhotos = [];
    if (Array.isArray(prop.photos) && prop.photos.length > 0) {
        cleanPhotos = prop.photos.map(p => {
            if (typeof p === 'string' && p.trim().length > 0) {
                return p.trim();
            }
            return null;
        }).filter(Boolean);
    }
    if (cleanPhotos.length === 0) {
        cleanPhotos = [VARIED_PLOT_PHOTOS[0]];
    }
    return { ...prop, photos: cleanPhotos };
}

let allDbPropertiesCache = null;
let lastCacheTime = 0;
const CACHE_TTL_MS = 10000; // 10 seconds cache

async function getAllDbProperties() {
    const now = Date.now();
    if (allDbPropertiesCache && (now - lastCacheTime < CACHE_TTL_MS)) {
        return allDbPropertiesCache;
    }
    const db = await getMongoDb();
    if (!db) return null;
    try {
        const properties = await db.collection('properties')
            .find({
                $or: [
                    { verification_status: 'verified' },
                    { is_published: true }
                ]
            })
            .sort({ is_featured: -1, created_at: -1 })
            .toArray();

        if (properties && properties.length > 0) {
            allDbPropertiesCache = properties.map(({ _id, ...rest }) => sanitizePropertyPhotos(rest));
            lastCacheTime = Date.now();
            return allDbPropertiesCache;
        }
    } catch (err) {
        console.warn('getAllDbProperties query error:', err.message);
    }
    return null;
}

export async function getInitialProperties({ featuredOnly = false, locality = '', maxPrice = null } = {}) {
    let list = []
    let allProps = []
    try {
        allProps = await getAllDbProperties() || [];
        if (allProps.length > 0) {
            let filtered = [...allProps];
            if (featuredOnly) {
                filtered = filtered.filter(p => p.is_featured);
            }
            if (locality && locality !== 'all') {
                const clean = locality.toLowerCase().replace('-varanasi', '').replace(/-/g, ' ').trim();
                if (clean) {
                    filtered = filtered.filter(p =>
                        (p.locality && p.locality.toLowerCase().includes(clean)) ||
                        (p.location && p.location.toLowerCase().includes(clean)) ||
                        (p.title && p.title.toLowerCase().includes(clean))
                    );
                }
            }
            if (maxPrice) {
                filtered = filtered.filter(p => p.price <= parseInt(maxPrice));
            }
            list = filtered;
        }
    } catch (err) {
        console.warn('MongoDB fetch error in getInitialProperties:', err.message)
    }

    // Fallback: If no specific locality match found, return all DB properties so user never sees empty/fake listings
    if ((!list || list.length === 0) && allProps.length > 0) {
        list = [...allProps];
        if (maxPrice) {
            list = list.filter(p => p.price <= parseInt(maxPrice));
        }
    }

    return (list || []).map(sanitizePropertyPhotos)
}

export async function getVdaPlotsLowToHigh() {
    let properties = []
    try {
        const allProps = await getAllDbProperties() || [];
        if (allProps.length > 0) {
            properties = allProps.filter(p => p.property_type === 'plot' || (p.title && p.title.toLowerCase().includes('vda')));
            if (properties.length > 0) {
                return properties.sort((a, b) => (a.price || 0) - (b.price || 0));
            }
            return allProps.sort((a, b) => (a.price || 0) - (b.price || 0));
        }
    } catch (err) {
        console.warn('MongoDB query failed in getVdaPlotsLowToHigh:', err.message)
    }

    return []
}

export async function getPropertyById(id) {
    if (!id) return null

    try {
        const allProps = await getAllDbProperties() || [];
        if (allProps.length > 0) {
            const found = allProps.find(p => String(p.id) === String(id));
            if (found) return sanitizePropertyPhotos(found);
        }
    } catch (err) {
        console.warn('MongoDB query failed in getPropertyById:', err.message)
    }

    return null
}



