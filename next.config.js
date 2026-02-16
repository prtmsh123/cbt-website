/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Completely disable SWC to fix DLL initialization error on 32-bit Windows
  swcMinify: false,
  // Disable Turbo completely
  experimental: {
    forceSwcTransforms: false,
  },
}

module.exports = nextConfig
