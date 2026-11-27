import Fastify from "fastify";
import { readFile } from "node:fs/promises";
import { marketingPage, siteCss } from "./marketing-site.js";
export function buildSite() {
  const app = Fastify({ logger: true });
  app.addHook("onRequest", async (_, reply) => {
    reply.headers({
      "content-security-policy":
        "default-src 'none'; img-src 'self'; style-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
    });
  });
  app.get("/site.css", async (_, reply) =>
    reply.type("text/css").send(siteCss),
  );
  for (const route of ["/", "/product", "/pricing"])
    app.get(route, async (_, reply) =>
      reply.type("text/html").send(marketingPage(route)),
    );
  app.get("/health/live", async () => ({ status: "ok" }));
  app.get("/brand/:file", async (req, reply) => {
    const { file } = req.params as { file: string };
    if (
      ![
        "logo.svg",
        "favicon.svg",
        "icon-campaign.svg",
        "icon-contacts.svg",
        "icon-analytics.svg",
      ].includes(file)
    )
      return reply.code(404).send({ error: "Resource unavailable" });
    return reply
      .type("image/svg+xml")
      .send(await readFile(new URL("../../brand/" + file, import.meta.url)));
  });
  return app;
}
if (process.argv[1]?.endsWith("site.js")) {
  const app = buildSite();
  for (const signal of ["SIGTERM", "SIGINT"] as const)
    process.once(signal, () => void app.close());
  await app.listen({
    port: Number(process.env.PORT ?? 3000),
    host: process.env.BIND_HOST ?? "127.0.0.1",
  });
}
