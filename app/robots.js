export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: 'https://propertypass.in/sitemap.xml',
    host: 'https://propertypass.in',
  };
}
