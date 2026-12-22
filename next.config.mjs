/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/literature/:path*',
        destination: '/articles/:path*',
        permanent: true,
      },
      {
        source: '/suchanaharu',
        destination: '/notices',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "english.nepalnews.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
