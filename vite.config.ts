import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

const COPY = ["CNAME", "robots.txt", "sitemap.xml", "assets", "work", "fonts"];
const COPY_EXT = /\.(glb|mp4|png|jpe?g|ico)$/i;

export default defineConfig({
  plugins: [
    {
      name: "copy-static-files",
      closeBundle() {
        const dist = path.resolve(__dirname, "dist");
        if (!fs.existsSync(dist)) return;
        const files = COPY.concat(fs.readdirSync(__dirname).filter((f) => COPY_EXT.test(f)));
        for (const f of files) {
          const src = path.resolve(__dirname, f);
          if (fs.existsSync(src)) fs.cpSync(src, path.join(dist, f), { recursive: true });
        }
      },
    },
  ],
  server: { port: 3000, host: "0.0.0.0", allowedHosts: true, hmr: process.env.DISABLE_HMR !== "true" },
  preview: { allowedHosts: true },
  build: {
    rollupOptions: {
      input: ["index.html", "model.html", "privacy.html", "terms.html", "404.html"].map((f) => path.resolve(__dirname, f)),
    },
  },
});
