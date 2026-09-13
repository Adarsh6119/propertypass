export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
    ],
    sitemap: 'https://propertypass.in/sitemap.xml',
    host: 'https://propertypass.in',
  };
}
