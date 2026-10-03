import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// BASE_PATH is set by the GitHub Pages workflow ("/<repo>/" for project
// pages, "/" for a <user>.github.io repo or a custom domain).
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || "/",
});
