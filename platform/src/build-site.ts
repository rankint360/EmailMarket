import { mkdir, writeFile, cp } from "node:fs/promises";
import { marketingPage, siteCss } from "./marketing-site.js";
await mkdir("public-site", { recursive: true });
for (const [route, file] of [
  ["/", "index.html"],
  ["/product", "product/index.html"],
  ["/pricing", "pricing/index.html"],
]) {
  await mkdir("public-site/" + file.split("/").slice(0, -1).join("/"), {
    recursive: true,
  });
  await writeFile("public-site/" + file, marketingPage(route)!);
}
await writeFile("public-site/site.css", siteCss);
await cp("brand", "public-site/brand", { recursive: true });
