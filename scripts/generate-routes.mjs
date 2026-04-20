import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const appDir = path.join(__dirname, "../src/app");
const outputFile = path.join(__dirname, "../src/lib/routes.json");

function getRoutes(dir, baseRoute = "") {
  let routes = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      let segment = entry.name;
      if (segment.startsWith("(") && segment.endsWith(")")) {
        // Route group, ignore folder name in URL
        routes.push(...getRoutes(fullPath, baseRoute));
      } else {
        routes.push(...getRoutes(fullPath, `${baseRoute}/${segment}`));
      }
    } else if (entry.name === "page.tsx") {
      if (baseRoute === "") continue; // Skip root page
      if (fullPath.includes("dark-anim")) continue; // Skip dark-anim as per request
      if (fullPath.includes("[slug]")) continue; // Skip dynamic routes

      let cleanRoute = baseRoute.replace(/\\/g, "/");
      if (cleanRoute === "") cleanRoute = "/";

      const parts = cleanRoute.split("/").filter(Boolean);
      const name =
        parts.length > 0
          ? parts.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(" - ")
          : "Home";

      routes.push({
        name: name,
        path: cleanRoute,
      });
    }
  }
  return routes;
}

const routes = getRoutes(appDir);
fs.mkdirSync(path.dirname(outputFile), { recursive: true });
fs.writeFileSync(outputFile, JSON.stringify(routes, null, 2), "utf8");
console.log(`Generated ${routes.length} routes to ${outputFile}`);

/*
  **** Usage ****
  node scripts/generate-routes.mjs
*/
