import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        // 将 /uploads/** 请求代理到 view-web，由其 StaticResourceConfig 提供图片
        source: "/uploads/:path*",
        destination: "http://localhost:8080/uploads/:path*",
      },
    ]
  },
}

export default nextConfig
