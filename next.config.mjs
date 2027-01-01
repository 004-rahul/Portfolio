/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  ...(process.env.PORTFOLIO_STATIC_EXPORT === "1" ? { output: "export" } : {}),
};
export default nextConfig;
