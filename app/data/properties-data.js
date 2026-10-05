import { localities } from './localities.js';
import dns from 'dns';

try {
    dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (e) {
    // Ignore DNS errors if unsupported
}

const VARIED_PLOT_PHOTOS = [
    '/images/plots/5b241077-1652-48de-9806-068144868be6-0.jpg',
    '/images/plots/6defbbd7-3b7c-4e00-9752-7019a9361598-0.jpg',
    '/images/plots/7145e3cb-8d57-4877-bea5-06d6f0445b32-0.jpg',
    '/images/plots/c3827703-882b-4f39-9d37-239ac475b784-0.jpg',
    '/images/plots/5000d5b4-e317-43b6-b813-b5fa17eb7728-0.jpg',
    '/images/plots/7d965e9b-de1f-4376-b072-db9cd0700189-0.jpg',
    '/images/plots/53111dad-f6e1-47a1-bf34-6dc4c299e088-0.jpg',
    '/images/plots/4375f6dd-e3f4-4db5-a613-079bca59bf13-0.jpg',
    '/images/plots/4f32920f-d49b-42cc-92f9-b87797fd2aeb-0.jpg',
    '/images/plots/907e5eae-0efd-4be3-9239-a175d472acb7-0.jpg'
];

export const staticFeaturedProperties = [
  {
    "id": "5b241077-1652-48de-9806-068144868be6",
    "agent_id": "admin",
    "agent_name": "Admin",
    "title": "Plot in Markandey Mahadev Temple",
    "property_type": "plot",
    "price": 1500000,
    "size": "1000",
    "location": "Near Markandey Mahadev Temple ",
    "locality": "sarnath",
    "description": "Markandey Mahadev Dham, Kaithi, is being developed as a major spiritual destination with a proposed investment of around ₹200 crore. Its location near the Ganga–Gomati Sangam and connectivity with Varanasi make the area attractive for long-term plot investment.",
    "bedrooms": "",
    "bathrooms": "",
    "vda_approval_number": "",
    "verification_status": "verified",
    "is_published": true,
    "is_featured": true,
    "photos": [
      "/images/plots/5b241077-1652-48de-9806-068144868be6-0.jpg"
    ],
    "owner_contact": "8400565666",
    "verified_by_admin": true,
    "qr_url": "https://www.propertypass.in/verify/5b241077-1652-48de-9806-068144868be6",
    "created_at": "2026-09-19T10:49:42.840Z",
    "updated_at": "2026-09-19T10:49:42.840Z"
  },
  {
    "id": "6defbbd7-3b7c-4e00-9752-7019a9361598",
    "agent_id": "admin",
    "agent_name": "Admin",
    "title": "VDA Plot in Harhau",
    "property_type": "plot",
    "price": 3500000,
    "size": "1000",
    "location": "Varanasi–Jaunpur Highway, 3.5 km from Harhua Chauraha towards Ring Road Phase 2 and just 200 meters from the Ring Road.",
    "locality": "harhua",
    "description": "Our project is approved by the Varanasi Development Authority (VDA).\nPossession first, followed by registration.\nLoan facility available.\nLocated on the Varanasi–Jaunpur Highway, just 3.5 km from Harhua Chauraha towards Ring Road Phase 2, towards the Stadium.\nThe project is located only 200 meters from the Ring Road.",
    "bedrooms": "",
    "bathrooms": "",
    "vda_approval_number": "",
    "verification_status": "verified",
    "is_published": true,
    "is_featured": true,
    "photos": [
      "/images/plots/6defbbd7-3b7c-4e00-9752-7019a9361598-0.jpg",
      "/images/plots/6defbbd7-3b7c-4e00-9752-7019a9361598-1.jpg"
    ],
    "owner_contact": "8400565666",
    "verified_by_admin": true,
    "qr_url": "https://www.propertypass.in/verify/6defbbd7-3b7c-4e00-9752-7019a9361598",
    "created_at": "2026-09-19T10:39:30.000Z",
    "updated_at": "2026-09-19T10:39:30.000Z"
  },
  {
    "id": "7145e3cb-8d57-4877-bea5-06d6f0445b32",
    "agent_id": "admin",
    "agent_name": "Admin",
    "title": "VDA Approved Plot in Harhau",
    "property_type": "plot",
    "price": 3500000,
    "size": "1000",
    "location": "Lohrapur, Haruha, Varanasi",
    "locality": "harhua",
    "description": "VDA-approved residential plots in Lohrapur, Harhua, Varanasi. Just 1 km from Ring Road and 3 km from NH-731, with 25 ft wide roads, multiple facing options, and immediate registry & possession. A perfect choice for your dream home or a smart investment.",
    "bedrooms": "",
    "bathrooms": "",
    "vda_approval_number": "",
    "verification_status": "verified",
    "is_published": true,
    "is_featured": true,
    "photos": [
      "/images/plots/7145e3cb-8d57-4877-bea5-06d6f0445b32-0.jpg",
      "/images/plots/7145e3cb-8d57-4877-bea5-06d6f0445b32-1.jpg",
      "/images/plots/7145e3cb-8d57-4877-bea5-06d6f0445b32-2.jpg"
    ],
    "owner_contact": "8400565666",
    "verified_by_admin": true,
    "qr_url": "https://www.propertypass.in/verify/7145e3cb-8d57-4877-bea5-06d6f0445b32",
    "created_at": "2026-08-24T04:30:45.127Z",
    "updated_at": "2026-09-28T09:33:03.112Z"
  },
  {
    "id": "c3827703-882b-4f39-9d37-239ac475b784",
    "agent_id": "admin",
    "agent_name": "Admin",
    "title": "Plot in Ramnagar",
    "property_type": "plot",
    "price": 2000000,
    "size": "1350",
    "location": "Akauni, Ramnagar",
    "locality": "ramnagar",
    "description": "A well-located residential plot is available for sale at an attractive price of ₹20 Lakh (Twenty Lakh Rupees). The plot is suitable for building your dream home or as a long-term investment. Surrounded by a developing residential area with good connectivity and future growth potential.",
    "bedrooms": "",
    "bathrooms": "",
    "vda_approval_number": "",
    "verification_status": "verified",
    "is_published": true,
    "is_featured": true,
    "photos": [
      "/images/plots/c3827703-882b-4f39-9d37-239ac475b784-0.jpg"
    ],
    "owner_contact": "8400565666",
    "verified_by_admin": true,
    "qr_url": "https://www.propertypass.in/verify/c3827703-882b-4f39-9d37-239ac475b784",
    "created_at": "2026-08-20T10:01:45.966Z",
    "updated_at": "2026-08-20T10:01:45.966Z"
  },
  {
    "id": "5000d5b4-e317-43b6-b813-b5fa17eb7728",
    "agent_id": "admin",
    "agent_name": "Admin",
    "title": "VDA Approved Plot in Ramnagar",
    "property_type": "plot",
    "price": 2600000,
    "size": "1350",
    "location": "Akauni, Ramnagar",
    "locality": "ramnagar",
    "description": "Residential Plot with Developing Road Access — A spacious plot located in a peaceful area, surrounded by open green land and residential development, with road construction in progress.",
    "bedrooms": "",
    "bathrooms": "",
    "vda_approval_number": "",
    "verification_status": "verified",
    "is_published": true,
    "is_featured": true,
    "photos": [
      "/images/plots/5000d5b4-e317-43b6-b813-b5fa17eb7728-0.jpg"
    ],
    "owner_contact": "8400565666",
    "verified_by_admin": true,
    "qr_url": "https://www.propertypass.in/verify/5000d5b4-e317-43b6-b813-b5fa17eb7728",
    "created_at": "2026-08-20T09:16:32.539Z",
    "updated_at": "2026-08-20T09:16:32.539Z"
  },
  {
    "id": "7d965e9b-de1f-4376-b072-db9cd0700189",
    "agent_id": "admin",
    "agent_name": "Admin",
    "title": "Plot in Shivpur",
    "property_type": "plot",
    "price": 2300000,
    "size": "850",
    "location": "Bharlayi, Shivpur",
    "locality": "shivpur",
    "description": "A peaceful residential plot surrounded by lush greenery and mature trees, offering a calm and natural environment. The plot has an open approach and is ideal for building a home or making a long-term investment.",
    "bedrooms": "",
    "bathrooms": "",
    "vda_approval_number": "",
    "verification_status": "verified",
    "is_published": true,
    "is_featured": true,
    "photos": [
      "/images/plots/7d965e9b-de1f-4376-b072-db9cd0700189-0.jpg"
    ],
    "owner_contact": "8400565666",
    "verified_by_admin": true,
    "qr_url": "https://www.propertypass.in/verify/7d965e9b-de1f-4376-b072-db9cd0700189",
    "created_at": "2026-08-20T09:08:21.202Z",
    "updated_at": "2026-08-20T09:08:21.202Z"
  },
  {
    "id": "53111dad-f6e1-47a1-bf34-6dc4c299e088",
    "agent_id": "admin",
    "agent_name": "Admin",
    "title": "Plot in Paharia",
    "property_type": "plot",
    "price": 15615000,
    "size": "2500",
    "location": "Ashok Vihar Phase 2",
    "locality": "paharia",
    "description": "2500 Sq. Ft. Residential Plot available in a well-developed residential area. The property is surrounded by houses and suitable for building your dream home or for investment.",
    "bedrooms": "",
    "bathrooms": "",
    "vda_approval_number": "",
    "verification_status": "verified",
    "is_published": true,
    "is_featured": true,
    "photos": [
      "/images/plots/53111dad-f6e1-47a1-bf34-6dc4c299e088-0.jpg"
    ],
    "owner_contact": "8400565666",
    "verified_by_admin": true,
    "qr_url": "https://www.propertypass.in/verify/53111dad-f6e1-47a1-bf34-6dc4c299e088",
    "created_at": "2026-08-20T08:59:12.404Z",
    "updated_at": "2026-08-20T08:59:12.404Z"
  },
  {
    "id": "4375f6dd-e3f4-4db5-a613-079bca59bf13",
    "agent_id": "admin",
    "agent_name": "Admin",
    "title": "VDA Approved Plot in Bhojubeer",
    "property_type": "plot",
    "price": 32400000,
    "size": "3600",
    "location": "Near Commisioner Awas Bhojubeer",
    "locality": "bhojuveer",
    "description": "**VDA-Approved Corner Residential Plot in Bhojubeer, Varanasi** — Premium corner plot in a VDA-approved residential layout, offering excellent road access, better ventilation, and strong potential for building your dream home or long-term investment.\n",
    "bedrooms": "",
    "bathrooms": "",
    "vda_approval_number": "",
    "verification_status": "verified",
    "is_published": true,
    "is_featured": true,
    "photos": [
      "/images/plots/4375f6dd-e3f4-4db5-a613-079bca59bf13-0.jpg"
    ],
    "owner_contact": "8400565666",
    "verified_by_admin": true,
    "qr_url": "https://www.propertypass.in/verify/4375f6dd-e3f4-4db5-a613-079bca59bf13",
    "created_at": "2026-08-12T11:47:09.883Z",
    "updated_at": "2026-08-12T11:47:09.883Z"
  },
  {
    "id": "4f32920f-d49b-42cc-92f9-b87797fd2aeb",
    "agent_id": "admin",
    "agent_name": "Admin",
    "title": "VDA Approved Plot in Shivpur",
    "property_type": "plot",
    "price": 19000000,
    "size": "2500",
    "location": "Shivpur Bypass",
    "locality": "shivpur",
    "description": "VDA-Approved Residential Plots in Shivpur, Varanasi — Secure, well-connected plots in an approved residential layout, ideal for building your dream home or making a long-term investment. VDA-approved colonies in Shivpur are officially listed by the Varanasi Development Authority.",
    "bedrooms": "",
    "bathrooms": "",
    "vda_approval_number": "",
    "verification_status": "verified",
    "is_published": true,
    "is_featured": true,
    "photos": [
      "/images/plots/4f32920f-d49b-42cc-92f9-b87797fd2aeb-0.jpg",
      "/images/plots/4f32920f-d49b-42cc-92f9-b87797fd2aeb-1.jpg",
      "/images/plots/4f32920f-d49b-42cc-92f9-b87797fd2aeb-2.jpg"
    ],
    "owner_contact": "8400565666",
    "verified_by_admin": true,
    "qr_url": "https://www.propertypass.in/verify/4f32920f-d49b-42cc-92f9-b87797fd2aeb",
    "created_at": "2026-08-12T11:40:21.440Z",
    "updated_at": "2026-08-12T11:40:21.440Z"
  },
  {
    "id": "907e5eae-0efd-4be3-9239-a175d472acb7",
    "agent_id": "admin",
    "agent_name": "Admin",
    "title": "Duplex in Chitaipur",
    "property_type": "house",
    "price": 7200000,
    "size": "744",
    "location": "Chitaipur, Varanasi",
    "locality": "chitaipur",
    "description": "3 Bedroom, 3 Balcony, 2 Kitchen, 2 Washroom, 2 Hall, 1 Parking",
    "bedrooms": "3",
    "bathrooms": "",
    "vda_approval_number": "",
    "verification_status": "verified",
    "is_published": true,
    "is_featured": true,
    "photos": [
      "/images/plots/907e5eae-0efd-4be3-9239-a175d472acb7-0.jpg",
      "/images/plots/907e5eae-0efd-4be3-9239-a175d472acb7-1.jpg",
      "/images/plots/907e5eae-0efd-4be3-9239-a175d472acb7-2.jpg",
      "/images/plots/907e5eae-0efd-4be3-9239-a175d472acb7-3.jpg"
    ],
    "owner_contact": "8400565666",
    "verified_by_admin": true,
    "qr_url": "https://www.propertypass.in/verify/907e5eae-0efd-4be3-9239-a175d472acb7",
    "created_at": "2026-08-10T11:33:15.425Z",
    "updated_at": "2026-08-10T17:00:55.820Z"
  }
];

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

    // Fallback 1: If no specific locality match found, return all DB properties
    if ((!list || list.length === 0) && allProps.length > 0) {
        list = [...allProps];
        if (maxPrice) {
            list = list.filter(p => p.price <= parseInt(maxPrice));
        }
    }

    // Fallback 2: If DB returned nothing at all, use hardcoded staticFeaturedProperties
    if (!list || list.length === 0) {
        let staticList = [...staticFeaturedProperties];
        if (featuredOnly) {
            staticList = staticList.filter(p => p.is_featured);
        }
        if (locality && locality !== 'all') {
            const clean = locality.toLowerCase().replace('-varanasi', '').replace(/-/g, ' ').trim();
            if (clean) {
                const localityFiltered = staticList.filter(p =>
                    (p.locality && p.locality.toLowerCase().includes(clean)) ||
                    (p.location && p.location.toLowerCase().includes(clean)) ||
                    (p.title && p.title.toLowerCase().includes(clean))
                );
                if (localityFiltered.length > 0) staticList = localityFiltered;
            }
        }
        if (maxPrice) {
            staticList = staticList.filter(p => p.price <= parseInt(maxPrice));
        }
        list = staticList;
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

    // Fallback: use hardcoded properties if DB is unavailable
    const staticPlots = staticFeaturedProperties.filter(p => p.property_type === 'plot' || (p.title && p.title.toLowerCase().includes('vda')));
    if (staticPlots.length > 0) return staticPlots.sort((a, b) => (a.price || 0) - (b.price || 0));
    return staticFeaturedProperties.sort((a, b) => (a.price || 0) - (b.price || 0))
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

    // Fallback: search in hardcoded properties if DB is unavailable
    const staticFound = staticFeaturedProperties.find(p => String(p.id) === String(id));
    if (staticFound) return sanitizePropertyPhotos(staticFound);

    return null
}



