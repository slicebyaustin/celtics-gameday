const GREEN = "\x1b[32m";
const DIM = "\x1b[2m";
const RESET = "\x1b[0m";

export function score(ev) {
  const c = ev.competitions[0];
  const [a, b] = c.competitors;
  const line = `${a.team.abbreviation} ${a.score} - ${b.score} ${b.team.abbreviation}`;
  const bos = [a, b].find((t) => t.team.abbreviation === "BOS");
  const tag = bos?.winner ? `${GREEN}W 🍀${RESET}` : "L";
  return `${line}  ${tag}`;
}

export function next(ev) {
  if (!ev) return "no upcoming game on the schedule";
  const c = ev.competitions[0];
  const opp = c.competitors.find((t) => t.team.abbreviation !== "BOS");
  const home = c.competitors.find((t) => t.homeAway === "home").team.abbreviation === "BOS";
  const when = new Date(ev.date);
  const rel = relative(when);
  return `${home ? "vs" : "@"} ${opp.team.abbreviation}  ${DIM}${rel}${RESET}`;
}

function relative(date) {
  const ms = date - Date.now();
  if (ms < 0) return "in progress";
  const h = Math.round(ms / 3.6e6);
  if (h < 24) return `in ${h}h`;
  return `in ${Math.round(h / 24)}d`;
}
