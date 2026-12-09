import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "@innova/design-system": path.resolve(__dirname, "../src"),
      "react-dom": path.resolve(__dirname, "node_modules/react-dom"),
      react: path.resolve(__dirname, "node_modules/react"),
    },
  },
  server: {
    port: 5173,
    open: false,
  },
});
