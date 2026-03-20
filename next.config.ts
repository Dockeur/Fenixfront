import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'backend.fenix-book.com',
        port: '',
        pathname: '/images/**',
      },
    ],
    // CORRECTION: Enlevez le protocole 'https://' et gardez uniquement le hostname
    domains: ['backend.fenix-book.com'], 
  },
};

export default nextConfig;