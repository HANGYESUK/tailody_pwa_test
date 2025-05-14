import { defineConfig } from "tsup";
import * as dotenv from "dotenv";

// .env 파일 로드
dotenv.config();

export default defineConfig({
  entry: ["index.ts"],
  format: ["cjs", "esm"],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  outExtension({ format }) {
    return {
      js: format === "esm" ? ".js" : ".cjs",
    };
  },
  tsconfig: "./tsconfig.json",
  // 환경 변수를 번들에 주입
  define: {
    "process.env.API_URL": JSON.stringify(
      process.env.API_URL || "https://localhost:3000",
    ),
    "process.env.API_TIMEOUT": JSON.stringify(
      process.env.API_TIMEOUT || "30000",
    ),
    "process.env.API_RETRY_COUNT": JSON.stringify(
      process.env.API_RETRY_COUNT || "1",
    ),
    "process.env.API_RETRY_DELAY": JSON.stringify(
      process.env.API_RETRY_DELAY || "1000",
    ),
  },
  // 빌드 시 환경변수 로그
  onSuccess: () => {
    console.log("Build completed with env vars:");
    console.log("API_URL:", process.env.API_URL);
    console.log("API_TIMEOUT:", process.env.API_TIMEOUT);
    console.log("API_RETRY_COUNT:", process.env.API_RETRY_COUNT);
    console.log("API_RETRY_DELAY:", process.env.API_RETRY_DELAY);
    return null;
  },
});
