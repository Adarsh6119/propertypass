const dns = require('dns');
try { dns.setServers(['8.8.8.8', '1.1.1.1']); } catch(e){}

async function testLiveApi() {
  console.log('Fetching https://propertypass.in/api/properties/public ...');
  try {
    const res = await fetch('https://propertypass.in/api/properties/public');
    console.log('Status code:', res.status);
    const json = await res.json();
    console.log('API Response:', JSON.stringify(json, null, 2));
  } catch (err) {
    console.error('Error fetching live API:', err.message);
  }
}

testLiveApi();
