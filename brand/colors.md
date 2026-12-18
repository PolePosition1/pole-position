# Color — v2 "Midnight + Checkered"

Pole Position lives on midnight. **Gold is the win.** The **checkered flag** is
the signature. Magenta and cyan are neon light, used only as glows and hairlines.
Red marks the model and the lock; green marks a correct call.

Values match the live app (`pole-position-app`: `tailwind.config.ts` +
`app/globals.css`). `tokens.json` is the source of truth.

## Palette

### Surfaces
| Token | Hex | Use |
|---|---|---|
| Midnight | `#05060A` | Page background. App theme-color. |
| Pitlane | `#0B0F17` | Secondary surface: nav pills, recessed areas. |
| Panel | `#101525` | Cards, rows, pick slots. |
| Panel Soft | `#151B2B` | Hover fills, insets. |
| Border | `#252C40` | Borders, dividers, hairlines. |

### Checkered flag (the signature)
| Token | Hex | Use |
|---|---|---|
| Flag White | `#F4F7FB` | Light square. |
| Flag Black | `#0A0A0A` | Dark square. Distinct from Midnight so the pattern reads. |

Approved placements, and only these (add one by updating `tokens.json` first):
1. **Page top band:** 8px, above the neon hairline, every page.
2. **Page bottom band:** 8px, faded at both ends, every page.
3. **Race hero:** checkered fade on the right edge of the race photo (16px squares, 55%).
4. **Locked pick:** 6px strip across the top of the "You're on the grid" card.
5. **Leaderboard:** 6px left edge on the P1 row; flag icon in the win badges.
Plus the drawn **flag icon** on Submit / Lock buttons in place of the 🏁 emoji.

Always decorative (`aria-hidden`). Keep it crisp and flat; never tilt or wave it.

### Gold (the win)
| Token | Hex | Use |
|---|---|---|
| Gold 200 | `#F2D383` | Highlight; first stop of the gold gradient. |
| Gold 500 | `#D6A84F` | **Primary.** P1, pole, CTAs, active nav, "POLE" in the wordmark. |
| Gold 700 | `#8D6424` | Deep gold; last stop of the gradient. |

### Neon (glows and hairlines only)
| Token | Hex | Use |
|---|---|---|
| Magenta | `#FF2BD6` | Page glow, hairline. Never a fill, never text. |
| Cyan | `#00E7FF` | Page glow, hairline, one neon edge per screen; "podium hit" on the scorecard. |

Cyan is electric neon. It is never the muted luxury teal of WhiskeyRiverMedia,
and never a surface fill.

### Signals
| Token | Hex | Means |
|---|---|---|
| Danger | `#FF3B4A` | The model, lock, errors, DNF. 5.2:1 on Panel, fine for small text. |
| Success | `#40FFB0` | Correct pick, climb. Functional only. |

### Text
| Token | Hex | Use |
|---|---|---|
| White | `#F4F7FB` | Headlines, body, key numbers. |
| Chrome | `#C7CDD8` | Secondary emphasis. |
| Muted | `#8B95AA` | Captions, labels. 6.0:1 on Panel. Don't fade it further for text people must read. |
| Wordmark Silver | `#EDEFF3` | "POSITION" in the gold-silver wordmark only. |

### Gradients
- **Gold** `linear-gradient(135deg, #F2D383 0%, #D6A84F 48%, #8D6424 100%)`: primary CTA pill, Midnight label, bold.
- **Card** `linear-gradient(180deg, rgba(16,21,37,.96), rgba(11,15,23,.94))`: premium card surface.
- **Hairline** magenta → gold → cyan at 60–70%: the 1px line under the top checkered band.
- **Page** faint magenta (top left) and cyan (top right) glows over Midnight.

## Rules
- Gold is earned: P1, the win, the one primary action per screen.
- Pair red and green with a shape or word, never color alone.
- One neon edge per screen at most.
- Small text in Muted or White only. Faded Muted (70% or less) is decoration, not text.

## Not WhiskeyRiverMedia
Both brands use gold. WRM is antique/mustard gold + AMG teal + carbon, Playfair.
Pole Position is midnight + **checkered flag** + gold + electric neon, Rajdhani.
The checkered flag and the neon glow are the separators. Never pair PP gold with
a muted teal.
