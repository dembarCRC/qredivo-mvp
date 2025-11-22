/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["i18next", "react-i18next", "i18next-browser-languagedetector"],
};

export default nextConfig;