# Handoff: SOURR Run &amp; Ride Club — Website

## Overview

A one-page marketing site for **SOURR**, a run and ride club from Meschede in the Sauerland (Germany). Its job is to answer four questions for a stranger in under a minute: what is this, when do you meet, what is next, and how do I show up. There is no login, no account, no CMS — the only dynamic behaviour is date maths (what is still upcoming, and how long until the next session) and an `.ics` download.

Language is German for logistics, English for the emotional lines. This mix is the brand, not an oversight — do not translate one into the other.

## About the design files

The files in `site/` are a **design reference built in HTML/React-via-Babel** — a prototype that shows the intended look and behaviour. They are **not production code to ship**. The task is to recreate this design in the target codebase's own environment (Next.js, Astro, Nuxt, plain HTML, whatever exists) using its established patterns. If no codebase exists yet, this is a static marketing page with a tiny bit of client-side logic: **Astro or Next.js static export is the natural fit**, and no backend is required.

What *should* be carried over verbatim: `tokens/` (the CSS custom properties), `assets/` (the wordmark and photography), and every numeric value in this README.

## Fidelity

**High fidelity.** Colours, type scale, spacing, easing and copy are final. Recreate pixel-for-pixel. The one deliberately unfinished area is fonts — see *Typography*.

---

## Design tokens

Ship `tokens/styles.css` (which `@import`s the five files in `tokens/tokens/`) or port the values into the target system.

### Colour — three, and that is the whole palette

| Token | Value | Use |
|---|---|---|
| `--sourr-white` | `#FFFFFF` | page background (light), type on photography and on orange |
| `--sourr-black` | `#000000` | page background (dark), type on white, photo underlay |
| `--sourr-orange` | `#FF3600` | the accent: marquee bands, eyebrows, active nav, primary buttons, hairlines |
| `--sourr-grey` | `#D9D9D9` | empty image plate only — not a UI grey |

There is no grey scale and no semantic red/green. Only four pairings are legal: black-on-white, white-on-black, white-on-orange, orange-on-white. Neutral separators are `rgba(0,0,0,.18–.25)` on light and `rgba(255,255,255,.30–.35)` on dark.

### Typography scale

Fluid; each step is a `clamp()` between a phone and a desktop value.

| Step | `font-size` | `line-height` | `letter-spacing` |
|---|---|---|---|
| hero | `clamp(40px, 7.6vw, 120px)` | `0.86` | `0em` |
| title | `clamp(32px, 4.8vw, 80px)` | `1` | `-0.03em` |
| lead | `clamp(22px, 2.9vw, 60px)` | `1.06` | `-0.03em` |
| meta | `clamp(19px, 1.55vw, 30px)` | `1.2` | `-0.03em` |
| stat / countdown digits | `clamp(34px, 4.4vw, 68px)` | `0.9` | `-0.03em` |
| body (running copy) | `clamp(16px, 1.25vw, 24px)` | `1.45` | `-0.01em` |

Two rules that matter:

1. **Headings, labels, buttons and nav are `text-transform: uppercase`.** Running paragraphs are **not** — sentence case, for readability.
2. **`meta` floors at 19px on purpose.** `#FF3600` is only 3.63:1 against white, which passes WCAG AA only as *large bold text* (≥18.66px bold). Never render orange text below 19px on white.

### Spacing & geometry

- Page gutter: `--site-gutter: clamp(20px, 4vw, 63px)` (63px is the source poster margin).
- Section padding: `clamp(56px, 8vw, 120px)` top and bottom.
- **Border radius: `0` everywhere.** No exceptions — not on buttons, cards, inputs or images.
- **No shadows.** No elevation model at all.
- Hairlines: `1px` separators, `2px` accent rules under FAQ terms and pillar headings.
- Marquee band: height `clamp(46px, 5vw, 75px)`, rotation `-3.27deg`, full-bleed at `left: -20%; width: 140%`.

### Motion

Single easing: `cubic-bezier(.16, 1, .3, 1)`.

| Thing | Duration |
|---|---|
| scroll reveal (opacity 0→1, translateY 34px→0) | 900ms, staggered 80–140ms per sibling |
| hero photo scale 1.12→1 | 30s, once |
| marquee text scroll | 18s linear, infinite |
| tile photo zoom on hover (scale 1.05) | 900ms |
| link card slide (`translateX(10px)`) + arrow (`6px`) | 420ms |
| button / nav colour swap | 280ms |

All of it must be disabled under `prefers-reduced-motion: reduce`, including `scroll-behavior`.

---

## Typography — font substitution (needs a decision)

- **DynaPuff Bold** — the accent face, used for the logotype and for exactly one word per headline. On Google Fonts, loaded via `@import` in `tokens/tokens/fonts.css`. Correct as-is.
- **Helvetica Neue Bold** — the display face for everything else. **No font binary was ever supplied.** It currently resolves through `"Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif`, which is right on macOS and falls back to Arial elsewhere. Before launch either license Helvetica Neue web fonts or substitute a licensable neo-grotesque (Inter Tight, Neue Haas Grotesk, Söhne). **Flag this to the client rather than deciding silently.**

The accent-word detail: the space between the Helvetica text and the DynaPuff word must sit **outside** the tracked span, plus `margin-left: 0.14em`. DynaPuff's space glyph is narrow and `-0.07em` tracking otherwise eats it, welding the words together.

---

## Sections, in order

### 1. Countdown strip (`NextUp`)

Directly under the sticky header, full-bleed, black background (`rgba(255,255,255,.08)` in dark mode), white type, `clamp(18px, 2.2vw, 28px)` vertical padding. Flex row, `space-between`, wraps on narrow screens.

- Left: an orange `Kind` badge reading "Nächster Termin", the session name beside it, and the weekday/time underneath in body case.
- Right: four number groups — `Tage : Std : Min : Sek` — digits at the stat step with `font-variant-numeric: tabular-nums`, labels beneath at `meta` size, opacity `.75`. Separators are `:` at `opacity .35`.

Ticks every second. Wrapped in `role="timer" aria-live="off"` with a full `aria-label` so screen readers get the value on demand instead of once per second.

### 2. Header

Sticky, `z-index: 40`, background follows the theme, `1px` bottom border. Wordmark left at 112px wide. Nav centre-right: five items — Club, Weekly, Termine, Erstes Mal, Mitmachen — uppercase at `meta` size, `10px 14px` padding. Active item is white-on-orange plus `aria-current="true"`; hover is `rgba(0,0,0,.08)` / `rgba(255,255,255,.14)`. Right: an orange "Lauf mit" button. Below **1080px** the nav collapses behind a bordered "Menü" / "Zu" toggle (`aria-expanded` + `aria-controls`) and opens as a full-width panel under the header.

### 3. Hero

`min-height: clamp(560px, 86vh, 940px)`, black, full-bleed photo (`photo-run-feet.jpg`, `object-position: 50% 62%`) with the slow scale-down. An orange marquee band reading "Runs Rides" sits above the text block as a flow sibling — **not** absolutely positioned against the section, so it can never collide with a wrapped headline.

Content block bottom-aligned, carrying its own protection gradient (`to top, rgba(0,0,0,.92) → .88 62% → .62 88% → transparent`). Attaching the scrim to the text block rather than the section is deliberate: it grows with the copy, so contrast holds at any wrap length.

- `h1` at the hero step, white: "Running feels better **together.**" (hard break after "feels").
- Under it, `meta`: "Run &amp; Ride Club · Meschede · Sauerland".
- Right: a "Termine ansehen" button linking to `#events`.

### 4. Club (`#purpose`)

Theme background, an orange route-line SVG bleeding off the left edge (hidden below 760px).

- Eyebrow: "Was wir machen".
- `h2`: "Wir laufen nicht weg. Wir laufen **los.**"
- Two body paragraphs, `max-width: 42ch`, sentence case.
- Three pillars in a 3-column grid (single column below 1080px), each with a `2px` orange top rule: **01 Dein Tempo**, **02 Kein Beitrag**, **03 Community First**. Number in orange at `clamp(30px, 3.4vw, 52px)`, heading at `lead`, body beneath.

### 5. Weekly

Eyebrow "Jede Woche, das ganze Jahr", `h2` "Zwei feste Termine." Then two photo tiles side by side, separated by a `1px` rule, `min-height: clamp(340px, 36vw, 500px)`, single column below 760px. Each tile: full-bleed photo, bottom-aligned content on a `to top` gradient, an orange kind badge (Run / Ride), `h3` "Dienstag · 18:00 Uhr" at `lead`, then the detail and the address in body case.

| | Run | Ride |
|---|---|---|
| Day | Dienstag (`dow: 2`) | Donnerstag (`dow: 4`) |
| Time | 18:00 | 17:30 |
| Detail | Easy 5 km · so schnell, wie du kannst | Rollrunde durchs Sauerland · Tempo nach Gefühl |
| Meeting point | Le-Puy-Straße 15, 59872 Meschede | same |

### 6. Quote

Full-bleed **orange** field, `clamp(72px, 12vw, 180px)` vertical padding. A single `figure` / `blockquote`: "Come for the run. Stay for the **people.**" in white at `clamp(34px, 6.2vw, 104px)` / `0.95` / `-0.03em`, `text-wrap: balance`. Caption beneath: "— SOURR Sport Club" at `meta`, opacity `.85`. Nothing else in the section.

### 7. Termine (`#events`)

A marquee divider, then eyebrow "Nur was noch kommt", `h2` "Upcoming Dates.", and on the right the button **"Alle Termine in den Kalender"**.

Card grid: 4 columns above 1380px, 3 above 1080px, 2 above 760px, 1 below. Gap `clamp(16px, 2vw, 28px)`. **Exactly four cards render initially**; a centred ghost button **"Mehr laden (n)"** appends four more and reports how many remain, disappearing when the list is exhausted.

Each card is black with white type:
- Photo strip `clamp(200px, 22vw, 280px)` tall, zooming 5% on card hover.
- Date block flush to the top-left corner, orange with white type — **inverted to white with orange type when `feature: true`** (the Christmas Home Run, matching the club's own highlighting). Day at `clamp(34px, 3.6vw, 56px)`, month beneath at `meta`.
- Kind badge flush top-right, white with black type.
- Body: `h3` name at `lead`; then weekday · time · distance in **orange** at `meta`; then the meeting point and the reward in body case.
- Footer: a ghost **"+ Kalender"** button downloading that single event.

If nothing is upcoming, the grid is replaced by: "Gerade keine Sondertermine. Dienstag und Donnerstag laufen trotzdem."

### 8. Highlights

Two consecutive full-bleed photo sections, `min-height: clamp(420px, 58vh, 720px)`, content bottom-aligned on a protection gradient. The first is left-aligned, the second right-aligned. Each carries an orange kicker at `meta` and a `title`-step statement, `max-width: 18ch`.

1. `photo-road.jpg` — "Dienstag, 18:00" / "Fünf Kilometer, die den ganzen Tag **retten.**"
2. `photo-riders.jpg` — "Donnerstag, 17:30" / "Rollen bis die Sonne weg ist."

### 9. Erstes Mal (`#first`)

Newcomer onboarding — the real barrier to a first club run is not knowing what happens.

- Eyebrow "Noch nie mitgelaufen?", `h2` "Dein erstes Mal. In vier **Schritten.**"
- An ordered list of four steps, each a `1px`-topped row: a two-digit orange number in a `minmax(64px, 110px)` column, then `h3` at `lead` and a body paragraph at `max-width: 52ch`. Below 760px the number stacks above the text.
  1. **Einfach auftauchen** — Zehn Minuten vorher an der Le-Puy-Straße 15. Kein Anmelden, keine Liste, kein Beitrag. Sag einfach Hallo.
  2. **Sag, wie schnell du magst** — Wir teilen uns in Gruppen auf. Es gibt immer eine, die langsamer läuft als du denkst — und die wartet.
  3. **Fünf Kilometer, das war's** — Dienstag laufen wir 5 km, Donnerstag rollen wir. Wer früher abbiegen will, biegt früher ab. Niemand rechnet nach.
  4. **Danach bleiben** — Der beste Teil kommt nach dem letzten Kilometer. Genau deshalb kommen die Leute wieder.
- Then an `h3` "Was alle vorher fragen" in orange and a 2-column `dl` (1 column below 760px), each term on a `2px` orange rule:
  - *Ich bin zu langsam.* — Bist du nicht. Wir laufen so schnell, wie du kannst — das ist keine Floskel, das ist die Regel.
  - *Brauche ich Ausrüstung?* — Schuhe. Beim Ride ein funktionierendes Rad und einen Helm. Sonst nichts.
  - *Was kostet das?* — Nichts. SOURR ist kein Verein und hat keine Mitgliedschaft.
  - *Und bei Regen?* — Dann laufen wir bei Regen. Abgesagt wird nur bei Gewitter oder Eis.

### 10. Mitmachen (`#join`)

Two columns (`1fr 480px`, single column below 1080px).

Left: eyebrow "Mitmachen", `h2` "Keine Anmeldung. Kein Beitrag. **Nur da sein.**", a body paragraph pointing at the two communities, and the meeting address in an `address` element.

Right: two large link cards plus a compact countdown in a `2px`-bordered box.

| Card | Background | Copy | Note |
|---|---|---|---|
| WhatsApp Community | orange | "WhatsApp Community" | Alle Treffpunkte, kurzfristige Änderungen, Fotos danach. |
| Strava Club | black (or `rgba(255,255,255,.12)` in dark) | "Strava Club" | Strecken, Kilometer, die Runde vom Dienstag. |

Each has a `→` flush right; the card slides `10px` and the arrow `6px` on hover. **Both `href`s are currently `#` — the real WhatsApp invite and Strava club URLs are still outstanding from the client.** There is deliberately **no contact form**.

### 11. Footer

Black, wordmark at 200px, WhatsApp and Strava text links (white with a `2px` orange underline), address, and the club line: "Come for the run. Stay for the **people.**"

---

## Data model

```js
// Weekly fixture
{ kind: "Run"|"Ride", day: "Dienstag", dow: 2, time: "18:00",
  title: "Weekly Run", detail: "…", place: "…", photo: "photo-run-feet.jpg" }

// Special event
{ iso: "2026-12-24", start: "10:00", kind: "Run", name: "Christmas Home Run",
  km: "5 km", dur: 3, feature: true,
  place: "…", reward: "…", photo: "photo-group-run.jpg" }
```

`dur` is the event length in hours (used only for the `.ics` end time). `feature` inverts the date block.

### Current event list

| Date | Kind | Name | Distance |
|---|---|---|---|
| 19.07. | Ride | 80km Easy Ride | 80 km |
| 26.07. | Run | Run x friends of tea | 5 km |
| 09.08. | Ride | 100km Easy Ride | 100 km |
| 30.08. | Run | Summer Run | 5 km |
| 03.09.–06.09. | Ride | Sauerlandrundfahrt | 4 days |
| 20.09. | Run | Trail Run | Trail |
| 04.10. | Ride | Summer Closing | Ride &amp; Social Run |
| 24.10. | Run | Oktober Run | 5 km |
| 24.12. | Run | Christmas Home Run | 5 km — `feature` |

**Unverified:** start times and the reward lines for Summer Run, Trail Run, Oktober Run and Christmas Home Run are placeholders. Confirm with the club before launch.

### Date logic (`site/data.js`)

- `upcomingEvents(now)` — drops anything before today (00:00 local) and sorts ascending. Past events vanish with no maintenance.
- `nextWeekly(fixture, from)` — next occurrence of a weekday fixture; rolls forward a week if today's slot has passed.
- `nextSession(now)` — merges both weekly fixtures with all upcoming events and returns whichever comes first. This drives the countdown.

Everything runs in the visitor's local timezone. If the site is ever statically pre-rendered, **the countdown and the event filter must run client-side**, or a visitor will see a stale list.

## Calendar export (`site/calendar.js`)

Plain `.ics` assembled as a string, no dependency, downloaded via a `Blob` + object URL.

- **"Alle Termine in den Kalender"** → `sourr-termine.ics`: both weekly fixtures as recurring series (`RRULE:FREQ=WEEKLY;BYDAY=TU` / `TH`) plus every upcoming event.
- **"+ Kalender"** per card → `sourr-<iso>.ics`, that event only.

Times are written `DTSTART;TZID=Europe/Berlin:YYYYMMDDTHHMMSS`. Commas, semicolons, backslashes and newlines in `SUMMARY` / `LOCATION` / `DESCRIPTION` are escaped per RFC 5545. Lines join with `\r\n`.

## State

| State | Where | Purpose |
|---|---|---|
| `dark` | site root | theme; seeded from `prefers-color-scheme`, persisted in `localStorage` under `sourr-site-theme` |
| `active` | site root | current section id, from a scroll listener; drives `aria-current` in the nav |
| `now` | countdown | `Date.now()`, 1s interval |
| `shown` | Termine | how many cards are visible (starts at 4, `+4` per click) |
| `menu` | header | mobile nav open/closed |

## Theme switch

A single control, fixed bottom-right, `role="switch"` with `aria-checked` — a 34×18 track with a 14×14 knob that slides on 220ms. Label reads "Light" or "Dark". Defaults to the OS preference and remembers the choice. Dark mode flips the white sections to black; photo sections are unchanged.

## Accessibility — WCAG 2.1 AA, must be preserved

- `header` / `nav` / `main` / `footer` landmarks; one `h1`; `h2` per section; `h3` per card, tile and step. Every section `aria-labelledby` its own heading.
- Skip link to `#main`, hidden until focused.
- `:focus-visible` → `3px solid #FF3600`, `outline-offset: 3px` (≥3:1 on both black and white, SC 1.4.11).
- In-page navigation moves focus to the target section, not just the scroll position.
- Every interactive target ≥44px high (SC 2.5.8).
- Orange text only at ≥19px bold (see *Typography*); small text on orange is **black** (7.1:1), never white.
- White type over photography always sits on a protection gradient attached to the text block.
- Countdown is `role="timer" aria-live="off"` with a descriptive `aria-label` (SC 2.2.2).
- Decorative photography and all line art are `aria-hidden="true"`; the hero photo has a real `alt`.
- `overflow-wrap: anywhere; hyphens: auto` on text elements so long German compounds cannot break out of their container.
- `prefers-reduced-motion` disables reveals, the hero pan, the marquee, hover transforms and smooth scrolling.

## Responsive

Content-driven, no fixed canvas. Breakpoints: **1380px** (event grid 4→3), **1080px** (nav → Menü disclosure; 3-column and split grids → 1; event grid → 2), **760px** (weekly tiles, FAQ and step rows → 1; event grid → 1; decorative line art hidden), **520px** (theme switch spans the gutter).

## Assets

All in `assets/`, extracted from the client's Figma file `__ SOURR Sports Club.fig` — **use these files, do not redraw or replace them**.

- `sourr-wordmark.svg` (190×51, `currentColor`) plus `-black`, `-white`, `-orange` variants for `<img>` use.
- `sourr-logo-tile.png` — the square badge, for favicon / OG / avatar.
- Photography: `photo-run-feet.jpg` (hero), `photo-road.jpg`, `photo-riders.jpg`, `photo-bike.jpg`, `photo-pack.jpg`, `photo-trail.jpg`, `photo-group-run.jpg`, `photo-ride-group.jpg`. Documentary, motion-blurred, near-monochrome — **do not colour-grade, brighten or replace with stock**.
- Line art: `line-wave-wide-orange.svg`, `line-wave-diag-orange.svg`, `line-wave-arc-orange.svg`, `line-wave-band-white.svg`. Hairline decoration only.

Photography is unoptimised at handoff — generate responsive `srcset` / AVIF variants during the build; the hero should be `fetchpriority="high"`, everything below the fold lazy.

## Files in this bundle

```
site/
  index.html      page shell; open directly in a browser to see the design
  site.css        breakpoints, focus styles, reveal + hover transitions, reduced motion
  data.js         club data, date filter, next-session logic
  calendar.js     .ics builder
  sections.jsx    all section components (Babel-transpiled in the browser)
  kit.jsx         app shell, scroll-spy, theme switch
  _ds_bundle.js   compiled SOURR component library (provides Wordmark, LineArt)
tokens/
  styles.css      entry point — @imports the five token files
  tokens/         colors, typography, layout, fonts, base
assets/           wordmark, badge, photography, line art
```

`site/index.html` runs offline from the filesystem apart from the React, Babel and Google Fonts CDN loads.

## Deployment notes

- Fully static. No API, no database, no forms to handle.
- Ship the two community URLs before going live; both are placeholders.
- Set `lang="de"`, a proper `<title>`, the meta description already in `index.html`, and OG tags using `sourr-logo-tile.png` or `photo-run-feet.jpg`.
- Drop React/Babel entirely if the target is Astro or plain HTML — the only JavaScript the page truly needs is the countdown, the theme switch, the load-more counter, the scroll-spy and the `.ics` download.
