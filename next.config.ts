import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Required for PWA: allow service worker at /sw.js
  headers: async () => [
    {
      source: '/sw.js',
      headers: [
        { key: 'Service-Worker-Allowed', value: '/' },
        { key: 'Cache-Control', value: 'no-cache' },
      ],
    },
  ],
};

export default nextConfig;
