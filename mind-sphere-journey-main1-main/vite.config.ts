import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import viteTsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    // Resolves the "@/*" path alias from tsconfig.json for both the
    // client bundle and the server (Nitro) bundle.
    viteTsConfigPaths({
      projects: ["./tsconfig.json"],
    }),
    // Tailwind CSS v4 — required because src/styles.css uses
    // `@import "tailwindcss"`, which only works through this plugin.
    tailwindcss(),
    // TanStack Start core plugin: file-based routing, SSR entry,
    // server functions, streaming, etc.
    tanstackStart(),
    // Netlify adapter: configures the Nitro/Vite build to emit a
    // Netlify Function for SSR and provides local Netlify emulation
    // in `vite dev`. Without this, `vite build` produces an app that
    // Netlify has no way to serve correctly.
    netlify(),
    viteReact(),
  ],
});
