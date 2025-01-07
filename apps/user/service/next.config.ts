import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    transpilePackages: ["@repo/ui"],
    experimental: {
        externalDir: true // 프로젝트 루트 외부의 파일도 읽을 수 있게 함
    },
};

export default nextConfig;
