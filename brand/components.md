# Components & Patterns — v2 "Midnight + Checkered"

Specs are token-based so any build (app, landing page, Claude Design artifact,
social asset) comes out identical. All radii/space/color refer to `tokens.css`.

## Foundations
- **Grid:** 4px base unit. Spacing only from the scale (4 / 8 / 12 / 16 / 24 / 32 / 48 / 64).
- **Radius:** cards `card` (24px) · rows & inputs `md` (12px) · buttons, chips, nav `pill`.
- **Elevation:** cards `shadow-card`; active CTA, active nav & winner state add `glow-gold`.
- **Default surface stack:** Midnight (page) → Panel (card) → Panel Soft (hover/inset).

## Buttons
| Variant | Fill | Label | Hover | Use |
|---|---|---|---|---|
| Primary | `grad-gold` pill | Midnight `#05060A`, Rajdhani 700, ≥16px, flag icon on Submit/Lock | brightness 106% + stronger `glow-gold` | Submit, Lock In |
| Secondary | `pitlane` at 60%, `1px border` pill | `text-muted` | border gold 40%, text gold | Secondary actions |
| Ghost | none | `gold-500` | underline | Tertiary / inline |
| Danger | none, `danger` border | `danger` | `danger` 10% fill | Destructive |

Buttons are verbs. Min height 44px (touch). Pressed = darker shade, no scale jump.

## Pick Card
The core object. A driver/outcome the user can select.
- Surface `panel`, radius `card`, border `1px line`.
- **Default:** border `border`, label `text`.
- **Selected:** border `gold-500` (2px), subtle gold 10% fill, `glow-gold`.
- **Locked:** border `danger`, lock icon + "LOCKED" mono label; no longer tappable.
- **Model's pick badge:** small `danger` chip "MODEL" in the corner when showing the model's choice.
- Position marker (P1/P2/P3) in mono, top-left, `label` style — P1 tinted `gold-500`.

## Lock-In State
Your own lock (you confirm your podium; picks are one-and-done):
- The "You're on the grid" card gets a 6px checkered strip across its top edge, gold 40% border.
Picks close for everyone at lights out, which is also when the model's sealed call is revealed:
- Status banner in `danger` ("Picks are locked"); the model's call card gets a `danger` border.

## Leaderboard Row
- Mono tabular everywhere. Rank (mono 700) · name (Inter 600) · points (mono 700, right-aligned).
- **P1 row:** 6px checkered left edge (whoever is P1, the model included; ties go to the player, so the model is P1 only on an outright win).
- **You:** row bg gold 10%, gold 40% border.
- **Win badges** ("Beat the model", "Tie, racer wins"): gold pill with the flag icon, never 🏆.
- **Top 3:** rank tinted — P1 `gold-500`, P2 `text`, P3 `gold-700`.
- Climbing indicator: small `success` up / `danger` down with delta.

## Score / Result Chip
- Mono, pill radius. `+5` exact-slot in `success`; `+2` podium-hit in `cyan`; perfect-podium bonus in `gold-500` ("PERFECT PODIUM +5"); miss in `text-muted` at 60%.

## Countdown Timer ("Picks lock in")
- `data-xl` mono tabular. Under 1hr → digits `gold-500`. Under 5min → `danger` + gentle pulse.

## "Called It" Stamp (the win moment)
- Rajdhani 700 caps "CALLED IT", **gold sheen** fill, slight rotation, on a flash of `glow-gold`, optionally over a checkered-flag burst. The brand's signature celebration — reserve it for genuinely correct calls.

## Signature motifs
- **Checkered flag:** only the approved placements in `tokens.json` → `pattern.checker-placements` (page top and bottom bands, hero right-edge fade, locked-card strip, P1 row edge, flag icon). Flat, crisp, `aria-hidden`.
- **Neon edge:** cyan border + `glow-cyan`, one per screen at most.
- **Five-lights row (optional):** five dots for loading or step progress; lights "go out" on confirm.

## Forms / Inputs
- Surface `panel-soft`, border `border`, radius `md`, text `text`, placeholder `text-muted`.
- Labelled (visible label, not placeholder only); 16px text so phones don't zoom.
- Focus: border `gold-500` + `glow-gold`; every focusable element shows a visible focus ring. Error: border `danger`, helper `danger`.

## States checklist (every interactive element ships all five)
default · hover · focus · active/selected · disabled (`text-muted` at 60%, 40% opacity, no glow).
