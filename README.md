# celtics-gameday 🍀

![ci](https://github.com/slicebyaustin/celtics-gameday/actions/workflows/ci.yml/badge.svg)
![node](https://img.shields.io/badge/node-%3E%3D18-green)

Celtics scores in your terminal. built because i kept alt-tabbing to check the score during standups.

espn's public api, no key, zero config.

## install

```bash
npm i -g celtics-gameday
```

or run it once with npx:

```bash
npx celtics-gameday
```

## usage

```bash
cgd              # last final score
# BOS 118 - 104 LAL  W 🍀

cgd next         # next game + countdown
# vs MIA  in 2d

cgd standings    # atlantic division
# BOS  41-12 🍀
# NYK  36-18
# ...

cgd --json       # raw event json, pipe it wherever
```

## how it works

hits `site.api.espn.com` (undocumented but public), caches responses in your tmpdir
for an hour so you're not hammering their servers, formats the bits i actually care
about. that's it.

## license

MIT
