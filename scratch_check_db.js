const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (e) {}

const { MongoClient } = require('mongodb');

const uri = 'mongodb+srv://adarshsingh4000_db_user:Pass%40123@cluster0.uen24gj.mongodb.net/propertypass?retryWrites=true&w=majority&tls=true';

async function run() {
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000,
  });
  await client.connect();
  const db = client.db('propertypass');
  const props = await db.collection('properties').find({}).toArray();
  console.log('Total properties in DB:', props.length);
  props.forEach((p, i) => {
    console.log(`Prop ${i}: id=${p.id || p._id}, title=${p.title}`);
    console.log(`  photos count: ${p.photos ? p.photos.length : 0}`);
    if (p.photos && p.photos.length > 0) {
      p.photos.forEach((ph, j) => {
        console.log(`   photo ${j}: type=${typeof ph}, len=${ph ? ph.length : 0}, startsWith=${ph ? ph.substring(0, 50) : ''}`);
      });
    }
  });
  await client.close();
}
run().catch(console.error);
