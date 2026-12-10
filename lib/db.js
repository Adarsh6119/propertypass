// ─── Lightweight Universal Database Adapter (Cloudflare D1 + In-Memory Fallback) ──
import { v4 as uuidv4 } from 'uuid'

let cachedD1Db = null
let d1TableEnsured = false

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
  async function ensureTable() {
    if (d1TableEnsured) return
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
      d1TableEnsured = true
    } catch {
      // Table may already exist
      d1TableEnsured = true
    }
  }

  function wrapCursorFromD1(name, query = {}, sortSpec = {}) {
    let skipCount = 0
    let limitCount = 50
    let currentSort = sortSpec

    const cursor = {
      sort: (s) => { currentSort = s; return cursor },
      skip: (n) => { skipCount = Number(n) || 0; return cursor },
      limit: (n) => { limitCount = Number(n) || 50; return cursor },
      project: () => cursor,
      toArray: async () => {
        await ensureTable()
        try {
          const { results } = await d1.prepare(
            `SELECT data FROM documents WHERE collection = ? ORDER BY created_at DESC LIMIT ?`
          ).bind(name, limitCount > 0 ? limitCount + skipCount : 50).all()

          let list = (results || []).map(r => typeof r.data === 'string' ? JSON.parse(r.data) : r.data)
          list = list.filter(item => matchQueryItem(item, query))
          if (currentSort && Object.keys(currentSort).length > 0) {
            list = sortItems(list, currentSort)
          }
          if (skipCount > 0) {
            list = list.slice(skipCount)
          }
          if (limitCount > 0) {
            list = list.slice(0, limitCount)
          }
          return list
        } catch (err) {
          console.warn(`[D1] toArray error on collection ${name}:`, err.message)
          return []
        }
      }
    }
    return cursor
  }

  return {
    engine: 'd1',

    collection: (name) => ({
      find: (query = {}) => wrapCursorFromD1(name, query),

      findOne: async (query = {}) => {
        await ensureTable()
        try {
          if (query.id || query._id) {
            const targetId = String(query.id || query._id)
            const row = await d1.prepare(
              `SELECT data FROM documents WHERE collection = ? AND id = ? LIMIT 1`
            ).bind(name, targetId).first()
            if (row && row.data) {
              const doc = typeof row.data === 'string' ? JSON.parse(row.data) : row.data
              if (matchQueryItem(doc, query)) return doc
            }
            return null
          }
          const { results } = await d1.prepare(
            `SELECT data FROM documents WHERE collection = ? ORDER BY created_at DESC`
          ).bind(name).all()
          const list = (results || []).map(r => typeof r.data === 'string' ? JSON.parse(r.data) : r.data)
          return list.find(item => matchQueryItem(item, query)) || null
        } catch (err) {
          console.warn(`[D1] findOne error on ${name}:`, err.message)
          return null
        }
      },

      insertOne: async (doc) => {
        await ensureTable()
        const id = doc.id || doc._id || uuidv4()
        const cleanDoc = { ...doc, id }
        delete cleanDoc._id
        const now = new Date().toISOString()
        const toIso = (val) => {
          if (!val) return now
          if (val instanceof Date) return val.toISOString()
          if (typeof val === 'string') return val
          return String(val)
        }
        const created_at = toIso(cleanDoc.created_at || cleanDoc.createdAt)
        const updated_at = toIso(cleanDoc.updated_at || cleanDoc.updatedAt)
        cleanDoc.created_at = created_at
        cleanDoc.updated_at = updated_at
        await d1.prepare(
          `INSERT OR REPLACE INTO documents (collection, id, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`
        ).bind(name, String(id), JSON.stringify(cleanDoc), created_at, updated_at).run()
        return { insertedId: id }
      },

      updateOne: async (query, update, opts = {}) => {
        await ensureTable()
        try {
          let row = null
          const targetId = query.id || query._id
          if (targetId) {
            row = await d1.prepare(
              `SELECT data FROM documents WHERE collection = ? AND id = ? LIMIT 1`
            ).bind(name, String(targetId)).first()
          }
          let doc = row && row.data ? (typeof row.data === 'string' ? JSON.parse(row.data) : row.data) : null

          if (!doc) {
            const { results } = await d1.prepare(
              `SELECT data FROM documents WHERE collection = ? ORDER BY created_at DESC`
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
            if (update.$inc) {
              for (let k in update.$inc) {
                doc[k] = (doc[k] || 0) + Number(update.$inc[k])
              }
            }
            const now = new Date().toISOString()
            doc.updated_at = now
            const createdAtStr = doc.created_at instanceof Date ? doc.created_at.toISOString() : String(doc.created_at || now)
            doc.created_at = createdAtStr
            const id = doc.id || doc._id || uuidv4()
            await d1.prepare(
              `INSERT OR REPLACE INTO documents (collection, id, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?)`
            ).bind(name, String(id), JSON.stringify(doc), createdAtStr, now).run()
            return { modifiedCount: 1 }
          }
          return { modifiedCount: 0 }
        } catch (err) {
          console.warn(`[D1] updateOne error on ${name}:`, err.message)
          return { modifiedCount: 0 }
        }
      },

      deleteOne: async (query) => {
        await ensureTable()
        try {
          if (query.id || query._id) {
            const res = await d1.prepare(
              `DELETE FROM documents WHERE collection = ? AND id = ?`
            ).bind(name, String(query.id || query._id)).run()
            return { deletedCount: res.meta?.changes || 1 }
          }
          return { deletedCount: 0 }
        } catch (err) {
          console.warn(`[D1] deleteOne error on ${name}:`, err.message)
          return { deletedCount: 0 }
        }
      },

      countDocuments: async (query = {}) => {
        await ensureTable()
        try {
          const row = await d1.prepare(
            `SELECT count(*) as count FROM documents WHERE collection = ?`
          ).bind(name).first()
          return row?.count || 0
        } catch {
          return 0
        }
      }
    }),

    listCollections: async () => {
      await ensureTable()
      try {
        const { results } = await d1.prepare(`SELECT DISTINCT collection as name FROM documents`).all()
        return results || []
      } catch {
        return []
      }
    }
  }
}

// ─── Fast In-Memory Fallback Store (Local development & build) ─────────────────
const inMemoryStore = {}

export function createInMemoryDb() {
  return {
    engine: 'in-memory',
    collection: (name) => {
      if (!inMemoryStore[name]) inMemoryStore[name] = []
      const list = inMemoryStore[name]
      return {
        find: (query = {}) => wrapCursor(list.filter(item => matchQueryItem(item, query))),
        findOne: async (query = {}) => list.find(item => matchQueryItem(item, query)) || null,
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
          if (item && update.$inc) {
            for (let k in update.$inc) {
              item[k] = (item[k] || 0) + Number(update.$inc[k])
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

// ─── Main Database Getter (Zero-overhead: D1 Native -> In-Memory) ─────────────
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

  // 2. Return lightweight in-memory store
  return createInMemoryDb()
}
