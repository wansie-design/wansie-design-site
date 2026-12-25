import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [new URL("https://images.microcms-assets.io/**")],
  },
  // www なしで開かれたら www 付きへ転送する（同じページが2つの住所にならないように）
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "mid-group.design" }],
        destination: "https://www.mid-group.design/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
