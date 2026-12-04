# The World in One Day: Friday, 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/GBNK619/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/GBNK619/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

Entry for the make.fun bounty [news-image-20261204](https://make.fun/bounty/news-image-20261204): sum up 4 December's world news in one image.

## The image

`entry.png` is a single 1024x1024 newspaper front page, drawn entirely with HTML, CSS and inline SVG, then screenshotted with Playwright's chrome-headless-shell. No photos and no generated imagery: every scene is a small hand-drawn vector vignette.

The page carries 37 stories from Friday 4 December 2026:

- A masthead with the exact dateline, FRIDAY, 4 DECEMBER 2026.
- A lead story: Bitcoin sinking below $51,000, its lowest in more than two years, with a falling-chart scene.
- Two sub-leads: the US Senate grilling Nvidia chief Jensen Huang, and the Russian strike on a Kyiv shopping mall.
- Ten drawn scenes in "The Day in Pictures": Kim Jong Un's return from China, the record El Nino, the first month past 2C above pre-industrial levels, France's hottest year, the Corum earthquake, the Gukesh chess draw, Abhishek Sharma's record 140, India's women's reservation bills, the Gaza stabilisation force, and the NSA post-quantum warning.
- A small world map marking where the top stories happened.
- Twenty more stories in "Around the World", from Haiti and Mexico to the Philippines, Norway, Chile, Kenya and Nepal, plus four extra items under "Also Today".

Every headline is checkable against `SOURCES.md`, which lists two independent sources for each of the 37 stories. All stories appeared in news coverage published on Friday 4 December 2026; where the underlying event was announced a day or two earlier, the note in `SOURCES.md` says so.

## How to run it

`main.ts` (Node 22 or later, standard library only) validates the committed `entry.png` and copies it to the output directory:

```sh
node main.ts
```

It checks the PNG signature bytes, the byte size against the 1,048,576 byte limit, and the width and height from the IHDR chunk against 1024x1024, printing each failure to stderr. By default it writes to `/output`; set `MAKEFUN_OUTPUT_DIR` to choose another directory, for example:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Running it twice writes identical bytes.

## Reproducing the image

`page.html` is the front page source and `render.mjs` renders it to `entry.png` with playwright-core driving the chrome-headless-shell binary:

```sh
node render.mjs
```
