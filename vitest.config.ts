import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Aqui dizemos ao Vitest que usamos React e que precisamos de um navegador virtual (jsdom)
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./setupTests.ts"],
  },
});
