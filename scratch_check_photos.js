const { getInitialProperties } = require('./app/data/properties-data');

async function checkProps() {
    const props = await getInitialProperties();
    console.log("Total props returned:", props.length);
    props.forEach((p, i) => {
        console.log(`Prop ${i} (${p.title}): photos count = ${p.photos?.length || 0}`);
        if (p.photos) {
            p.photos.forEach((ph, j) => {
                console.log(`   photo ${j} len: ${ph.length}, startsWith: ${ph.substring(0, 40)}...`);
            });
        }
    });
}

checkProps();
