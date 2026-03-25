/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  // Transpile leaflet for SSR compatibility
  transpilePackages: ["react-leaflet"],
};

module.exports = nextConfig;
