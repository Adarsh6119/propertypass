const dns = require('dns');
try { dns.setServers(['8.8.8.8', '1.1.1.1']); } catch(e){}
const { MongoClient } = require('mongodb');

const uri = 'mongodb+srv://adarshsingh4000_db_user:MySecurePass123@cluster0.uen24gj.mongodb.net/test?retryWrites=true&w=majority';

async function run() {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  const db = client.db('test');
  const props = await db.collection('properties').find({}).toArray();
  
  console.log('Total properties in test.properties:', props.length);
  props.forEach((p, i) => {
    console.log(`\nProperty #${i+1}:`);
    console.log(`  id: ${p.id || p._id}`);
    console.log(`  title: ${p.title}`);
    console.log(`  locality: ${p.locality}`);
    console.log(`  verification_status: ${p.verification_status}`);
    console.log(`  is_published: ${p.is_published}`);
    console.log(`  is_featured: ${p.is_featured}`);
    console.log(`  vda_approval_number: ${p.vda_approval_number}`);
    console.log(`  property_type: ${p.property_type}`);
  });

  await client.close();
}

run().catch(console.error);
