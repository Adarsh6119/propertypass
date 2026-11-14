import { localities } from './localities.js';

export const staticFeaturedProperties = [];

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
    return { ...prop, photos: cleanPhotos };
}

export async function getAllDbProperties() {
    return [];
}

export async function getInitialProperties({ featuredOnly = false, locality = '', maxPrice = null } = {}) {
    return [];
}

export async function getVdaPlotsLowToHigh() {
    return [];
}

export async function getPropertyById(id) {
    if (!id) return null;
    try {
        const { getAppDatabase } = await import('@/lib/db');
        const db = await getAppDatabase();
        const prop = await db.collection('properties').findOne({ id });
        if (prop) return sanitizePropertyPhotos(prop);
    } catch (err) {
        console.warn('Property query error:', err.message);
    }
    return null;
}
