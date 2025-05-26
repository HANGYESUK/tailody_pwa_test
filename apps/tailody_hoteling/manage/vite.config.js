import { defineConfig } from "vite";
import react from "@vitejs/plugin-react"; // swc가 아닌 일반 react 플러그인 사용
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import tsconfigPaths from "vite-tsconfig-paths";
var __filename = fileURLToPath(import.meta.url);
var __dirname = dirname(__filename);
export default defineConfig({
    plugins: [react(), tsconfigPaths()],
    resolve: {
        alias: {
            "@": resolve(__dirname, "./src"),
            "@repo/api": resolve(__dirname, "../../../packages/api"),
        },
    },
    optimizeDeps: {
        include: ["@repo/ui"],
    },
    build: {
        commonjsOptions: {
            include: [/@repo\/ui/, /node_modules/],
        },
    },
});
