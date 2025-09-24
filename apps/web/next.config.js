/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  transpilePackages: ['@kaayda-pandit/ui', '@kaayda-pandit/types', '@kaayda-pandit/utils'],
  images: {
    domains: ['lh3.googleusercontent.com'],
  },
}

module.exports = nextConfig
