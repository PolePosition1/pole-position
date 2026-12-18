# Typography

Three families, each with a job.

| Role | Family | Why | Weights |
|---|---|---|---|
| **Display** | **Rajdhani** | Narrow, technical, timing-screen feel. Headlines, race names, driver names, CTAs. | 700 |
| **Body / UI** | **Inter** | Neutral and legible at small sizes. All interface and reading copy. | 400 · 500 · 600 · 700 |
| **Data / Mono** | **IBM Plex Mono** | Tabular figures that don't jitter: scores, timers, countdowns, leaderboards, labels. | 400 · 500 · 600 |

All three are free on Google Fonts. The app self-hosts them with `next/font`.

## Load
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

## Scale
| Token | Size / Line | Weight | Family | Use |
|---|---|---|---|---|
| display-xl | 64 / 1.0 | 700 | Rajdhani | Hero |
| display-l | 48 / 1.05 | 700 | Rajdhani | Section heroes |
| h1 | 36 / 1.1 | 700 | Rajdhani | Page titles |
| h2 | 28 / 1.15 | 700 | Rajdhani | Card titles, race names |
| h3 | 22 / 1.2 | 700 | Rajdhani | Sub-headings |
| body-l | 18 / 1.5 | 400 | Inter | Lead paragraphs |
| body | 16 / 1.55 | 400 | Inter | Default |
| body-s | 14 / 1.5 | 400 | Inter | Captions, helper text |
| label | 12 / 1.2 | 500 | IBM Plex Mono | UPPERCASE, tracking 0.12em |
| data-xl | 56 / 1.0 | 600 | IBM Plex Mono | Scores, big timers, tabular |
| data | 18 / 1.2 | 500 | IBM Plex Mono | Leaderboard rows, tabular |

## Rules
- **Numbers are mono with `font-variant-numeric: tabular-nums`.** A leaderboard whose digits shift width is broken.
- **Labels are mono, uppercase, 12px minimum, tracked 0.12em.** Wider tracking (0.3em) only on short eyebrow labels of 1–3 words. Never below 12px.
- **The page H1 is a real headline** (h1 size or larger), not a mono label.
- Body copy never goes below 14px. Default reading size is 16px.
- Never set body copy in caps.
