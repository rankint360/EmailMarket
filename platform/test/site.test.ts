import assert from "node:assert/strict";
import { test } from "node:test";
import { buildSite } from "../src/site.js";
test("public site serves product and pilot pricing without customer or owner APIs", async (t) => {
  const site = buildSite();
  t.after(() => site.close());
  for (const path of ["/", "/product", "/pricing"]) {
    const response = await site.inject(path);
    assert.equal(response.statusCode, 200);
    assert.match(response.body, /Leadivor/);
    assert.match(
      response.headers["content-security-policy"] ?? "",
      /frame-ancestors 'none'/,
    );
  }
  assert.equal((await site.inject("/brand/logo.svg")).statusCode, 200);
  assert.equal((await site.inject("/api/v1/workspaces")).statusCode, 404);
  assert.equal((await site.inject("/admin")).statusCode, 404);
});
