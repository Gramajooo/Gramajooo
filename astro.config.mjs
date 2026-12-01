import tailwind from "@astrojs/tailwind";
import { defineConfig, passthroughImageService } from "astro/config";

export default defineConfig({
  site: "https://gramajooo.github.io",
  base: "/Gramajooo/",
  integrations: [tailwind()],
  image: {
    service: passthroughImageService(),
  },
});
