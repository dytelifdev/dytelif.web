import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vitest/config";

/** Image imports as Next gives them (`{ src, width, height }`), not as Vite's URL strings. */
const staticImages: Plugin = {
  name: "next-static-image",
  enforce: "pre",
  load(id) {
    if (!/\.(jpe?g|png|webp|avif)$/i.test(id.split("?")[0])) return null;
    return `export default { src: ${JSON.stringify(id)}, width: 1600, height: 1200 };`;
  },
};

export default defineConfig({
  plugins: [staticImages],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    unstubEnvs: true,
    unstubGlobals: true,
  },
});
