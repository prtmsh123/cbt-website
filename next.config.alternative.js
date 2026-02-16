/** @type {import('next').NextConfig} */
// Alternative config that completely disables SWC
// Rename this to next.config.js if SWC continues to fail
const nextConfig = {
  reactStrictMode: true,
  swcMinify: false,
  // Disable SWC completely
  experimental: {
    swcTraceProfiling: false,
  },
}

module.exports = nextConfig
