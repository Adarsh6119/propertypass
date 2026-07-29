import { getLinkGraph, getOptimizedAnchor } from './linkGraph';

/**
 * Injects contextual internal links into a raw HTML string safely.
 * @param {string} html - The original raw HTML content (e.g., Blog Post Body)
 * @param {number} maxLinks - The maximum number of links to inject per page to prevent spam.
 * @param {string} excludeUrl - Optional URL to exclude (current page URL) to avoid self-linking.
 * @returns {string} - The modified HTML string with SEO links inserted.
 */
export function injectContextualLinks(html, maxLinks = 12, excludeUrl = "") {
    if (!html) return html;

    const graph = getLinkGraph();
    let injectedHtml = html;
    let linksInjected = 0;
    
    // Sort keywords by length descending so we match longer, more specific phrases first (CHILD level priority).
    const keywords = Array.from(graph.keys()).sort((a, b) => b.length - a.length);

    const usedUrls = new Set();
    
    // Minimum characters between links to avoid over-stuffing
    const MIN_CHAR_GAP = 120; 
    let lastLinkPos = -999;

    for (const keyword of keywords) {
        if (linksInjected >= maxLinks) break;

        const node = graph.get(keyword);
        if (usedUrls.has(node.url)) continue; 
        if (excludeUrl && node.url === excludeUrl) continue;

        const tagRegex = /(<[^>]+>)/g;
        const parts = injectedHtml.split(tagRegex);
        
        let didInject = false;
        let inAnchor = false;
        let currentTextPos = 0;
        
        for (let i = 0; i < parts.length; i++) {
            if (parts[i].toLowerCase().startsWith('<a ')) {
                inAnchor = true;
                currentTextPos += parts[i].length;
                continue;
            }
            if (parts[i].toLowerCase() === '</a>') {
                inAnchor = false;
                currentTextPos += parts[i].length;
                continue;
            }
            if (parts[i].startsWith('<')) {
                currentTextPos += parts[i].length;
                continue;
            }

            if (inAnchor) {
                currentTextPos += parts[i].length;
                continue;
            }

            if (parts[i].trim().length < 3) {
                currentTextPos += parts[i].length;
                continue;
            }

            // Check if we are too close to the last injected link
            if (currentTextPos - lastLinkPos < MIN_CHAR_GAP) {
                currentTextPos += parts[i].length;
                continue;
            }

            const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const kwRegex = new RegExp(`\\b(${escapedKeyword})\\b`, 'i');
            
            if (kwRegex.test(parts[i])) {
                const anchorText = getOptimizedAnchor(node, keyword);
                
                parts[i] = parts[i].replace(kwRegex, `<a href="${node.url}" class="text-green-600 hover:text-green-800 underline font-semibold transition-colors" title="${anchorText}">${anchorText}</a>`);
                
                usedUrls.add(node.url);
                linksInjected++;
                didInject = true;
                lastLinkPos = currentTextPos; 
                break;
            }
            currentTextPos += parts[i].length;
        }

        if (didInject) {
             injectedHtml = parts.join('');
        }
    }

    return injectedHtml;
}
