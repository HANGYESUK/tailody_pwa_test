import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import * as path from "path";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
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
