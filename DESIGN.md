---
name: xDiciTech Studio
description: High-contrast editorial AI cinema and creative engineering studio system (Dark Screening Stage + Warm Stone Dossier).
colors:
  obsidian-ground: "#06080D"
  obsidian-band: "#090D16"
  marquee-band: "#0A0E17"
  stage-surface: "#0E131F"
  stage-hover: "#141B2B"
  control-surface: "#161F33"
  control-hover: "#1E2A44"
  recessed-frame: "#040609"
  ink-white: "#FFFFFF"
  ink-primary: "#F8FAFC"
  ink-secondary: "#D1DAE6"
  ink-muted: "#94A3B8"
  line-dark: "#222C40"
  line-dark-strong: "#384766"
  stone-ground: "#F4F2EC"
  paper-surface: "#FFFFFF"
  ink-obsidian: "#090C12"
  ink-obsidian-hover: "#1E2536"
  ink-slate: "#2D3848"
  ink-stone-muted: "#526075"
  line-stone: "#D5D1C6"
  line-stone-strong: "#ABA596"
  signal-amber: "#FF6B2B"
  signal-amber-hover: "#FF824C"
  signal-amber-tint: "#FF9E75"
  burnt-amber: "#C2410C"
  cobalt-primary: "#3B82F6"
  cobalt-deep: "#1D4ED8"
  cobalt-deep-hover: "#1E40AF"
  cobalt-soft: "#60A5FA"
  cobalt-tint: "#93C5FD"
  emerald-primary: "#10B981"
  emerald-bright: "#34D399"
  emerald-tint: "#6EE7B7"
  emerald-ink: "#04130C"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "4.1rem"
    fontWeight: 800
    lineHeight: 1.03
    letterSpacing: "-0.032em"
  display-hero:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1.03
  display-sm:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 800
    lineHeight: 1.03
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  headline-sm:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.95rem"
    fontWeight: 800
    lineHeight: 1.08
  title-lg:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.65rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
  micro:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.35
rounded:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "28px"
components:
  button-signal:
    backgroundColor: "{colors.signal-amber}"
    textColor: "{colors.obsidian-ground}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-whatsapp:
    backgroundColor: "{colors.emerald-primary}"
    textColor: "{colors.emerald-ink}"
    rounded: "{rounded.md}"
    padding: "16px 24px"
  studio-card:
    backgroundColor: "{colors.stage-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "28px"
  dossier-card:
    backgroundColor: "{colors.paper-surface}"
    textColor: "{colors.ink-obsidian}"
    rounded: "{rounded.lg}"
    padding: "28px"
  monolith-card:
    backgroundColor: "{colors.ink-obsidian}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "32px"
---

# Design System: xDiciTech Studio

## Overview

**Creative North Star: "Screening Stage & Executive Dossier"**

xDiciTech breaks out of uniform dark-SaaS templates by pairing two high-contrast chapters: a **Deep Obsidian Screening Stage** (`#06080D`) where real Google Veo 3.1 commercials, asymmetric Bento reels, and an interactive production pipeline take center stage, followed by a **Warm Architectural Stone Dossier** (`#F4F2EC` with `#090C12` ink) where executives evaluate services, process milestones, and packages with effortless 17:1 contrast before closing in the Obsidian WhatsApp Brief Terminal.

## Colors

Every foreground/background pair is engineered for verified WCAG AA/AAA contrast.

### Primary
- **Signal Amber** (`#FF6B2B`, hover `#FF824C`): Paired strictly with `#06080D` Obsidian ink on primary buttons (`7.6:1` AAA contrast). On dark tags, tinted to `#FF9E75`; on light stone surfaces, deepened to **Burnt Amber** (`#C2410C`, `5.2:1` contrast).

### Secondary
- **Cobalt Engineering** (`#3B82F6` / `#1D4ED8` on light, `#93C5FD` / `#60A5FA` on dark): Distinguishes custom software, web conversion systems, and code readouts.

### Tertiary
- **Hardware Emerald** (`#10B981`, hover `#34D399`): Paired with `#04130C` deep ink (`8.9:1` AAA contrast) for WhatsApp conversion triggers, and `#6EE7B7` on dark tags for ESP32/IoT engineering.

### Neutral
- **Dark Chapter:** `#06080D` ground, `#0E131F` card stage, `#222C40` structural hairlines (`#384766` strong), `#F8FAFC` / `#D1DAE6` / `#94A3B8` inks.
- **Stone Dossier Chapter:** `#F4F2EC` stone ground, `#FFFFFF` paper sheets, `#D5D1C6` rules, `#090C12` primary ink (`17.4:1`), `#2D3848` body ink (`10.8:1`).

## Typography

**Display Font:** `Bricolage Grotesque` (weights 600–800)
**Body Font:** `Manrope` (weights 400–800)
**Label/Mono Font:** `JetBrains Mono` (tabular timecodes, pipeline specs, step markers)

## Layout

- **Hero:** Editorial signature rail over an asymmetric Cinema Showreel stage with live GPU progress bar and timecode.
- **Portfolio:** 12-column asymmetric Bento grid (`7 + 5` lead reels followed by `4 + 4 + 4` architectural cells).
- **Pipeline:** Interactive 3-tab production inspector (`5 + 7` split).
- **Dossier Chapter:** Warm stone full-bleed region housing Services, 3-Step Process, and Solution Tiers with a central `#090C12` monolith tier.

## Elevation & Depth

Elevation is declared once per surface: `.studio-card` and `.dossier-card` use crisp structural 1px borders (`#222C40` and `#D5D1C6`), while `.monolith-card` uses physical dark drop shadow (`0 24px 48px -16px rgba(9, 12, 18, 0.32)`). Zero neon glows.

## Shapes

`16px` (`rounded-2xl`) outer cards, `12px` (`rounded-xl`) media frames and buttons, `9999px` (`rounded-full`) status pills and floating WhatsApp bar.

## Components

- **Choreographed Hero Entrance:** One-shot wave (`0ms` Lead H1 → `90ms` Support copy → `130ms` Cinema Stage → `150ms` CTAs; decorative metadata fades in place without movement).
- **Live Showreel Monitor:** Blur-bridge crossfade (`180ms`, `blur(3px)`) on reel swap + `scaleX` progress bar + `tabular-nums` timecode.
- **Off-Main-Thread Marquee:** Pure CSS `translate3d(-50%, 0, 0)` capability ribbon that pauses on hover and disables under `prefers-reduced-motion`.
- **Floating Conversion Pill:** Appears smoothly after `520px` scroll and hides automatically when `#cotizador` enters view.

## Do's and Don'ts

**Do:**
- Maintain dark ink (`#06080D` / `#04130C`) on bright Signal Amber (`#FF6B2B`) and Emerald (`#10B981`) buttons for AAA legibility.
- Animate composite-only properties (`transform`, `opacity`) and gate hover lifts behind `@media (hover: hover) and (pointer: fine)`.

**Don't:**
- Never put white text on medium orange (`#F97316`) or low-contrast gray placeholders.
- Never nest bordered cards inside `.studio-card` or `.dossier-card`.
