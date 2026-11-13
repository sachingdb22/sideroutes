/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sideroutes.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
