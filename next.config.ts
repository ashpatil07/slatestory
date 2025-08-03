import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',  
  images: {
    unoptimized: true,
    domains: [
      "localhost", 
    ],
  },

  
};

export default nextConfig;
