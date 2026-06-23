import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "node",
  },
  resolve: {
    alias: {
      "@repo/shared": path.resolve(__dirname, "../../packages/shared"),
    },
  },
});
