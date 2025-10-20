import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import * as path from "path";
import tsconfigPaths from "vite-tsconfig-paths";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    VitePWA({
      registerType: "autoUpdate",
      workbox: {
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5MB로 확대
      },
      manifest: {
        name: "Tailody Hosting",
        short_name: "TH",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        icons: [
          { src: "/icons/192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/512.png", sizes: "512x512", type: "image/png" },
        ],
      },
    }),
  ],
  base: "/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@repo/api": path.resolve(__dirname, "../../packages/api"),
      "@repo/ui": path.resolve(__dirname, "../../packages/ui"),
    },
  },
  optimizeDeps: {
    include: ["@repo/ui", "@repo/api"],
  },
  build: {
    commonjsOptions: {
      include: [/@repo\/ui/, /node_modules/],
    },
  },
});
