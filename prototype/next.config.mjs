/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pitch console — keep the build forgiving so a demo never blocks on a lint nit.
  eslint: { ignoreDuringBuilds: true },
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
