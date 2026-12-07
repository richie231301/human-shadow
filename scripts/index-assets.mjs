// Regenerates public/assets/index.json from the files under public/assets.
// Keeps existing descriptions/tags; new files get empty ones to fill in.
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join, relative, extname, basename } from "node:path";

const root = "public/assets";
const indexPath = join(root, "index.json");
const old = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, "utf8")) : { assets: [] };
const byPath = new Map(old.assets.map((a) => [a.path, a]));

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (name.startsWith(".") || full === indexPath) return [];
    return statSync(full).isDirectory() ? walk(full) : [full];
  });

const assets = walk(root)
  .map((full) => {
    const path = relative("public", full);
    const prev = byPath.get(path) ?? {};
    return {
      id: prev.id ?? basename(full, extname(full)),
      path,
      category: relative(root, full).split("/")[0],
      description: prev.description ?? "",
      tags: prev.tags ?? [],
      usedIn: prev.usedIn ?? [],
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

writeFileSync(indexPath, JSON.stringify({ updated: new Date().toISOString().slice(0, 10), assets }, null, 2) + "\n");
console.log(`Indexed ${assets.length} assets -> ${indexPath}`);
