/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Запросы /api уходят на Express ЛР11, чтобы форма отзывов ходила на тот же origin
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://127.0.0.1:5318/api/:path*",
      },
    ];
  },
};

export default nextConfig;
