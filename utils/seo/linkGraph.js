import { localities } from '../../app/data/localities';
import { vdaLocalities } from '../../app/data/vda-localities';

// Core Pillar Pages (PARENT LEVEL)
export const PILLAR_PAGES = [
    { 
        url: '/plot-verification-varanasi', 
        label: 'Varanasi Plot Verification',
        keywords: ['verify plot', 'property verification', 'land verification in varanasi', 'safe property varanasi', 'legal check', 'varanasi plots'] 
    },
    { 
        url: '/verified-properties-under-50-lakh-varanasi', 
        label: 'Verified Plots Under 50 Lakh',
        keywords: ['plots under 50 lakh varanasi', 'budget land varanasi', 'affordable plots in kashi', 'cheap valid land', 'low cost plots'] 
    },
    { 
        url: '/vda-approved-hub', 
        label: 'VDA Approved Hub',
        keywords: ['vda approved plots', 'vda layout', 'varanasi development authority approved', 'authorized land varanasi', 'vda plots'] 
    },
    { 
        url: '/blog', 
        label: 'PropertyPass Blog',
        keywords: ['varanasi real estate news', 'property buying guide up', 'real estate blog kashi'] 
    }
];

// Dynamically build graph
let keywordToUrlMap = null;

export function getLinkGraph() {
    if (keywordToUrlMap) return keywordToUrlMap;

    keywordToUrlMap = new Map();

    // 1. Add Pillars (PARENT)
    PILLAR_PAGES.forEach(pillar => {
        pillar.keywords.forEach(kw => {
            keywordToUrlMap.set(kw.toLowerCase(), { 
                url: pillar.url, 
                type: 'pillar', 
                level: 'PARENT',
                base: pillar.label 
            });
        });
    });

    // 2. Add Localities (SAME & CHILD LEVEL)
    if (localities && Array.isArray(localities)) {
        localities.forEach(loc => {
            const url = `/plot-verification/${loc.slug}`;
            const name = loc.name;
            const lName = name.toLowerCase();
            
            // SAME LEVEL VARIATIONS
            const sameVariations = [
                `plot in ${lName}`,
                `land in ${lName}`,
                `${lName} real estate`,
                `verify plot in ${lName}`,
                `${lName} property`,
                `${lName} varanasi plots`,
                lName
            ];

            sameVariations.forEach(kw => {
                keywordToUrlMap.set(kw, { 
                    url, 
                    type: 'cluster_locality', 
                    level: 'SAME',
                    base: name 
                });
            });

            // CHILD LEVEL VARIATIONS (Long-tail)
            const childVariations = [
                { kw: `2 bhk in ${lName}`, anchor: `Buy 2 BHK residential plots in ${name} Varanasi` },
                { kw: `cheap plots in ${lName}`, anchor: `Verified cheap plots in ${name} for sale` },
                { kw: `budget land in ${lName}`, anchor: `Affordable and safe land in ${name} area` },
                { kw: `verified plots ${lName}`, anchor: `100% Verified plots in ${name} near BHU/Airport` },
                { kw: `vda plots in ${lName}`, anchor: `VDA approved layouts and plots in ${name}` }
            ];

            childVariations.forEach(v => {
                keywordToUrlMap.set(v.kw, { 
                    url, 
                    type: 'cluster_locality', 
                    level: 'CHILD',
                    base: name,
                    customAnchor: v.anchor
                });
            });
        });
    }

    return keywordToUrlMap;
}

/**
 * Returns a highly optimized, SEO-rich anchor text.
 * @param {object} node The graph node containing URL and level info.
 * @param {string} matchedKeyword The exact keyword found in text.
 */
export function getOptimizedAnchor(node, matchedKeyword) {
    // If it's a CHILD level node with a pre-defined rich anchor, use it 70% of the time
    if (node.level === 'CHILD' && node.customAnchor && Math.random() < 0.7) {
        return node.customAnchor;
    }

    const name = node.base;
    const rand = Math.random();
    
    if (node.level === 'PARENT') {
        const parentAnchors = [
            `Verify your property with ${name}`,
            `Check ${name} for legal safety`,
            `Explore ${name} guide 2026`,
            `Safe ${name} listings in Varanasi`
        ];
        return parentAnchors[Math.floor(Math.random() * parentAnchors.length)];
    }

    // SAME / Default Rich Anchors
    const richAnchors = [
        `Buy verified plots in ${name} Varanasi`,
        `Verified land in ${name} near key landmarks`,
        `Residential property in ${name} with VDA check`,
        `Invest in safe plots in ${name} area`,
        `Legal document check for ${name} property`
    ];

    if (rand < 0.8) {
        return richAnchors[Math.floor(Math.random() * richAnchors.length)];
    } 

    // 20% fallback to the matched keyword for natural feel
    return matchedKeyword.charAt(0).toUpperCase() + matchedKeyword.slice(1);
}
