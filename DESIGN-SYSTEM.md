# Design System Specification (Revision 2)

**Direction:** Quiet Editorial Monograph (Single-Font, Paper & Ink, Progressive Disclosure)  
**Theme Support:** Warm Archival Light Mode (default) + Warm Obsidian Dark Mode (`.dark` class with Tailwind v4 `@custom-variant dark`)

---

## 1. Typography (Single Cohesive Typeface)

- **Primary Typeface:** `Source Serif 4` (weights `400`, `500`, `600`, italic `400`) used uniformly across headings, body prose, navigation, and metadata.
- **Technical Snippet Fallback:** System `ui-monospace` strictly inside actual command snippets (such as the `xrandr` patch inside an expanded project drawer), never on headings, dates, or section labels.
- **Type Scale:**
  - Opening Headline (`h1`): `clamp(2rem, 3.6vw, 2.85rem)` · weight `500` · line-height `1.16` · tracking `-0.02em`
  - Section Label (left margin rail): `0.9375rem` (`15px`) · weight `500` · muted graphite
  - Item / Project Title (`h3`): `1.0625rem` (`17px`) · weight `500` · line-height `1.35`
  - Body Prose: `1.0625rem` (`17px`) · weight `400` · line-height `1.72` · measure `60ch–64ch`
  - Secondary Notes / Years: `0.875rem` (`14px`) · `tabular-nums`

---

## 2. Semantic Color Tokens

### Light Mode (`:root`)
- `--bg-canvas`: `#F7F6F2` (warm archival paper)
- `--bg-surface`: `#FCFBF8` (subtle expanded panel surface)
- `--bg-subtle`: `#EFECE4` (subtle hover & schematic ground)
- `--bg-beyond`: `#F1F2EC` (quiet organic tint for *Beyond the Terminal*)
- `--text-primary`: `#1A1918` (deep charcoal ink, >15:1 contrast)
- `--text-secondary`: `#474540` (warm graphite prose, >8.5:1 contrast)
- `--text-muted`: `#6E6B63` (years, subtle notes, >5:1 WCAG AA contrast)
- `--accent`: `#2E4D42` (quiet deep forest-ink for subtle interactive cues)
- `--border-hairline`: `#E4E0D8` (whisper architectural rule)
- `--border-strong`: `#CBC5B8` (interactive hover rule)

### Dark Mode (`.dark`)
- `--bg-canvas`: `#141413` (warm obsidian charcoal)
- `--bg-surface`: `#1B1A18` (subtle expanded drawer)
- `--bg-subtle`: `#22211E` (hover & schematic ground)
- `--bg-beyond`: `#161916` (quiet deep moss-black shift for *Beyond the Terminal*)
- `--text-primary`: `#EAE7DF` (warm parchment ink, >13.5:1 contrast)
- `--text-secondary`: `#BEB9AE` (soft stone prose, >8.5:1 contrast)
- `--text-muted`: `#969186` (years & notes, >5.5:1 WCAG AA contrast)
- `--accent`: `#8EB3A3` (quiet sage-ink accent)
- `--border-hairline`: `#292724`
- `--border-strong`: `#3F3C37`

---

## 3. Layout & Rhythm

- **Editorial Reading Width:** `max-w-[920px]` centered on `1440px` desktop with generous horizontal breathing room (`px-6 sm:px-10`).
- **Margin-Note Grid:** 12-column editorial split (`md:grid-cols-12`): left 3 columns hold quiet section labels (`About`, `Work`, `Community`, `Selected work`, `Domains`, `Notes`, `Beyond`, `Credentials`, `Contact`); right 9 columns carry content cleanly aligned to one vertical reading spine.
- **No Nested Cards:** Hairline `1px` rules (`border-t`) and generous vertical whitespace (`py-16 sm:py-20`) separate sections without boxed cards or shadows.
- **Theme Toggle:** Minimal, borderless 18px half-filled eclipse SVG inside a `40×40px` accessible button (`aria-label="Toggle color theme"`) placed cleanly at the right edge of the single-row top navigation.
