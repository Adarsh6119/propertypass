const fs = require('fs');

async function main() {
    console.log("Fetching https://propertypass.in/vda-approved-hub ...");
    const res = await fetch('https://propertypass.in/vda-approved-hub');
    const html = await res.text();
    console.log("Total HTML length:", html.length, "bytes (" + (html.length / (1024*1024)).toFixed(2) + " MB)");

    // Check images base64 or inline data
    const base64Matches = html.match(/data:image\/[^;]+;base64,[^"'\s>]+/g) || [];
    console.log("Base64 images count:", base64Matches.length);
    let totalBase64Len = 0;
    base64Matches.forEach(b => totalBase64Len += b.length);
    console.log("Total Base64 images size:", (totalBase64Len / (1024*1024)).toFixed(2), "MB");

    // Check script tags
    const scriptMatches = html.match(/<script[\s\S]*?<\/script>/g) || [];
    console.log("Script tags count:", scriptMatches.length);
    scriptMatches.forEach((s, idx) => {
        if (s.length > 100000) {
            console.log(`Script ${idx} size: ${(s.length / (1024*1024)).toFixed(2)} MB, preview: ${s.substring(0, 100)}...`);
        }
    });
}

main().catch(console.error);
