import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const FILE = path.join(os.tmpdir(), "celtics-gameday.json");
const TTL = 60 * 60 * 1000; // 1h

export function read(key) {
  try {
    const all = JSON.parse(fs.readFileSync(FILE, "utf8"));
    const hit = all[key];
    return hit && Date.now() - hit.t < TTL ? hit.v : null;
  } catch {
    return null;
  }
}

export function write(key, value) {
  let all = {};
  try { all = JSON.parse(fs.readFileSync(FILE, "utf8")); } catch {}
  all[key] = { t: Date.now(), v: value };
  try { fs.writeFileSync(FILE, JSON.stringify(all)); } catch {}
}
