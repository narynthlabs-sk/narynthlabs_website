// Dev helper: self-host General Sans (Fontshare) so the site has no external font CDN.
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";

const css = readFileSync(join(tmpdir(), "fs.css"), "utf8");
mkdirSync("src/app/fonts", { recursive: true });

const wanted = new Set(["400", "500", "600", "700"]);
const seen = new Set();
for (const block of css.split("@font-face").slice(1)) {
  const weight = /font-weight:\s*(\d+)/.exec(block)?.[1];
  const style = /font-style:\s*(\w+)/.exec(block)?.[1];
  const url = /url\('([^']*woff2)'\)/.exec(block)?.[1];
  if (!weight || !url || style !== "normal" || !wanted.has(weight) || seen.has(weight)) continue;
  seen.add(weight);
  const out = `src/app/fonts/general-sans-${weight}.woff2`;
  execFileSync("curl", ["-s", "-L", `https:${url}`, "-o", out]);
  const size = execFileSync("wc", ["-c", out]).toString().trim().split(/\s+/)[0];
  console.log(out, size + "B");
}
