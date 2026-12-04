# Won J. You Studios — Pixel-Accurate Replica (`wonjyou.studio`)

## Target URL
- **Target**: `https://wonjyou.studio/`

## Run Command
```bash
npm install
npm run dev
```
- **Production Build**: `npm run build`
- **Unit Tests**: `npx tsx --test src/utils/studioLogic.test.ts`
- **Style Assertion Gate**: `node scripts/assert-styles.mjs --assertions 03-design-spec/assertions.json --clone-styles 06-qa/cycle-2/clone-styles.json --out 06-qa/cycle-2/metrics.json`

## What Was Cloned
### 1. Routes (`6/6`)
- **`/` (Home)**:
  - `I. Intro` (`#section-intro`): Full-viewport hero with `Avantt` ExtraBold (`800`) coral-red (`rgb(239, 81, 67)`) display headings (`EDUCATOR`, `COACH`, `MENTOR`, `CONSULTANT`), `"Design mentorship by Won J. You"` callout link, `"SCROLL TO DISCOVER"` indicator, and the 111-frame WebP canvas sequence (`#intro-canvas` frames 1–50 auto-play intro + `#scroll-canvas` frames 51–111 scroll-scrubbed portrait).
  - `II. Mentorship` (`#section-1` & `#section-mentorship`): Horizontal scroll track (`>= 1200px`) with `"Same passion. New mission."`, word-by-word `.word-mask` scroll highlight bio, inline `"SHOWREEL DESIGN BY WON"` video preview + modal flip player (`/videos/Showreel.mp4`), and `"MEET WON"` SVG `<clipPath id="myMask">` scroll-zoom portal over `/videos/Coaching-Home.mp4` with full-screen video overlay player and WebVTT captions (`/videos/Coaching-Home.vtt`).
  - `III. About` (`#section-about`): Sunset-orange (`rgb(255, 178, 97)`) `"OVER 20 YEARS HELPING STARTUPS DISRUPT MARKETS & FORTUNE 500S INNOVATE AT SCALE"` dual-layer clip-path scrub section with floating parallax photography (`/Won/Home/1.jpg`..`6.jpg`) and Lottie signature (`/lottie/Signature-Orange.json`).
  - `IV. Brand Experience` (`#section-brand-experience`): 15-brand interactive & scroll-scrubbed showcase (`American Express`, `AARP`, `Porsche`, `ESPN`, `The Home Depot`, `Moët Hennessy`, `Nikon`, `Kimberly-Clark`, `Duracell`, `Intel`, `Cadillac`, `Discovery`, `Edward Jones`, `Cotton USA`, `IBM`) with synchronized project imagery (`/Won/Home/Logos/1.jpg`..`15.jpg`) and coral-red clip-path fill.
  - `V. Education` (`#section-education`): `"You can call me Professor"` 7-layer vertical fan-out typography stack (`data-ty` scroll scrub) and `"Professor of UX — Educating the Next Generation of Design Rebels & Changemakers."` section.
  - `VI. Get in touch` (`#section-get-in-touch`): `"LET'S HAVE A CHAT"` interactive reveal cards (`Schedule a call`, `Leave a message`, `Email me`) with looping background videos (`/videos/gif-1.mp4`, `/videos/gif-2.mp4`) and global footer with Lottie social icons and quote.
- **`/about/` (About My Story)**:
  - Full-bleed `"WON J. YOU"` SVG display title + `"Preparing Tomorrow's Design Leaders Today"` over `/Won/About/01.jpg` with red Lottie signature (`/lottie/Signature-Red.json`).
  - Mission statement word-mask scrub, `"I'M A BUILDER / DREAMER / MENTOR"` display section, 6-panel horizontal scroll achievements gallery (`#section-achievements`), 14-industry interactive hover logo marquee (`#section-industries` with 89 client SVGs), 4-column horizontal-stack Recognition & Press Mentions viewer (`#section-recognition` with 14 press preview cards), and `"MY STORY"` biography.
- **`/services/` (Services)**:
  - `"LET ME HELP YOU ACHIEVE YOUR GOALS"` 5-line `heading_260` hero with top-right video player (`/videos/Coaching-Services.mp4`) and numbered `"WAYS I CAN HELP"` anchor list (`1`–`6`).
  - 6 full service breakdown sections (`Portfolio development`, `Interview preparation`, `Design entrepreneurship`, `DesignOps`, `Design at startups`, `Design management`) with 24-deliverable grid items and 9-client Radix-style collapsible Testimonials accordion (`#section-testimonials`).
- **`/mentorship/` (Mentorship Program)**:
  - Warm-sand (`rgb(254, 233, 206)`) light-theme route with inverted left nav rail, `"Ready to level up your career?"` hero, mentor credentials & statistics (`20+ years`, `500+ designers mentored`, `5.0 rating`), 4-step mentorship process, 2 pricing tier cards (`Quick-Start Call` & `Ongoing Mentorship`), and 8-question collapsible FAQ accordion.
- **`/terms/` & `/privacy/`**:
  - Legal Terms of Use and Privacy Policy pages with quick-jump table of contents.

### 2. Breakpoints (`3/3`)
- **Desktop (`>= 1200px`)**: `12`-column CSS grid, `54px` fixed left vertical navigation rail, `calc(clamp(8.5rem, 4.4444444vw, 10rem) * 1440 / 1920)` fluid root `rem` scaling (`7.5px` at `1440px`), horizontal GSAP scroll pinning on Home and About.
- **Tablet (`768px – 1199px`)**: `8`-column CSS grid, `54px` fixed top navigation bar, vertical flow layout.
- **Mobile (`<= 767px`)**: `4`-column CSS grid, `54px` fixed top navigation bar, compact display typography and mobile Recognition accordion.

### 3. Interactive States & Modals
- **Full-Screen Navigation Drawer (`.styles_menu__9VCB2`)**: Toggled via `.styles_burger__5IS8Z`, with staggered link slide-in, autoplay `/videos/Menu.mp4` preview, and social links.
- **Contact Drawer Modal (`LET'S CONNECT`)**: Coral-red (`rgb(239, 81, 67)`) slide-over drawer with circular close button, social links, `calendly.com`, `mentorcruise.com`, and phone/email links.
- **Colophon Drawer Modal**: Warm-sand (`rgb(254, 233, 206)`) slide-over credits drawer triggered from the footer `"Colophon"` button.
- **Cookie Notice Dialog**: Persistent bottom-right consent dialog (`Accept` / `Decline`, stored in `localStorage`).

## Assets & Local Rewiring
Per the user's explicit instruction to extract all original assets from `https://wonjyou.studio/` and rewire them locally for seamless performance and parity, all **303 assets** are served directly from `/public/` with zero external hotlinks:
- **Fonts (`/public/fonts/`)**: `avantt-500.woff2` (Medium), `avantt-700.woff2` (Bold), `avantt-800.woff2` (ExtraBold).
- **111-Frame Hero WebP Sequence (`/public/png/`)**: `1stwebp/1.webp`..`50.webp`, `2ndwebp/51.webp`..`111.webp`, `1stnew/1.png`.
- **Videos & Captions (`/public/videos/`)**: `Coaching-Home.mp4`, `Coaching-Home.vtt`, `Coaching-Services.mp4`, `Showreel.mp4`, `Menu.mp4`, `gif-1.mp4`, `gif-2.mp4`.
- **Lottie Animations (`/public/lottie/`)**: `01_mail_new.json`, `02_globe_new.json`, `03_linkedin_new.json`, `04_instagram_new.json`, `Signature-Orange.json`, `Signature-Red.json`.
- **Photography & Brand Assets (`/public/Won/` & `/public/svg/`)**: All 181 project images, portraits, 89 industry client SVGs, 14 press mention previews, and play icon SVGs.

## Final Style Assertion Results
Verified via `scripts/assert-styles.mjs` at `1440×900` against `03-design-spec/assertions.json`:
- **Total Assertions**: `32`
- **Passed**: `32`
- **Failed**: `0` (`06-qa/cycle-2/metrics.json`)

## Known Gaps
- Google Analytics tracking script is intentionally omitted when clicking "Accept" on the Cookie Notice dialog to keep the clone self-contained and free of third-party telemetry.
