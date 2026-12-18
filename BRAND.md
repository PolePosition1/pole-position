# Pole Position — Brand System

The single source of truth for how Pole Position looks, sounds, and feels.
If a design, asset, or line of copy doesn't trace back to this folder, it's not
on brand.

> **Pole Position** — an F1 prediction game. Fans lock in race-weekend picks and
> compete against an AI model. The model is the antagonist.
> **"Beat Pole Position — Predict to Win."**

---

## The idea in one paragraph
Pole Position is a **championship you compete inside, at night.** It lives on
**midnight** surfaces, with **gold** for the win (pole / P1 / the primary action),
the **black-and-white checkered flag** as its signature (the finish, the grid),
and **electric magenta/cyan neon** as light, never paint. The AI model is your rival:
it has already sealed its call and it's waiting for you to fall short. The brand's
job is to make calling the podium feel like skill, adrenaline and bragging rights,
never gambling.

## What's in this folder
| File | What it covers |
|---|---|
| `CLAUDE-DESIGN-BRIEF.md` | **Paste-into-the-agent** compact brief. Start here for any Claude Design session. |
| `brand/tokens.json` | Machine-readable design tokens — the real source of truth. |
| `brand/tokens.css` | CSS custom properties. Drop into any web build/artifact. |
| `brand/tailwind.preset.js` | Tailwind preset mapping the tokens. |
| `brand/colors.md` | Palette, usage, contrast rules. |
| `brand/typography.md` | Type system + font loading. |
| `brand/voice-and-tone.md` | Copy rules, lexicon, do/don't. |
| `brand/logo.md` | The mark, lockups, clear space, misuse. |
| `brand/components.md` | UI component & pattern specs. |
| `assets/logos/pole-position-logo.png` | The primary logo. |
| `assets/` | Logos, fonts, icons, social templates. |
| `templates/` | Repeatable asset specs (result cards, social). |
| `_inspiration-local/` | Mood board for creative angles. **Local only — not committed (driver/team IP).** |

## The five fixed points (don't drift)
1. **Midnight canvas.** `#05060A` is home. Cards are Panel `#101525`.
2. **Gold is the win.** `#D6A84F` = pole / P1 / primary action. Earned, never everywhere.
3. **The checkered flag is the signature.** Top and bottom page bands, hero edge, the lock-in strip, the P1 row, the flag icon. Only those places.
4. **Neon is light, not paint.** Magenta and cyan as glows and hairlines only.
5. **Numbers are mono and tabular; the model is the rival; skill, not gambling.** No bet/odds/wager, ever.

## Relationship to WhiskeyRiverMedia
Pole Position is **its own brand**, not a WRM sub-brand. Both use gold, so keep them
distinct: WRM is **antique/mustard gold + AMG teal + carbon**, Playfair luxury type.
Pole Position is **midnight + checkered flag + gold + electric neon**, Rajdhani
type. The checkered flag and the neon glow are the separators. Cyan in PP is
electric light only; never pair PP gold with a muted teal.

## Versioning
Tokens are versioned in `tokens.json` (`v2.0.0`, "Midnight + Checkered", matched
to the live app). When a core value changes, bump the version and update `tokens.css` +
`tailwind.preset.js` in the same commit so the three never drift apart.

— *Pole Position. Lights out. Lock in.*
