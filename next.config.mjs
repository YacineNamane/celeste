const nextConfig = {
  images: {
    qualities: [75, 95],
    formats: ["image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/mbua096m/production/**",
      },
    ],
  },
};

export default nextConfig;
