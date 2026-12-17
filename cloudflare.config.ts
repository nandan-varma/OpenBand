import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "band",
    compatibilityDate: "2026-12-17",
    assets: {
      notFoundHandling: "single-page-application",
    },
    domains: ["band.nandanvarma.com"],
  },
});
