// ─── Unified Universal Database Adapter (Cloudflare D1 + MongoDB + In-Memory Fallback) ──
import { v4 as uuidv4 } from 'uuid'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const seedData = require('../app/data/d1-seed-data.json')

let cachedD1Db = null
let cachedMongoClient = null
let cachedMongoDb = null
let d1Ensured = false
let d1SeedingPromise = null

// ─── In-Memory Store initialized with bundled seed data ─────────────────────────
const inMemoryStore = {}
for (const [col, docs] of Object.entries(seedData || {})) {
  inMemoryStore[col] = docs.map(d => {
    const id = d.id || (d._id ? String(d._id) : uuidv4())
    const copy = { ...d, id }
    delete copy._id
    return copy
  })
}

// ─── Query Matching Engine (MongoDB query syntax in JS) ─────────────────────────
export function matchQueryItem(item, query) {
  if (!query || Object.keys(query).length === 0) return true
  for (let k in query) {
    if (k === '$or') {
      if (!Array.isArray(query.$or) || !query.$or.some(subQ => matchQueryItem(item, subQ))) return false
    } else if (k === '$and') {
      if (!Array.isArray(query.$and) || !query.$and.every(subQ => matchQueryItem(item, subQ))) return false
    } else {
      const val = query[k]
      const itemVal = item[k]
      if (val && typeof val === 'object' && !Array.isArray(val) && !(val instanceof RegExp)) {
        if (val.$regex) {
          const reg = val.$regex instanceof RegExp ? val.$regex : new RegExp(val.$regex, val.$options || 'i')
          if (!reg.test(itemVal || '')) return false
        }
        if (val.$lte !== undefined && (itemVal || 0) > val.$lte) return false
        if (val.$lt !== undefined && (itemVal || 0) >= val.$lt) return false
        if (val.$gte !== undefined && (itemVal || 0) < val.$gte) return false
        if (val.$gt !== undefined && (itemVal || 0) <= val.$gt) return false
        if (val.$ne !== undefined && itemVal === val.$ne) return false
        if (val.$in !== undefined && (!Array.isArray(val.$in) || !val.$in.includes(itemVal))) return false
        if (val.$nin !== undefined && (Array.isArray(val.$nin) && val.$nin.includes(itemVal))) return false
      } else if (val instanceof RegExp) {
        if (!val.test(itemVal || '')) return false
      } else {
        if (itemVal !== val) return false
      }
    }
  }
  return true
}

export function sortItems(items, sortSpec = {}) {
  if (!sortSpec || Object.keys(sortSpec).length === 0) return items
  const keys = Object.entries(sortSpec)
  return [...items].sort((a, b) => {
    for (const [key, dir] of keys) {
      const valA = a[key] ?? ''
      const valB = b[key] ?? ''
      if (valA === valB) continue
      const mult = Number(dir) < 0 ? -1 : 1
      if (typeof valA === 'number' && typeof valB === 'number') {
        return (valA - valB) * mult
      }
      return String(valA).localeCompare(String(valB)) * mult
    }
    return 0
  })
}

function wrapCursor(items) {
  let list = items
  return {
    sort: (sortSpec) => wrapCursor(sortItems(list, sortSpec)),
    skip: (n) => wrapCursor(list.slice(Number(n) || 0)),
    limit: (n) => wrapCursor(list.slice(0, Number(n) || list.length)),
    project: () => wrapCursor(list),
    toArray: async () => list
  }
}

// ─── Cloudflare D1 Native Adapter ───────────────────────────────────────────────
export function createD1Db(d1) {
  async function ensureTableAndSeed() {
    if (d1Ensured) return
    if (d1SeedingPromise) return d1SeedingPromise

    d1SeedingPromise = (async () => {
      try {
        await d1.prepare(`
          CREATE TABLE IF NOT EXISTS documents (
            collection TEXT NOT NULL,
            id TEXT NOT NULL,
            data JSON NOT NULL,
            created_at TEXT,
            updated_at TEXT,
            PRIMARY KEY (collection, id)
          )
        `).run()
        await d1.prepare(`CREATE INDEX IF NOT EXISTS idx_documents_col ON documents(collection)`).run()
        await d1.prepare(`CREATE INDEX IF NOT EXISTS idx_documents_col_date ON documents(collection, created_at DESC)`).run()

        // Check if database needs seeding
        const row = await d1.prepare(`SELECT count(*) as count FROM documents`).first()
        const existingCount = row?.count || 0

        if (existingCount === 0 && seedData) {
          console.log('[D1] Database is empty. Seeding initial data from seedData...')
          const stmts = []
          for (const [col, docs] of Object.entries(seedData)) {
            for (const doc of docs) {
              const id = doc.id || (doc._id ? String(doc._id) : uuidv4())
              const cleanDoc = { ...doc, id }
              delete cleanDoc._id
              const now = new Date().toISOString()
              const created = cleanDoc.created_at || cleanDoc.createdAt || now
              const updated = cleanDoc.updated_at || cleanDoc.updatedAt || created
              stmts.push(
                d1.prepare(
                  `INSERT OR REPLACE INTO documents (collection, id, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`
                ).bind(col, String(id), JSON.stringify(cleanDoc), created, updated)
              )
            }
          }

          // Execute in batches of 50
          for (let i = 0; i < stmts.length; i += 50) {
            await d1.batch(stmts.slice(i, i + 50))
          }
          console.log(`[D1] Seeded ${stmts.length} documents into Cloudflare D1 successfully!`)
        }
        d1Ensured = true
      } catch (err) {
        console.warn('[D1] Initialization error:', err.message)
      } finally {
        d1SeedingPromise = null
      }
    })()

    return d1SeedingPromise
  }

  return {
    engine: 'd1',

    collection: (name) => ({
      find: (query = {}) => {
        return {
          sort: (sortSpec = {}) => wrapCursorFromD1(d1, name, query, sortSpec, ensureTableAndSeed),
          skip: (n) => wrapCursorFromD1(d1, name, query, {}, ensureTableAndSeed).skip(n),
          limit: (n) => wrapCursorFromD1(d1, name, query, {}, ensureTableAndSeed).limit(n),
          project: () => wrapCursorFromD1(d1, name, query, {}, ensureTableAndSeed),
          toArray: async () => {
            await ensureTableAndSeed()
            const { results } = await d1.prepare(
              `SELECT data FROM documents WHERE collection = ? ORDER BY created_at DESC`
            ).bind(name).all()
            const list = (results || []).map(r => typeof r.data === 'string' ? JSON.parse(r.data) : r.data)
            return list.filter(item => matchQueryItem(item, query))
          }
        }
      },

      findOne: async (query = {}) => {
        await ensureTableAndSeed()
        if (query.id || query._id) {
          const targetId = String(query.id || query._id)
          const row = await d1.prepare(
            `SELECT data FROM documents WHERE collection = ? AND id = ? LIMIT 1`
          ).bind(name, targetId).first()
          if (row && row.data) {
            const doc = typeof row.data === 'string' ? JSON.parse(row.data) : row.data
            if (matchQueryItem(doc, query)) return doc
          }
        }
        const { results } = await d1.prepare(
          `SELECT data FROM documents WHERE collection = ?`
        ).bind(name).all()
        const list = (results || []).map(r => typeof r.data === 'string' ? JSON.parse(r.data) : r.data)
        return list.find(item => matchQueryItem(item, query)) || null
      },

      insertOne: async (doc) => {
        await ensureTableAndSeed()
        const id = doc.id || doc._id || uuidv4()
        const cleanDoc = { ...doc, id }
        delete cleanDoc._id
        const now = new Date().toISOString()
        const created_at = cleanDoc.created_at || cleanDoc.createdAt || now
        const updated_at = cleanDoc.updated_at || cleanDoc.updatedAt || now
        await d1.prepare(
          `INSERT OR REPLACE INTO documents (collection, id, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`
        ).bind(name, String(id), JSON.stringify(cleanDoc), created_at, updated_at).run()
        return { insertedId: id }
      },

      updateOne: async (query, update, opts = {}) => {
        await ensureTableAndSeed()
        let row = null
        if (query.id || query._id) {
          row = await d1.prepare(
            `SELECT data FROM documents WHERE collection = ? AND id = ? LIMIT 1`
          ).bind(name, String(query.id || query._id)).first()
        }
        let doc = row && row.data ? (typeof row.data === 'string' ? JSON.parse(row.data) : row.data) : null
        if (!doc) {
          const { results } = await d1.prepare(
            `SELECT data FROM documents WHERE collection = ?`
          ).bind(name).all()
          const list = (results || []).map(r => typeof r.data === 'string' ? JSON.parse(r.data) : r.data)
          doc = list.find(item => matchQueryItem(item, query))
        }

        if (!doc && opts.upsert) {
          const id = query.id || query._id || uuidv4()
          doc = { ...query, id }
        }

        if (doc) {
          if (update.$set) Object.assign(doc, update.$set)
          if (update.$push) {
            for (let k in update.$push) {
              if (!Array.isArray(doc[k])) doc[k] = []
              doc[k].push(update.$push[k])
            }
          }
          const now = new Date().toISOString()
          doc.updated_at = now
          const id = doc.id || doc._id || uuidv4()
          await d1.prepare(
            `INSERT OR REPLACE INTO documents (collection, id, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`
          ).bind(name, String(id), JSON.stringify(doc), doc.created_at || now, now).run()
          return { modifiedCount: 1 }
        }
        return { modifiedCount: 0 }
      },

      deleteOne: async (query) => {
        await ensureTableAndSeed()
        if (query.id || query._id) {
          const res = await d1.prepare(
            `DELETE FROM documents WHERE collection = ? AND id = ?`
          ).bind(name, String(query.id || query._id)).run()
          return { deletedCount: res.meta?.changes || 1 }
        }
        const { results } = await d1.prepare(
          `SELECT id, data FROM documents WHERE collection = ?`
        ).bind(name).all()
        for (const r of (results || [])) {
          const doc = typeof r.data === 'string' ? JSON.parse(r.data) : r.data
          if (matchQueryItem(doc, query)) {
            await d1.prepare(`DELETE FROM documents WHERE collection = ? AND id = ?`).bind(name, r.id).run()
            return { deletedCount: 1 }
          }
        }
        return { deletedCount: 0 }
      },

      countDocuments: async (query = {}) => {
        await ensureTableAndSeed()
        if (!query || Object.keys(query).length === 0) {
          const row = await d1.prepare(
            `SELECT count(*) as count FROM documents WHERE collection = ?`
          ).bind(name).first()
          return row?.count || 0
        }
        const { results } = await d1.prepare(
          `SELECT data FROM documents WHERE collection = ?`
        ).bind(name).all()
        const list = (results || []).map(r => typeof r.data === 'string' ? JSON.parse(r.data) : r.data)
        return list.filter(item => matchQueryItem(item, query)).length
      }
    }),

    listCollections: async () => {
      await ensureTableAndSeed()
      const { results } = await d1.prepare(
        `SELECT DISTINCT collection FROM documents`
      ).all()
      return (results || []).map(r => ({ name: r.collection }))
    }
  }
}

function wrapCursorFromD1(d1, name, query, sortSpec, ensureFn) {
  let skipCount = 0
  let limitCount = null
  let currentSort = sortSpec

  const cursor = {
    sort: (s) => { currentSort = s; return cursor },
    skip: (n) => { skipCount = Number(n) || 0; return cursor },
    limit: (n) => { limitCount = Number(n) || null; return cursor },
    project: () => cursor,
    toArray: async () => {
      await ensureFn()
      const { results } = await d1.prepare(
        `SELECT data FROM documents WHERE collection = ? ORDER BY created_at DESC`
      ).bind(name).all()
      let list = (results || []).map(r => typeof r.data === 'string' ? JSON.parse(r.data) : r.data)
      list = list.filter(item => matchQueryItem(item, query))
      if (currentSort && Object.keys(currentSort).length > 0) {
        list = sortItems(list, currentSort)
      }
      if (skipCount > 0) {
        list = list.slice(skipCount)
      }
      if (limitCount !== null) {
        list = list.slice(0, limitCount)
      }
      return list
    }
  }
  return cursor
}

// ─── In-Memory Store Implementation ───────────────────────────────────────────
export function createInMemoryDb() {
  return {
    engine: 'in-memory',
    collection: (name) => {
      if (!inMemoryStore[name]) inMemoryStore[name] = []
      const list = inMemoryStore[name]
      return {
        find: (query = {}) => wrapCursor(list.filter(item => matchQueryItem(item, query))),
        findOne: async (query) => list.find(item => matchQueryItem(item, query)) || null,
        insertOne: async (doc) => {
          const id = doc.id || doc._id || uuidv4()
          const cleanDoc = { ...doc, id, created_at: doc.created_at || new Date().toISOString() }
          delete cleanDoc._id
          list.push(cleanDoc)
          return { insertedId: id }
        },
        updateOne: async (query, update, opts = {}) => {
          let item = list.find(i => matchQueryItem(i, query))
          if (!item && opts.upsert) {
            item = { id: query.id || query._id || uuidv4(), ...query }
            list.push(item)
          }
          if (item && update.$set) Object.assign(item, update.$set)
          if (item && update.$push) {
            for (let k in update.$push) {
              if (!Array.isArray(item[k])) item[k] = []
              item[k].push(update.$push[k])
            }
          }
          return { modifiedCount: item ? 1 : 0 }
        },
        deleteOne: async (query) => {
          const idx = list.findIndex(i => matchQueryItem(i, query))
          if (idx !== -1) list.splice(idx, 1)
          return { deletedCount: idx !== -1 ? 1 : 0 }
        },
        countDocuments: async (query = {}) => list.filter(item => matchQueryItem(item, query)).length
      }
    },
    listCollections: async () => Object.keys(inMemoryStore).map(name => ({ name }))
  }
}

// ─── Main Database Getter (Auto-detects Cloudflare D1 -> Mongo -> In-Memory) ──
export async function getAppDatabase() {
  // 1. Check Cloudflare D1 Native Binding
  try {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare')
    const cfCtx = await getCloudflareContext({ async: true })
    if (cfCtx?.env?.DB) {
      if (!cachedD1Db) {
        cachedD1Db = createD1Db(cfCtx.env.DB)
      }
      return cachedD1Db
    }
  } catch {
    // not in opennext cloudflare runtime
  }

  // 2. Check MongoDB (local development or non-edge runtime)
  const rawUrl = process.env.MONGO_URL || process.env.MONGODB_URI || process.env.MONGO_URI || ''
  if (rawUrl && process.env.NEXT_PHASE !== 'phase-production-build') {
    try {
      if (cachedMongoDb) {
        await cachedMongoDb.command({ ping: 1 })
        return cachedMongoDb
      }
      const { MongoClient } = await import('mongodb')
      const client = new MongoClient(rawUrl, {
        serverSelectionTimeoutMS: 2000,
        connectTimeoutMS: 2000,
      })
      await client.connect()
      const dbName = process.env.DB_NAME || (rawUrl.match(/\/([a-zA-Z0-9_-]+)(\?|$)/)?.[1]) || 'test'
      const db = client.db(dbName)
      await db.command({ ping: 1 })
      cachedMongoClient = client
      cachedMongoDb = db
      return cachedMongoDb
    } catch {
      // MongoDB connection failed, fallback to in-memory
    }
  }

  // 3. Fallback to pre-seeded in-memory store
  return createInMemoryDb()
}
