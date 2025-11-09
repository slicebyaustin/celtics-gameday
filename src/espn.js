// thin wrapper over espn's public (undocumented) endpoints. no key needed.
const BASE = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba";

async function get(path) {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error(`espn ${res.status}`);
  return res.json();
}

export async function schedule(team = "bos") {
  const data = await get(`/teams/${team}/schedule`);
  return data.events || [];
}

export async function standings() {
  const data = await get("/standings");
  return data;
}

export function lastFinal(events) {
  return [...events].reverse().find(
    (e) => e.competitions?.[0]?.status?.type?.completed
  );
}

export function nextGame(events) {
  return events.find((e) => !e.competitions?.[0]?.status?.type?.completed);
}
