/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pbs.twimg.com',
      },
      {
        protocol: 'https',
        hostname: 'api.dicebear.com',
      },
    ],
  },
  // Vercel için optimize edilmiş ayarlar
  reactStrictMode: true,
  swcMinify: true,
}

module.exports = nextConfig
