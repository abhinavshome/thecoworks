// next.config.ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // ▶ Skip ESLint errors during `next build`
  // eslint: {
  //   ignoreDuringBuilds: true,
  // },

  // ▶ Your existing image domains
  images: {
    domains: ['i.scdn.co', 'res.cloudinary.com'],
  },
}

export default nextConfig
