import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ["@repo/ui"],
  output: "export",
  images: {
    unoptimized: true,
  },
  assetPrefix: "/",
  trailingSlash: true,
  optimizeFonts: true,
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(woff|woff2|eot|ttf|otf)$/,
      use: {
        loader: "file-loader",
        options: {
          name: "static/fonts/[name].[hash].[ext]",
        },
      },
    });
    return config;
  },
  experimental: {
    externalDir: true,
  },
};

export default nextConfig;
