# EZ Solutions: brand notes

Taken from the live site (https://ez-solutions.co): its CSS custom properties, the logo PNG (by pixel sampling), and its copy.

## Colours

### Taken from the source
| Token | Hex | Where it comes from |
|---|---|---|
| Logo crimson | `#B91C3C` | Red dots in `apple-icon.png` |
| Logo charcoal | `#333333` | Dark dots in `apple-icon.png` |
| Site accent | `#D41F42` | `--color-accent` |
| Accent hover | `#B81835` | `--color-accent-hover` |
| Accent bright | `#FF3D5C` | `--color-accent-bright` |
| Accent glow | `rgba(212,31,66,.28)` | `--color-accent-glow` |
| Sky tint | `rgba(99,149,255,.08)` | `--color-sky-tint` (the only cool colour on the live site) |
| Live bg / surfaces | `#FFFFFF`, `#F6F8FC`, `#EEF2FA`, border `#E2E8F4` | The live site has a light theme |
| Dark text | `#12141A`, `#111111`, `#1A1A1A` | Body and heading text |

### Proposed dark palette for the new build
The brief asks for a dark Linear/Vercel-style look. Crimson stays as the only accent and glow colour.

| Role | Value |
|---|---|
| `bg` | `#07080B` (near-black, slightly cool) |
| `bg-elevated` | `#0E1015` |
| `surface/glass` | `rgba(255,255,255,0.04)` + `backdrop-blur` |
| `border` | `rgba(255,255,255,0.08)`; gradient border runs from `rgba(255,61,92,.5)` to transparent |
| `text` | `#F2F2F2` (the logo's dark-mode text token on the live site) |
| `text-muted` | `#9A9A9A` (the logo's dark-mode muted token on the live site) |
| `accent` | `#D41F42`; hover `#B81835`; highlight `#FF3D5C` |
| `glow` | `rgba(212,31,66,.28)`, used for radial glows, globe nodes and light trails |
| secondary (sparingly) | `rgba(99,149,255,.08)`, a cool counter-glow for depth on the globe and in backgrounds |

On dark backgrounds the logo's charcoal dots switch to `#9A9A9A`, as the live site already does.

## Typography
- **Live site:** Cormorant Garamond (serif headings) and DM Sans (body).
- **New build (per brief):**
  - Display: **Satoshi** or **General Sans** (Fontshare, self-hosted via `next/font/local`). Huge sizes, tracking about −0.04em, weights 500–700.
  - Body: **Inter** (`next/font/google`).
  - Mono (eyebrows, step numbers, stats labels): **JetBrains Mono** or the system mono, uppercase, tracking +0.18em. This echoes the spaced "EZ - SOLUTIONS" wordmark and the "EST. 2019 · LOS ANGELES, USA" eyebrow.
  - Dropping the serif is a real brand shift. If you'd rather keep a link to the old site, Cormorant Garamond italic can be used for one or two emphasis words in headlines.

## Logo
- The mark is a 5×4 dot matrix of crimson and charcoal dots (`/public/brand/apple-icon.png`, 180×180). It is rebuilt as an inline SVG in `src/components/ui/Logo.tsx`.
- The wordmark is "EZ - SOLUTIONS" in widely tracked uppercase, with the dash in crimson.
- No vector or large raster logo was found on the live site. If one exists, please send it.

## Tone of voice
- Plain-spoken B2B SaaS that is confident but not hype-driven. Key phrases: "one-of-a-kind ERP", "tremendous value", "seamlessly connected", "end-to-end journey", "every industry".
- The site states repeatedly that EZ Solutions is a **software company, not a logistics or freight operator**. The design should not suggest that EZ Solutions moves freight.
- Audience: startup CPG founders and operations leads at growing brands (F&B, healthcare, electronics, retail, procurement).

## Content issues found on the live site (please confirm)
1. **Client logos don't match their names.** "Harbor Medical Supply" uses soda-can clipart, "Atlas Freight Group" uses a "Sparkling Jewelry Inc." logo, and a third entry is called "New Client". With only two real-looking entries, the marquee will need real logos.
2. **Stats conflict.** The hero says **24+** Happy Clients while the counter block in the CMS says **25+**. The CMS counter block also lists 15 Achievements and 21 Projects Completed, which show as "0" on the live site. The brief asks for "24+ clients, 4 US locations, est. 2019", so the build uses those three figures.
3. **Location.** The hero says "Los Angeles, USA", the contact page says "Simi Valley, LA 93065, USA", and "4 US Locations" has no addresses listed.
4. **Social links** go to generic linkedin.com, youtube.com and facebook.com homepages. The real profile URLs are needed.
5. **Per-User pricing copy is truncated on the live site:** "Matches the pricing model of platforms Because EZ Solutions…". It is kept verbatim for now.
6. The `/solutions` URL returns 404 on the live site, where the page is `/services`. The new build uses `/solutions` as the brief asks. A redirect from `/services` can be added.
7. The live FAQ page lists the "free trial" question twice. The duplicate is removed in `faq.ts`.
8. The footer copyright says 2025. The new build will use the current year.
