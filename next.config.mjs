/** @type {import('next').NextConfig} */

const nextConfig = {
  images: {
    // remotePatterns: [
    //   {
    //     protocol: 'https',
    //     hostname: '**',
    //   },
    // ],
    domains: ['testapi.timex.mn'],
  },
  output: 'standalone',
};

export default nextConfig;
