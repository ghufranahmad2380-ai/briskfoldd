// Use the exact version supplied by the site owner. No substitute effect.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
const sourceUrl = "https://framerusercontent.com/modules/Zox6Ba8FYKeA4hepUqfm/8fBPu9V168r2Ka3LDNGb/Venom.js";
const hash = "c22f4331248a7e48916f8f2a78fb01ead61c96ac0bea40b982e5c4251d7ff339";
const dir = new URL("../components/venom/", import.meta.url);
const target = new URL("Venom.generated.mjs", dir);
const adapt = source => source.replace('from"framer";', 'from"./framer-adapter.mjs";');
const digest = s => createHash("sha256").update(s).digest("hex");
await mkdir(dir, { recursive: true });
const cached = await readFile(target, "utf8").catch(() => "");
if (digest(cached.replace('from"./framer-adapter.mjs";', 'from"framer";')) !== hash) {
  const response = await fetch(sourceUrl, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error("Venom download failed: HTTP " + response.status);
  const source = await response.text();
  if (digest(source) !== hash) throw new Error("Venom module changed; refusing to replace the verified version.");
  await writeFile(target, adapt(source));
}
