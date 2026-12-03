import type { NextConfig } from 'next';

const config: NextConfig = {
  // Standalone output is used by the Docker image; native Vercel builds use the default output.
  output: process.env.CONTAINER_BUILD === '1' ? 'standalone' : undefined,
  poweredByHeader: false,
};

export default config;
