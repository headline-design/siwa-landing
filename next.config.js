/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
          {
            hostname: "www.google.com",
          },
          {
            hostname: "192.168.1.160",
          },
          {
            hostname: "pbs.twimg.com",
          },
          {
            hostname: "6oqt3m2oqcmu1rpz.public.blob.vercel-storage.com",
          },
        ],
      },
};

module.exports = nextConfig;
