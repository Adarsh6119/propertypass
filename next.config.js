const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch (e) {
  // Ignore DNS errors if unsupported
}

// Old or mistyped URLs that Google still has on record (from Search Console).
// Each one now 301s to the live page instead of returning 404.
const ANAND_KASHI = '/blog/anand-kashi-township-varanasi-plot-price-size-location';
const KALLIPUR = '/blog/vda-kallipur-residential-plot-scheme-varanasi-eligibility-price-guide';
const legacyRedirects = [
  ['/blog/anand-kashi-township-plot-price-size-location', ANAND_KASHI],
  ['/blog/anand-kashi-township-varanasi-plot-size-location', ANAND_KASHI],
  ['/blog/anand-kashi-township-varanasi-plot-price-size-light', ANAND_KASHI],
  ['/blog/anand-kashi-township-varanasi-plot-price-size-location-full', ANAND_KASHI],
  ['/blog/anand_kashi-township-varanasi-plot-price-size-location', ANAND_KASHI],
  ['/blog/vda-kallipur-residential-plot-price-size-location', KALLIPUR],
  ['/blog/vda-kallipur-plot-scheme-varanasi-eligibility-price-guide', KALLIPUR],
  ['/blog/propertypass-in-blog-vda-khatauni-naksha-verification-fake-layout-guide', '/blog/vda-khatauni-naksha-verification-fake-layout-guide'],
  ['/blog/sports-city-ganjari-vda-township-cricket-stadium-guide', '/blog/sports-city-ganjari-varanasi-vda-township-cricket-stadium-guide'],
  ['/blog/vda-plot-vs-private-colongy-plot-varanasi-investment-guide', '/blog/vda-plot-vs-private-colony-plot-varanasi-investment-guide'],
  ['/blog/property-fraud-varanasi-check-red-flags', '/blog/property-fraud-varanasi'],
  ['/plot-verification/bhelupur-varanasi-vda-title-check-propertypass', '/plot-verification/bhelupur-varanasi'],
  ['/residential-land-in-varanasi-2026-verified-listings', '/residential-plot-in-varanasi'],
  ['/guides/circle-rate-harahua', '/guides/circle-rate-harhua'],
  ['/guides/circle-rate-meerapur-basahi', '/guides/circle-rate-mirapur-basahi'],
  ['/guides/circle-rate-sigraul', '/guides/circle-rate-sikraul'],
  ['/plots-for-sale-in-bhelupura-varanasi', '/plots-for-sale-in-bhelupur-varanasi'],
  ['/blog/property-registry-process-varanasi', '/registry-process-in-varanasi'],
];

const nextConfig = {
  output: 'standalone',

  async redirects() {
    return [
      ...legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true })),
      // /property-in-<locality>-varanasi was listed in the sitemap but never existed (404).
      // Send it to the listing page that covers the same search.
      { source: '/property-in-:locality', destination: '/plots-for-sale-in-:locality', permanent: true },
    ];
  },

  env: {
    VERCEL_BYPASS_FALLBACK_OVERSIZED_ERROR: '1',
  },

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
  },

  experimental: {
    // Remove if not using Server Components
    serverComponentsExternalPackages: ['mongodb'],

    serverActions: {
      bodySizeLimit: '10mb',
    },
  },

  webpack(config, { dev }) {
    if (dev) {
      // Reduce CPU/memory from file watching
      config.watchOptions = {
        poll: 2000,
        aggregateTimeout: 300,
        ignored: ['**/node_modules'],
      };
    }

    return config;
  },

  onDemandEntries: {
    maxInactiveAge: 10000,
    pagesBufferLength: 2,
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'ALLOWALL',
          },
          {
            key: 'Content-Security-Policy',
            value: 'frame-ancestors *;',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: process.env.CORS_ORIGINS || '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: '*',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;