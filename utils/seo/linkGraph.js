import { localities } from '../../app/data/localities';
import { vdaLocalities } from '../../app/data/vda-localities';

// Core Pillar Pages
export const PILLAR_PAGES = [
    { url: '/plot-verification-varanasi', keywords: ['verify plot', 'property verification', 'land verification in varanasi', 'safe property varanasi', 'legal check'] },
    { url: '/verified-properties-under-50-lakh-varanasi', keywords: ['plots under 50 lakh varanasi', 'budget land varanasi', 'affordable plots in kashi', 'cheap valid land'] },
    { url: '/vda-approved-hub', keywords: ['vda approved plots', 'vda layout', 'varanasi development authority approved', 'authorized land varanasi'] },
    { url: '/blog', keywords: ['varanasi real estate news', 'property buying guide up', 'real estate blog kashi'] }
];

// Dynamically build graph
let keywordToUrlMap = null;

export function getLinkGraph() {
    if (keywordToUrlMap) return keywordToUrlMap;

    keywordToUrlMap = new Map();

    // 1. Add Pillars
    PILLAR_PAGES.forEach(pillar => {
        pillar.keywords.forEach(kw => keywordToUrlMap.set(kw.toLowerCase(), { url: pillar.url, type: 'pillar', base: kw }));
    });

    // 2. Add Localities (Cluster Pages)
    if (localities && Array.isArray(localities)) {
        localities.forEach(loc => {
            const url = `/plot-verification/${loc.slug}`;
            const name = loc.name.toLowerCase();
            
            // Generate semantic variations for localities
            const variations = [
                `plot in ${name}`,
                `land in ${name}`,
                `${name} real estate`,
                `verify plot in ${name}`,
                `${name} property`,
                `${name} varanasi plots`
            ];

            variations.forEach(kw => keywordToUrlMap.set(kw, { url, type: 'cluster_locality', base: name }));
            keywordToUrlMap.set(name, { url, type: 'cluster_locality', base: name }); // The exact name itself
        });
    }

    return keywordToUrlMap;
}

/**
 * Returns a weighted random anchor text based on the 30% Exact, 40% Partial, 30% Generic rule.
 * @param {string} targetUrl The URL we are linking to.
 * @param {string} baseKeyword The exact semantic keyword matched.
 */
export function getOptimizedAnchor(targetUrl, baseKeyword) {
    const rand = Math.random();
    
    // 30% Exact Match
    if (rand < 0.30) {
        return baseKeyword; 
    } 
    // 40% Partial Match
    else if (rand < 0.70) {
        const partials = [
            `read more about ${baseKeyword}`,
            `guide to ${baseKeyword}`,
            `details for ${baseKeyword}`,
            `explore ${baseKeyword}`
        ];
        return partials[Math.floor(Math.random() * partials.length)];
    } 
    // 30% Generic Natural
    else {
        const generics = [
            "click here to learn more",
            "view full details",
            "read the complete guide",
            "check latest updates",
            "see this related article"
        ];
        return generics[Math.floor(Math.random() * generics.length)];
    }
}
