import { test } from "node:test";
import assert from "node:assert/strict";
import * as fmt from "../src/format.js";

const win = {
  competitions: [{
    competitors: [
      { team: { abbreviation: "BOS" }, score: "118", homeAway: "home", winner: true },
      { team: { abbreviation: "LAL" }, score: "104", homeAway: "away", winner: false },
    ],
  }],
};

test("score shows the matchup", () => {
  const out = fmt.score(win);
  assert.match(out, /BOS 118 - 104 LAL/);
});

test("a Celtics win gets the shamrock", () => {
  assert.match(fmt.score(win), /🍀/);
});

test("next handles an empty schedule", () => {
  assert.match(fmt.next(undefined), /no upcoming/);
});
