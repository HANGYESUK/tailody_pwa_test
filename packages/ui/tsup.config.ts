// packages/ui/tsup.config.ts
import { defineConfig } from "tsup";
import * as fs from 'fs';

export default defineConfig({
    entry: ["src/index.ts"],
    // format: ["cjs", "esm"],
    dts: true,
    splitting: false,
    sourcemap: true,
    clean: true,
    external: ["react", "react-dom"],
    outDir: "dist",
    injectStyle: false,
    onSuccess: async () => {
        // CSS 파일을 dist 폴더로 복사
        const css = await fs.promises.readFile("src/styles.css", "utf-8");
        await fs.promises.writeFile("dist/styles.css", css);
    },
    esbuildOptions(options) {
        options.banner = {
            js: '"use client";',
        }
    },
});
