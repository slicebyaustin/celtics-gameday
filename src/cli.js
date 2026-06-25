#!/usr/bin/env node
import { schedule, standings, lastFinal, nextGame } from "./espn.js";
import * as fmt from "./format.js";
import * as cache from "./cache.js";

const HELP = `celtics-gameday — Celtics in your terminal

usage:
  cgd            last final score (default)
  cgd next       next game + countdown
  cgd standings  atlantic division table
  cgd --json     raw json, pipe it wherever
  cgd --help
`;

async function cached(key, fn) {
  const hit = cache.read(key);
  if (hit) return hit;
  const v = await fn();
  cache.write(key, v);
  return v;
}

const COMMANDS = {
  async next() {
    const events = await cached("bos", () => schedule("bos"));
    console.log(fmt.next(nextGame(events)));
  },
  async standings() {
    const data = await cached("standings", standings);
    const atl = (data?.children || []).find((g) => /atlantic/i.test(g.name));
    for (const r of (atl?.standings?.entries || []).slice(0, 5)) {
      const w = r.stats.find((s) => s.name === "wins")?.displayValue ?? "?";
      const l = r.stats.find((s) => s.name === "losses")?.displayValue ?? "?";
      const mark = r.team.abbreviation === "BOS" ? " 🍀" : "";
      console.log(`${r.team.abbreviation.padEnd(4)} ${w}-${l}${mark}`);
    }
  },
  async default(json) {
    const events = await cached("bos", () => schedule("bos"));
    const last = lastFinal(events);
    if (json) return console.log(JSON.stringify(last, null, 2));
    console.log(last ? fmt.score(last) : "no game found, go outside");
  },
};

async function main() {
  const arg = process.argv[2];
  if (arg === "--help" || arg === "-h") return console.log(HELP);
  if (arg === "next") return COMMANDS.next();
  if (arg === "standings") return COMMANDS.standings();
  return COMMANDS.default(arg === "--json");
}

main().catch((e) => {
  console.error("error:", e.message);
  process.exit(1);
});
