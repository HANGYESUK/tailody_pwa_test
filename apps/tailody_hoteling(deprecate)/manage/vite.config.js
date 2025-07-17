import { defineConfig } from "vite";
import react from "@vitejs/plugin-react"; // swc가 아닌 일반 react 플러그인 사용
import { resolve } from "path";
import tsconfigPaths from "vite-tsconfig-paths";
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
