export const staticFeaturedProperties = [
    {
        id: 'prop-static-1',
        title: 'Kashi Greens Phase 3 (VDA Approved Plot)',
        location: 'Near Highway, Pindra, Varanasi',
        locality: 'pindra',
        property_type: 'plot',
        price: 2500000,
        size: '1200 sq.ft',
        vda_approval_number: 'VDA/2026/0474',
        verification_status: 'verified',
        is_published: true,
        is_featured: true,
        owner_contact: '+91 8400565666',
        description: '100% VDA approved residential plot near Varanasi International Airport.',
        createdAt: new Date().toISOString()
    },
    {
        id: 'prop-static-2',
        title: 'Varuna View Residency (2 BHK Flat)',
        location: 'Main Road, Shivpur, Varanasi',
        locality: 'shivpur',
        property_type: 'flat',
        price: 3800000,
        size: '1150 sq.ft',
        bedrooms: '2',
        bathrooms: '2',
        vda_approval_number: 'VDA/2026/0312',
        verification_status: 'verified',
        is_published: true,
        is_featured: true,
        owner_contact: '+91 8400565666',
        description: 'Modern 2 BHK apartment with lift, parking, and 24/7 security in Shivpur.',
        createdAt: new Date().toISOString()
    },
    {
        id: 'prop-static-3',
        title: 'Airport Corridor Commercial Plot',
        location: 'Babatpur Airport Road, Varanasi',
        locality: 'babatpur',
        property_type: 'plot',
        price: 4500000,
        size: '2000 sq.ft',
        vda_approval_number: 'VDA/2026/0589',
        verification_status: 'verified',
        is_published: true,
        is_featured: true,
        owner_contact: '+91 8400565666',
        description: 'Prime commercial road-facing plot ideal for warehouse, office, or showroom.',
        createdAt: new Date().toISOString()
    }
]

export async function getInitialProperties({ featuredOnly = false, locality = '', maxPrice = null } = {}) {
    try {
        if (process.env.MONGO_URL) {
            const { MongoClient } = await import('mongodb')
            const client = new MongoClient(process.env.MONGO_URL, {
                serverSelectionTimeoutMS: 2000,
                connectTimeoutMS: 2000,
            })
            await client.connect()
            const db = client.db(process.env.DB_NAME || 'propertypass')

            let query = {
                $or: [
                    { verification_status: 'verified' },
                    { is_published: true }
                ]
            }

            if (featuredOnly) query.is_featured = true

            if (locality && locality !== 'all') {
                const clean = locality.toLowerCase().replace('-varanasi', '').replace(/-/g, ' ').trim()
                if (clean) {
                    query.$and = [{
                        $or: [
                            { locality: { $regex: new RegExp(clean, 'i') } },
                            { location: { $regex: new RegExp(clean, 'i') } }
                        ]
                    }]
                }
            }

            if (maxPrice) {
                if (!query.$and) query.$and = []
                query.$and.push({ price: { $lte: parseInt(maxPrice) } })
            }

            const properties = await db.collection('properties')
                .find(query)
                .sort({ is_featured: -1, created_at: -1 })
                .toArray()

            await client.close()

            if (properties && properties.length > 0) {
                return properties.map(({ _id, ...rest }) => rest)
            }
        }
    } catch (err) {
        console.warn('MongoDB query failed in getInitialProperties, falling back to static:', err.message)
    }

    // Static fallback
    let list = [...staticFeaturedProperties]
    if (maxPrice) {
        list = list.filter(p => p.price <= parseInt(maxPrice))
    }
    return list
}

export async function getPropertyById(id) {
    if (!id) return null

    try {
        if (process.env.MONGO_URL) {
            const { MongoClient } = await import('mongodb')
            const client = new MongoClient(process.env.MONGO_URL, {
                serverSelectionTimeoutMS: 2000,
                connectTimeoutMS: 2000,
            })
            await client.connect()
            const db = client.db(process.env.DB_NAME || 'propertypass')
            const prop = await db.collection('properties').findOne({ id })
            await client.close()

            if (prop) {
                const { _id, ...cleaned } = prop
                return cleaned
            }
        }
    } catch (err) {
        console.warn('MongoDB query failed in getPropertyById:', err.message)
    }

    return staticFeaturedProperties.find(p => p.id === id) || null
}
