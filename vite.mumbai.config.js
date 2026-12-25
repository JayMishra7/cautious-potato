import { defineConfig } from "vite";
export default defineConfig({
  root: "public/mumbai-circuit",
  base: "/cautious-potato/mumbai-circuit/",
  build: { outDir: "../../dist/mumbai-circuit", emptyOutDir: true, sourcemap: false, target: "es2022" }
});