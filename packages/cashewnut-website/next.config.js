/** @type {import('next').NextConfig} */
const withLinaria = require('next-with-linaria');

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/user-guide',
        destination: 'https://docs.cashewnut.com/user-guide/introduction',
        permanent: true,
      },
      {
        source: '/user-guide/section/:folder/:slug*',
        destination: 'https://docs.cashewnut.com/user-guide/:folder/:slug*',
        permanent: true,
      },
      {
        source: '/user-guide/:folder/:slug*',
        destination: 'https://docs.cashewnut.com/user-guide/:folder/:slug*',
        permanent: true,
      },

      {
        source: '/developers',
        destination: 'https://docs.cashewnut.com/developers/introduction',
        permanent: true,
      },
      {
        source: '/developers/section/:folder/:slug*',
        destination: 'https://docs.cashewnut.com/developers/:folder/:slug*',
        permanent: true,
      },
      {
        source: '/developers/:folder/:slug*',
        destination: 'https://docs.cashewnut.com/developers/:folder/:slug*',
        permanent: true,
      },
      {
        source: '/developers/:slug',
        destination: 'https://docs.cashewnut.com/developers/:slug',
        permanent: true,
      },

      {
        source: '/cashewnut-ui',
        destination: 'https://docs.cashewnut.com/cashewnut-ui/introduction',
        permanent: true,
      },
      {
        source: '/cashewnut-ui/section/:folder/:slug*',
        destination: 'https://docs.cashewnut.com/cashewnut-ui/:folder/:slug*',
        permanent: true,
      },
      {
        source: '/cashewnut-ui/:folder/:slug*',
        destination: 'https://docs.cashewnut.com/cashewnut-ui/:folder/:slug*',
        permanent: true,
      },
      {
        source: '/cashewnut-ui/:slug',
        destination: 'https://docs.cashewnut.com/cashewnut-ui/:slug',
        permanent: true,
      },
    ];
  },
};

module.exports = withLinaria(nextConfig);
