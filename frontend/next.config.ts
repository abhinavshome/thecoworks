import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["res.cloudinary.com"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.thecoworks.com",
          },
        ],
        destination: "https://thecoworks.com/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
