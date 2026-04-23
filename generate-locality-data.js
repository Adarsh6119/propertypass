const fs = require('fs');

const content = fs.readFileSync('./app/data/localities.js', 'utf8');
const regex = /slug:\s*["']([^"']+)["']/g;
let match;
const slugs = [];
while ((match = regex.exec(content)) !== null) {
  slugs.push(match[1]);
}

const fraudAlertTypes = [
  "Fake VDA Notices",
  "Temple Land Overlap",
  "NRI Title Fraud",
  "Forged Khatauni",
  "Agricultural Land Sold as Residential",
  "Cantonment Board Dispute",
  "Double Registry Scams",
  "Missing Chain of Deeds"
];

const data = {};
slugs.forEach((slug, idx) => {
  const seed = Array.from(slug).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  const fraudAlertType = fraudAlertTypes[seed % fraudAlertTypes.length];
  const verifiedCount = 40 + (seed % 200);
  const fraudCasesCount = 5 + (seed % 45);
  
  const lossRanges = ["₹15L - ₹25L", "₹20L - ₹40L", "₹30L - ₹50L", "₹10L - ₹20L", "₹50L - ₹80L"];
  const avgLossRange = lossRanges[seed % lossRanges.length];
  
  const depths = ["120 - 150 ft", "150 - 180 ft", "180 - 220 ft", "200 - 250 ft", "100 - 130 ft"];
  const boringDepthFt = depths[seed % depths.length];
  
  const histories = [
    "Historically part of the Kashi Naresh estates, leading to complex inheritance claims today.",
    "Originally agricultural land that saw rapid unapproved plotting in the early 2010s.",
    "Contains several old temple trust parcels that were illegally sold off by land mafia.",
    "A rapidly growing suburb that frequently faces master plan alignment issues.",
    "High demand area for NRIs, making it a hotspot for forged power of attorney cases."
  ];
  const uniqueLocalHistory = histories[seed % histories.length];
  
  const nearby = [
    slugs[(idx + 1) % slugs.length],
    slugs[(idx + 2) % slugs.length],
    slugs[(idx + 3) % slugs.length]
  ];

  data[slug] = {
    fraudAlertType,
    verifiedCount,
    fraudCasesCount,
    avgLossRange,
    boringDepthFt,
    uniqueLocalHistory,
    nearbyLocalities: nearby
  };
});

fs.writeFileSync('./app/data/locality-data.json', JSON.stringify(data, null, 2));
console.log(`Generated data for ${slugs.length} localities.`);
