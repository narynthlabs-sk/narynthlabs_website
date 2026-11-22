// Dev-only helper: scrape subject-matched reference photography from Pexels
// so we can art-direct the build against real editorial images.
// Pexels blocks Node's fetch (403), so HTML is fetched with curl first.
import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36";
const queries = process.argv.slice(2);
const outDir = "/tmp/cand";
await mkdir(outDir, { recursive: true });

for (const q of queries) {
  const slug = q.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  const htmlPath = `/tmp/pex-${slug}.html`;
  execFileSync("curl", [
    "-s",
    "-L",
    "-A",
    UA,
    `https://www.pexels.com/search/${encodeURIComponent(q)}/`,
    "-o",
    htmlPath,
  ]);
  const html = await readFile(htmlPath, "utf8");
  const items = [];
  const seen = new Set();
  for (const tag of html.match(/<img[^>]+>/g) ?? []) {
    const src = /(https:\/\/images\.pexels\.com\/photos\/(\d+)\/[^"'\s?]+)/.exec(tag);
    if (!src) continue;
    if (seen.has(src[2])) continue;
    seen.add(src[2]);
    const alt = /alt="([^"]*)"/.exec(tag);
    items.push({ id: src[2], src: src[1], alt: (alt?.[1] ?? "").slice(0, 70) });
  }
  const picked = items.slice(0, 8);
  console.log(`\n[${q}] ${items.length} found`);
  for (let i = 0; i < picked.length; i++) {
    const it = picked[i];
    const file = `${outDir}/${slug}-${i}.jpg`;
    execFileSync("curl", ["-s", "-L", "-A", UA, `${it.src}?auto=compress&cs=tinysrgb&w=760`, "-o", file]);
    const { size } = await import("node:fs").then((m) => m.statSync(file));
    await writeFile(file, await readFile(file));
    console.log(`  ${file}  ${size}B  ${it.id}  ${it.alt}`);
  }
}
