# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repository is (and is not)

This is the **Pole Position brand & design system repo** — the source of truth for
visual identity, voice, and design tokens. It contains **no application code**:
no `package.json`, no build, lint, or test commands, no Next.js routes, no Supabase
schema or client, no scoring logic, no admin console, no SendGrid sender. Do not
invent or run npm/build commands here; there are none.

The Pole Position **app** (Next.js App Router + Supabase + Vercel) lives in a
**separate repository** that is not part of this repo. The "Project context" and
"Core game rules" sections below describe that app so sessions in this repo have
the full picture — but none of it can be verified or edited from here.

## Repository structure & the sync rule

- `brand/tokens.json` — **the real source of truth** for all design tokens (currently v1.1.0, "Champion" system).
- `brand/tokens.css` and `brand/tailwind.preset.js` — generated-by-hand mirrors of `tokens.json`.
- **The sync rule:** change a token value in `tokens.json`, update `tokens.css` and
  `tailwind.preset.js` **in the same commit**, and bump the version in all three.
  The three files must never drift apart.
- `brand/*.md` — palette, typography, voice/tone, logo, and component specs.
- `BRAND.md` — master brand system overview. `CLAUDE-DESIGN-BRIEF.md` — compact
  paste-into-an-agent brief; keep it consistent with the token files when tokens change.
- `assets/logos/pole-position-logo.png` — the primary mark. `templates/` — repeatable asset specs.
- `_inspiration-local/` — **gitignored, must never be committed or published**
  (contains real driver/team IP, reference-only).

## Design tokens (authoritative values from `brand/tokens.json`)

- Surfaces: **Lights Out** `#0B0D12` (primary background) → **Carbon** `#15171E` (cards) → **Pit Wall** `#1F222B` (inputs) → **Line** `#2C313C` (borders).
- **Champion Gold** `#E9B23A` (gold-500) — primary brand: CTAs, P1/winner, the glow. Gold text on dark uses `#FFE6A8`.
- **Speed Red** `#E00000` (red-500) — lock-in, DNF, danger, the model. Sparingly.
- **Go Green** `#00E676` — functional success only (correct pick, leaderboard climb).
- Checkered flag: Flag White `#FFFFFF` + Flag Black `#0A0A0A` — the signature texture.
- Type: **Saira** (display, 600–900), **Inter** (body), **JetBrains Mono** (scores/timers/labels, always `tabular-nums`).
- Tagline: **"Beat Pole Position — Predict to Win."** Win stamp: "Called It."

> Naming note: project shorthand sometimes calls `#0B0D12` "Carbon". In this repo's
> tokens, `#0B0D12` is **Lights Out** and Carbon is `#15171E`. Follow the token names.

## Brand hard rules

- Skill game, not gambling: **never** use bet/odds/wager language or casino tropes.
- No real driver/team names, logos, photos, or likenesses in branded creative.
- Pole Position is its own brand, not a WhiskeyRiverMedia sub-brand: PP is brighter
  champion gold + checkered flag + speed red, **no teal**; WRM is antique gold + teal.
- Gold is earned — don't let everything glow. One signature motif per view.

## Project context — Pole Position v2 (the app, in a separate repo)

Next.js (App Router) + Supabase + Vercel. Sole operator/admin: Zach Schaefer.
Live: pole-position-app.vercel.app | v1 (legacy Streamlit): polepositionapp.com

### Core game rules — do not change without explicit instruction

- Users predict the race podium and compete against the AI model (the antagonist).
- Scoring: 5 pts exact slot | 2 pts podium hit wrong slot | +5 perfect-podium bonus | max 20/race.
- Picks open all week, LOCK at quali close Saturday (`quali_start_utc`). One-and-done after submit.
- Ties break to the **USER** (`tie_user_wins`), enforced in `scoring.ts` and the
  scores table's `CHECK` constraint. The old "copy the model" exploit (copy the
  model's picks + ties-to-user = guaranteed tie) is structurally impossible in v2:
  the model's snapshot picks stay hidden behind RLS until `quali_start_utc`, the
  same moment user picks lock — and there is no "Use AI Picks" feature to copy from.

> **Unverified against code:** the app's scoring implementation is not in this repo,
> so these rules are documented as stated by the operator, not independently
> confirmed. If you gain access to the app repo and its scoring logic disagrees
> with the above, flag the discrepancy — do not silently overwrite either side.

### Working rules for app work

- Read the relevant route + Supabase schema before any multi-file edit.
- Never touch scoring, pick-lock, or auth logic without explaining the risk first.
- Run the build after route or schema changes. Report anything you couldn't run.
- Secrets stay out of committed files.

### Open items

- SendGrid domain authentication: pending DNS propagation.
- Tiebreaker prediction: not yet built.
