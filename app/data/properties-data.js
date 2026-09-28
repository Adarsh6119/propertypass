export const staticFeaturedProperties = [
    {
        id: 'prop-vda-1',
        title: 'VDA Approved Residential Plot in Pindra',
        location: 'Near NH-56 Highway, Pindra, Varanasi',
        locality: 'pindra',
        property_type: 'plot',
        price: 1550000,
        size: '1000 sq.ft',
        vda_approval_number: 'VDA/2026/0112',
        verification_status: 'verified',
        is_published: true,
        is_featured: true,
        owner_contact: '+91 8400565666',
        description: 'Affordable 100% VDA approved residential plot with 30ft wide road.',
        photos: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop'],
        createdAt: new Date().toISOString()
    },
    {
        id: 'prop-vda-2',
        title: 'Green City VDA Approved Plot in Shivpur',
        location: 'Tarna, Shivpur, Varanasi',
        locality: 'shivpur',
        property_type: 'plot',
        price: 2200000,
        size: '1200 sq.ft',
        vda_approval_number: 'VDA/2026/0204',
        verification_status: 'verified',
        is_published: true,
        is_featured: true,
        owner_contact: '+91 8400565666',
        description: 'Gated VDA approved layout plot in Shivpur with electricity, drainage & parks.',
        photos: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop'],
        createdAt: new Date().toISOString()
    },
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
        photos: ['https://images.unsplash.com/photo-1524813686514-a57563d77965?q=80&w=1000&auto=format&fit=crop'],
        createdAt: new Date().toISOString()
    },
    {
        id: 'prop-vda-4',
        title: 'Divine Enclave VDA Plot in Sarnath',
        location: 'Ring Road Phase 1, Sarnath, Varanasi',
        locality: 'sarnath',
        property_type: 'plot',
        price: 3250000,
        size: '1500 sq.ft',
        vda_approval_number: 'VDA/2026/0338',
        verification_status: 'verified',
        is_published: true,
        is_featured: true,
        owner_contact: '+91 8400565666',
        description: 'Peaceful residential plot near Sarnath Stupa with VDA sanctioned layout.',
        photos: ['https://images.unsplash.com/photo-1592595896551-12b371d546d5?q=80&w=1000&auto=format&fit=crop'],
        createdAt: new Date().toISOString()
    },
    {
        id: 'prop-static-2',
        title: 'VDA Approved Residential Plot in Shivpur (Tarna)',
        location: 'Tarna Crossing, Shivpur, Varanasi',
        locality: 'shivpur',
        property_type: 'plot',
        price: 3800000,
        size: '1400 sq.ft',
        vda_approval_number: 'VDA/2026/0312',
        verification_status: 'verified',
        is_published: true,
        is_featured: true,
        owner_contact: '+91 8400565666',
        description: 'Corner VDA approved residential plot with 30ft metalled road access and immediate registry.',
        photos: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop'],
        createdAt: new Date().toISOString()
    },
    {
        id: 'prop-static-3',
        title: 'Airport Corridor Commercial VDA Plot',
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
        photos: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop'],
        createdAt: new Date().toISOString()
    },
    {
        id: 'prop-vda-6',
        title: 'Ring Road Corner VDA Commercial/Resi Plot',
        location: 'Harahua Ring Road Crossing, Varanasi',
        locality: 'harahua',
        property_type: 'plot',
        price: 6500000,
        size: '2400 sq.ft',
        vda_approval_number: 'VDA/2026/0712',
        verification_status: 'verified',
        is_published: true,
        is_featured: true,
        owner_contact: '+91 8400565666',
        description: 'Premium corner VDA sanctioned plot on Ring Road with high growth potential.',
        photos: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop'],
        createdAt: new Date().toISOString()
    }
]

let isMongoDisabled = false;

export async function getInitialProperties({ featuredOnly = false, locality = '', maxPrice = null } = {}) {
    let list = []
    try {
        if (!isMongoDisabled && process.env.MONGO_URL) {
            const { MongoClient } = await import('mongodb')
            const client = new MongoClient(process.env.MONGO_URL, {
                serverSelectionTimeoutMS: 1000,
                connectTimeoutMS: 1000,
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
                list = properties.map(({ _id, ...rest }) => rest)
            }
        }
    } catch (err) {
        isMongoDisabled = true;
        console.warn('MongoDB query failed in getInitialProperties, falling back to static:', err.message)
    }

    // Static fallback: filter by locality if available, otherwise return all static featured properties
    if (!list || list.length === 0) {
        let staticList = [...staticFeaturedProperties]
        if (locality && locality !== 'all') {
            const clean = locality.toLowerCase().replace('-varanasi', '').replace(/-/g, ' ').trim()
            const filtered = staticList.filter(p =>
                (p.locality && p.locality.toLowerCase().includes(clean)) ||
                (p.location && p.location.toLowerCase().includes(clean))
            )
            // If specific locality matches exist, use them; otherwise use full static list so page is never empty
            list = filtered.length > 0 ? filtered : staticList
        } else {
            list = staticList
        }
        if (maxPrice) {
            list = list.filter(p => p.price <= parseInt(maxPrice))
        }
    }

    return list
}

export async function getVdaPlotsLowToHigh() {
    let properties = []
    try {
        if (!isMongoDisabled && process.env.MONGO_URL) {
            const { MongoClient } = await import('mongodb')
            const client = new MongoClient(process.env.MONGO_URL, {
                serverSelectionTimeoutMS: 1000,
                connectTimeoutMS: 1000,
            })
            await client.connect()
            const db = client.db(process.env.DB_NAME || 'propertypass')

            properties = await db.collection('properties')
                .find({
                    $and: [
                        { property_type: 'plot' },
                        {
                            $or: [
                                { vda_approval_number: { $exists: true, $ne: '' } },
                                { title: { $regex: /VDA/i } },
                                { description: { $regex: /VDA/i } }
                            ]
                        }
                    ]
                })
                .sort({ price: 1 })
                .toArray()

            await client.close()

            if (properties && properties.length > 0) {
                return properties.map(({ _id, ...rest }) => rest)
            }
        }
    } catch (err) {
        isMongoDisabled = true;
        console.warn('MongoDB query failed in getVdaPlotsLowToHigh:', err.message)
    }

    // Fallback filter & sort from static properties
    return staticFeaturedProperties
        .filter(p => p.property_type === 'plot' && (p.vda_approval_number || p.title.toLowerCase().includes('vda')))
        .sort((a, b) => (a.price || 0) - (b.price || 0))
}

export async function getPropertyById(id) {
    if (!id) return null

    try {
        if (!isMongoDisabled && process.env.MONGO_URL) {
            const { MongoClient } = await import('mongodb')
            const client = new MongoClient(process.env.MONGO_URL, {
                serverSelectionTimeoutMS: 1000,
                connectTimeoutMS: 1000,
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
        isMongoDisabled = true;
        console.warn('MongoDB query failed in getPropertyById:', err.message)
    }

    return staticFeaturedProperties.find(p => p.id === id) || null
}

