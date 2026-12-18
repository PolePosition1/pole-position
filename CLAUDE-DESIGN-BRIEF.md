# Pole Position — Claude Design Brief

> **Paste this entire file at the start of any Claude Design (or Claude) session
> before asking for a design.** It's the compact version of the brand system
> (v2.0.0, "Midnight + Checkered"). For detail, point it at the `/brand` folder.
> Logos live in `assets/logos/` (`wordmark-gold-silver.svg` is the default).

---

You are designing for **Pole Position**, an F1 prediction game where fans lock in
race-weekend podium picks and compete against an AI model. **The model is the antagonist.**
Tagline: **"Beat Pole Position — Predict to Win."** Win stamp: **"Called It."**
This is a **skill game, not gambling**: never use bet/odds/wager language.

## Look & feel: "Midnight + Checkered"
Night-race motorsport. **Midnight surfaces, gold as the win, the checkered flag as
the signature, electric magenta/cyan neon as light only** (glows and hairlines).
Premium and restrained: mostly midnight, a little gold, a flash of neon.
NOT casino, NOT generic SaaS, NOT WhiskeyRiverMedia's muted teal.

## Colors (use these exact hex)
- Background **Midnight** `#05060A` · Secondary **Pitlane** `#0B0F17` · Card **Panel** `#101525` · Hover **Panel Soft** `#151B2B` · Border `#252C40`
- **Gold (PRIMARY)** `#D6A84F`: P1, winner, CTAs, active nav. Gradient `#F2D383 → #D6A84F → #8D6424`.
- **Checkered flag**: Flag White `#F4F7FB` + Flag Black `#0A0A0A`.
- **Neon** Magenta `#FF2BD6`, Cyan `#00E7FF`: glows and 1px hairlines only. Never fills, never text.
- **Danger** `#FF3B4A`: the model, lock, errors. **Success** `#40FFB0`: correct picks only.
- Text: White `#F4F7FB`, Chrome `#C7CDD8`, Muted `#8B95AA`.

## Type (Google Fonts)
- **Headlines → Rajdhani 700.**
- **Body/UI → Inter** (400–700).
- **Numbers, timers, leaderboards, labels → IBM Plex Mono**, always `tabular-nums`.
- Labels: Plex Mono, 12px minimum, uppercase, tracking 0.12em.

## System
- 4px spacing grid. Radius: cards 24px, rows/inputs 12px, buttons and chips are pills.
- Card surface: `linear-gradient(180deg, rgba(16,21,37,.96), rgba(11,15,23,.94))`, 1px `#252C40` border, shadow `0 18px 60px rgba(0,0,0,.45)`.
- Primary CTA: gold-gradient pill, Midnight bold label, glow `0 0 26px rgba(214,168,79,.26)`. Min 44px tall. Buttons are verbs.
- Page background: faint magenta glow top-left and cyan glow top-right over Midnight.

## The checkered flag (signature motif)
Squares of `#0A0A0A` / `#F4F7FB`, 6–16px, flat, never tilted. Use it in these places:
1. 8px band at the very top of every page (with the 1px neon hairline under it), and a faded band at the bottom.
2. A checkered fade on the right edge of hero images.
3. A thin strip on top of the "locked in" confirmation card.
4. A narrow edge on the winning (P1) leaderboard row.
5. A small drawn flag icon on primary actions and win badges (never the 🏁 emoji).
For social and marketing creative: one checkered element per piece.

## Voice
Race control crossed with a cocky rival. Second person, present tense, short.
"Lights out. Lock in." · "Called It. +5." · "The model locked its picks. Did you?"
**Banned: the word "clarity"; bet/odds/wager; generic hype (game-changer, revolutionary);
any real driver/team logo or likeness in branded creative.**

## Hard don'ts
- No muted/luxury teal (that's WhiskeyRiverMedia). Cyan here is electric neon light only.
- No casino/betting tropes (chips, dice, slot reels, green felt).
- No emoji as icons in product UI.
- Don't let everything glow. One neon edge per screen; gold is earned.
