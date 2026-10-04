const dns = require('dns');
try { dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']); } catch(e){}

process.env.MONGO_URL = "mongodb+srv://adarshsingh4000_db_user:MySecurePass123@cluster0.uen24gj.mongodb.net/test?retryWrites=true&w=majority";
process.env.DB_NAME = "test";

async function testGetProps() {
  console.log('Testing properties-data fetch with Google DNS...');
  const { getInitialProperties } = await import('./app/data/properties-data.js');
  const props = await getInitialProperties();
  console.log(`Fetched ${props.length} properties:`);
  props.forEach((p, i) => {
    console.log(`${i+1}. [${p.id}] ${p.title} | Locality: ${p.locality} | Price: ₹${p.price}`);
  });
}

testGetProps();
