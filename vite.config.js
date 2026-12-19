import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// The bot prompt only reaches the browser in the claude.ai preview build (VITE_PREVIEW=1).
// The real site keeps it server-side in api/_prompt.js.
const previewPrompt = process.env.VITE_PREVIEW
  ? path.resolve(import.meta.dirname, "api/_prompt.js")
  : path.resolve(import.meta.dirname, "src/lib/previewPromptStub.js");

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@preview-prompt": previewPrompt,
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
});
