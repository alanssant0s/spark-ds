import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@ds$/, replacement: path.resolve(root, "../src/index.ts") },
      { find: /^@ds\//, replacement: `${path.resolve(root, "../src")}/` },
      { find: /^@\//, replacement: `${path.resolve(root, "src")}/` },
    ],
  },
  server: {
    port: 5173,
    fs: {
      allow: [path.resolve(root, "..")],
    },
  },
});
