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

async function main() {
  const arg = process.argv[2];
  if (arg === "--help" || arg === "-h") return console.log(HELP);

  const events = await cached("bos", () => schedule("bos"));

  if (arg === "next") {
    console.log(fmt.next(nextGame(events)));
  } else if (arg === "standings") {
    const data = await cached("standings", standings);
    printStandings(data);
  } else if (arg === "--json") {
    console.log(JSON.stringify(lastFinal(events), null, 2));
  } else {
    const last = lastFinal(events);
    console.log(last ? fmt.score(last) : "no game found, go outside");
  }
}

function printStandings(data) {
  const groups = data?.children || [];
  const atl = groups.find((g) => /atlantic/i.test(g.name));
  const rows = atl?.standings?.entries || [];
  for (const r of rows.slice(0, 5)) {
    const w = r.stats.find((s) => s.name === "wins")?.displayValue ?? "?";
    const l = r.stats.find((s) => s.name === "losses")?.displayValue ?? "?";
    const mark = r.team.abbreviation === "BOS" ? " 🍀" : "";
    console.log(`${r.team.abbreviation.padEnd(4)} ${w}-${l}${mark}`);
  }
}

main().catch((e) => {
  console.error("error:", e.message);
  process.exit(1);
});
