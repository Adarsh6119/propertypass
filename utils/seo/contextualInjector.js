import { getLinkGraph, getOptimizedAnchor } from './linkGraph';

/**
 * Injects contextual internal links into a raw HTML string safely.
 * @param {string} html - The original raw HTML content (e.g., Blog Post Body)
 * @param {number} maxLinks - The maximum number of links to inject per page to prevent spam.
 * @param {string} excludeUrl - Optional URL to exclude (current page URL) to avoid self-linking.
 * @returns {string} - The modified HTML string with SEO links inserted.
 */
export function injectContextualLinks(html, maxLinks = 5, excludeUrl = "") {
    if (!html) return html;

    const graph = getLinkGraph();
    let injectedHtml = html;
    let linksInjected = 0;
    
    // Sort keywords by length descending so we match longer, more specific phrases first.
    // E.g., match "plot in sigra varanasi" before "sigra"
    const keywords = Array.from(graph.keys()).sort((a, b) => b.length - a.length);

    // To prevent linking multiple times to the same URL in one post
    const usedUrls = new Set();
    const activeDomainStr = "propertypass.in"; // don't replace if it's already an active domain link

    for (const keyword of keywords) {
        if (linksInjected >= maxLinks) break;

        const node = graph.get(keyword);
        if (usedUrls.has(node.url)) continue; // Keep topical focus spread out
        if (excludeUrl && node.url === excludeUrl) continue; // Skip links pointing to the current page

        // Safe HTML text replacement RegExp:
        // Match the keyword as a whole word, BUT only if it is NOT inside an existing HTML tag (e.g., <...keyword...>)
        // and NOT inside an anchor tag.
        // This is a complex problem in raw regex, but a standard approach is parsing out tags.
        
        // A placeholder-based approach to protect existing tags from being touched
        const tagRegex = /(<[^>]+>)/g;
        const parts = injectedHtml.split(tagRegex);
        
        let didInject = false;
        let inAnchor = false;
        
        // Only modify text nodes outside of existing <a> tags
        for (let i = 0; i < parts.length; i++) {
            if (parts[i].toLowerCase().startsWith('<a ')) {
                inAnchor = true;
                continue;
            }
            if (parts[i].toLowerCase() === '</a>') {
                inAnchor = false;
                continue;
            }
            if (parts[i].startsWith('<')) {
                // Other tags, skip text
                continue;
            }

            if (inAnchor) continue; // Do not inject links inside an existing link

            // Skip very short text parts (like whitespace)
            if (parts[i].trim().length < 3) continue;

            const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // Escape regex chars
            const kwRegex = new RegExp(`\\b(${escapedKeyword})\\b`, 'i');
            
            if (kwRegex.test(parts[i])) {
                // Decide which anchor text strategy to use
                const anchorText = getOptimizedAnchor(node.url, keyword);
                
                parts[i] = parts[i].replace(kwRegex, `<a href="${node.url}" class="text-green-600 hover:text-green-800 underline font-semibold transition-colors" title="${anchorText}">$1</a>`);
                
                usedUrls.add(node.url);
                linksInjected++;
                didInject = true;
                
                // Break to avoid replacing multiple elements of the same split
                // We recreate the parts array and restart if necessary but since we inject 
                // only once per keyword, we break from the parts loop and move to the next keyword.
                break;
            }
        }

        if (didInject) {
             injectedHtml = parts.join('');
        }
    }

    return injectedHtml;
}
