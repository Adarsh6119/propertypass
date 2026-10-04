const dns = require('dns');
try { dns.setServers(['8.8.8.8', '1.1.1.1']); } catch(e){}

const { MongoClient } = require('mongodb');
const uri = "mongodb+srv://adarshsingh4000_db_user:MySecurePass123@cluster0.uen24gj.mongodb.net/test?retryWrites=true&w=majority";

async function testExactQuery() {
  console.log('Testing exact properties-data query on Atlas...');
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
  try {
    await client.connect();
    const db = client.db('test');
    console.log('Running query with sort...');
    const query = {
      $or: [
        { verification_status: 'verified' },
        { is_published: true }
      ]
    };
    const properties = await db.collection('properties').find(query).sort({ is_featured: -1, created_at: -1 }).toArray();
    console.log(`SUCCESS! Found ${properties.length} properties:`);
    properties.forEach((p, i) => {
      console.log(`${i+1}. [${p.id}] "${p.title}" | Locality: ${p.locality} | Type: ${p.property_type} | Published: ${p.is_published}`);
    });
  } catch (err) {
    console.error('Exact Query Error:', err);
  } finally {
    await client.close();
  }
}

testExactQuery();
