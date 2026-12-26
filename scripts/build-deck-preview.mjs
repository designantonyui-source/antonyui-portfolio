// Builds a standalone Shadow-DOM React preview bundle for the Decision Deck concept page.
// Does not touch existing cashier-slides bundles or widget source files.
import path from "node:path"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const widgetRoot = path.join(root, "widget-workspace")
const requireFromWidget = createRequire(path.join(widgetRoot, "package.json"))

const { build } = await import(requireFromWidget.resolve("vite"))
const react = (await import(requireFromWidget.resolve("@vitejs/plugin-react"))).default
const tailwindcss = (await import(requireFromWidget.resolve("@tailwindcss/vite"))).default

await build({
  configFile: false,
  mode: "production",
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  publicDir: false,
  root: widgetRoot,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.join(widgetRoot, "src") },
  },
  logLevel: "info",
  build: {
    outDir: path.join(root, "assets/decision-deck"),
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 100000000,
    lib: {
      entry: path.join(widgetRoot, "src/decision-deck-preview/main.tsx"),
      formats: ["iife"],
      name: "DeckPreviewBundle",
      fileName: () => "deck-preview.js",
    },
    rollupOptions: {
      output: { inlineDynamicImports: true },
    },
  },
})
