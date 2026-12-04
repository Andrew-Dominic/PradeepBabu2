# Design System — Won J. You Studios (`https://wonjyou.studio/`)

## Visual Theme
Won J. You Studios uses an avant-garde brutalist editorial aesthetic driven by high-impact display typography (`Avantt` in weights 500, 700, 800), a high-contrast warm/dark dual-surface system (`--almost-black` `rgb(10, 10, 10)` and `--warm-sand` `rgb(254, 233, 206)`), and electric focal accents (`--coral-red` `rgb(239, 81, 67)` and `--sunset-orange` `rgb(255, 178, 97)`). Fluid viewport typography scales directly from `html { font-size: 0.5208333333vw }` on desktop (`7.5px` at `1440px`), `0.9765625vw` on tablet (`<= 1199px`), and `2.3255813953vw` on mobile (`<= 767px`).

## Color Tokens (`:root`)
| Token | Value | Role | Evidence |
| :--- | :--- | :--- | :--- |
| `--almost-black` | `rgb(10, 10, 10)` | Dominant dark background canvas | `02-extraction/css/7617bb341e773b4f.css` |
| `--dark-grey` | `rgb(78, 78, 78)` | Muted text & inactive items | `02-extraction/css/7617bb341e773b4f.css` |
| `--warm-sand` | `rgb(254, 233, 206)` | Light surface & primary light text | `02-extraction/css/7617bb341e773b4f.css` |
| `--peach-cream` | `rgb(255, 243, 226)` | Secondary warm cream surface | `02-extraction/css/7617bb341e773b4f.css` |
| `--coral-red` | `rgb(239, 81, 67)` | Primary brand display & focal color | `02-extraction/css/7617bb341e773b4f.css` |
| `--sunset-orange` | `rgb(255, 178, 97)` | Header CTA button & warm accent | `02-extraction/css/7617bb341e773b4f.css` |
| `--bg-nav` | `rgb(5, 5, 5)` | Fixed left navigation rail background | `02-extraction/css/7617bb341e773b4f.css` |
| `--line-c-almost-black` | `rgba(255, 255, 255, 0.08)` | Subtle hairline divider on dark surfaces | `02-extraction/css/7617bb341e773b4f.css` |
| `--line-c-warm-sand` | `rgba(0, 0, 0, 0.1)` | Subtle hairline divider on warm-sand | `02-extraction/css/7617bb341e773b4f.css` |

## Typography (`Avantt`)
- **Font Family**: `avantt, "avantt Fallback", sans-serif` (`500` Medium, `700` Bold, `800` ExtraBold).
- **Root Fluid Scaling**:
  - Desktop (`>= 1200px`): `font-size: 0.5208333333vw` (`7.5px` at `1440px` width)
  - Tablet (`<= 1199px`): `font-size: 0.9765625vw`
  - Mobile (`<= 767px`): `font-size: 2.3255813953vw`
- **Display & Heading Scale**:
  - `display_375`: `37.5rem` (`281.25px` @ 1440), `line-height: 1`, `letter-spacing: -0.04em`, `font-weight: 700`
  - `heading_260`: `26rem` (`195px` @ 1440), `line-height: 80%`, `font-weight: 800`
  - `heading_180`: `18rem`, `line-height: 86%`, `font-weight: 700`
  - `heading_108`: `10.8rem` (`81px` @ 1440), `line-height: 90%`, `font-weight: 700`
  - `heading_80`: `8rem`, `line-height: 100%`, `font-weight: 700`
  - `heading_60`: `6rem`, `line-height: 100%`, `font-weight: 700`
  - `heading_44`: `4.4rem` (`33px` @ 1440), `line-height: 100%`, `font-weight: 700`
  - `heading_32`: `3.2rem` (`24px` @ 1440), `line-height: 110%`, `font-weight: 700`

## Layout & Breakpoints
- Desktop (`>= 1200px`): 12 columns, `--header-width: 7.2rem`, `--layout-columns-gap: 1.0416666667vw`, `--layout-margin: 1.0416666667vw`.
- Tablet (`<= 1199px`): 8 columns, `--layout-columns-gap: 1.953125vw`, `--paddingLeftWithHeader: 0px`.
- Mobile (`<= 767px`): 4 columns, `--layout-columns-gap: 3.7209302326vw`.

## Motion & Choreography
- Primary easing: `--primary-ease: cubic-bezier(0.215, 0.61, 0.355, 1)`
- Hero 111-frame WebP sequence (`1..50` intro autoplay on `#intro-canvas`, `51..111` scroll-scrubbed on `#scroll-canvas`).
- Horizontal pinned scroll container on Home (`.styles_homeModule__F5grj`) with SVG mask scale expansion (`#myMask`).
- Scroll-triggered dynamic surface theme switching (`data-theme="almost-black" | "warm-sand" | "coral-red"`).
- Brand Experience 15-project interactive showcase and Professor 7-layer fan-out stack.
