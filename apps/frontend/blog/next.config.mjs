/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // ESLint runs as its own Turbo task; Next 15 cannot serialize this flat config.
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
