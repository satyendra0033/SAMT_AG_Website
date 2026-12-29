import { bindings, defineConfig, triggers } from "cf/config";

export default defineConfig({
  accountId: "b0e50c415c24e728e0228405487aceac",
  worker: {
    name: "samt-ag-preview",
    compatibilityDate: "2026-12-27",
    entrypoint: "./src/worker.js",
    env: {
      ASSETS: bindings.assets(),
      EMAIL: bindings.sendEmail({
        destinationAddress: "th@samt.ag",
        allowedSenderAddresses: ["noreply@notify.samt.ag"],
      }),
    },
    triggers: [
      triggers.fetch({ pattern: "samt.ag/*", zone: "samt.ag" }),
      triggers.fetch({ pattern: "www.samt.ag/*", zone: "samt.ag" }),
      triggers.fetch({ pattern: "en.samt.ag/*", zone: "samt.ag" }),
    ],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
      runWorkerFirst: ["/*", "!/assets/*"],
    },
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true },
    },
  },
});
