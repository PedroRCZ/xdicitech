---
name: xDiciTech Studio
description: Architectural dark AI cinema and digital engineering studio system for client acquisition.
colors:
  obsidian-ground: "#090C12"
  slate-surface: "#101521"
  slate-elevated: "#151C2C"
  inset-frame: "#06090E"
  ink-primary: "#F5F7FA"
  ink-white: "#FFFFFF"
  ink-secondary: "#B4C0D3"
  ink-muted: "#7B899F"
  border-hairline: "rgba(255, 255, 255, 0.08)"
  scrollbar-thumb: "#232D42"
  scrollbar-thumb-hover: "#334261"
  scrollbar-modal-thumb: "rgba(255, 255, 255, 0.22)"
  cinema-amber: "#F97316"
  cinema-amber-hover: "#EA580C"
  precision-cobalt: "#2563EB"
  cobalt-soft: "#60A5FA"
  hardware-emerald: "#10B981"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  display-sm:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.06
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline-sm:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.12
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
  micro:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.35
rounded:
  xs: "4px"
  md: "12px"
  lg: "16px"
  pill: "9999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.cinema-amber}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.cinema-amber-hover}"
  button-secondary:
    backgroundColor: "{colors.slate-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  studio-card:
    backgroundColor: "{colors.slate-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: xDiciTech Studio

## Overview

**Creative North Star: "The Architectural Screening Room"**

xDiciTech trades noisy sci-fi tropes for a disciplined, dark architectural studio aesthetic engineered to convert business owners into qualified WhatsApp leads. Every surface serves real audiovisual work (Google Veo 3.1 commercials, After Effects motion, Blender 3D) and high-conversion web systems without visual clutter.

**Key Characteristics:**
- Real video proof leads in the first viewport inside a clean cinema monitor frame.
- Neutral physical elevation and 1px hairline borders instead of colored neon halos or glowing shadows.
- Generous vertical cadence alternating open studio bands with clean card grids (zero nested containers).
- Instant conversion paths with zero artificial blocking loaders.

## Colors

The palette anchors dark obsidian surfaces with restrained functional accents that separate creative cinema from engineering precision.

### Primary
- **Cinema Amber** (`#F97316`, hover `#EA580C`): Reserved for primary conversion actions, AI Video & Motion highlights, and the featured Web & Sales package.

### Secondary
- **Precision Cobalt** (`#2563EB`, text tint `#60A5FA`): Represents custom web engineering, keyboard focus rings, and interactive technical states.

### Tertiary
- **Hardware Emerald** (`#10B981`): Signals specialized ESP32/IoT electronics capability and final WhatsApp send triggers.

### Neutral
- **Obsidian Ground** (`#090C12`): Primary page canvas with subtle directional top ambient lighting.
- **Slate Surface** (`#101521`, elevated `#151C2C`): Card and modal panel surfaces.
- **Inset Frame** (`#06090E`): Recessed media stages, form inputs, and brief preview containers.
- **Ink Primary** (`#F5F7FA`), **Ink Secondary** (`#B4C0D3`), **Ink Muted** (`#7B899F`): High-contrast typographic hierarchy without muddy gray text.

### Named Rules
**The Zero-Halo Rule.** Never apply zero-offset colored box-shadows or text-glow halos on dark surfaces. Depth comes from luminance steps and neutral dark drop shadows.

## Typography

**Display Font:** `Bricolage Grotesque` (weights 500–800)
**Body Font:** `Manrope` (weights 400–700)
**Label/Mono Font:** `JetBrains Mono` (tabular numerals, technical tags, step prefixes)

**Character:** Architectural geometric display proportions paired with crisp humanist body copy for effortless mobile reading.

### Hierarchy
- **Display** (`800`, `clamp(2.25rem, 4vw, 3.4rem)`, `1.06`, `-0.03em`): Hero H1 with balanced wrapping.
- **Headline** (`700`, `clamp(1.875rem, 3vw, 2.75rem)`, `1.12`, `-0.025em`): Section headings without decorative eyebrow kickers.
- **Title** (`700`, `1.25rem–1.5rem`, `1.3`): Service pillars, portfolio titles, and package names.
- **Body** (`400–500`, `1rem`, `1.6`): Constrained to `54ch–68ch` for optimal scanability.
- **Label** (`500`, `0.75rem`, `JetBrains Mono`): Technical stack chips, step indices (`01`, `02`, `03`), and brief preview text.

## Layout

Single-column editorial flow up to `max-w-7xl` (`1280px`) with `px-4 sm:px-6 lg:px-8` gutters and `py-20` vertical section rhythm. Open architectural bands (`#metodologia`, `#planes`, `#cotizador`) alternate with elevated card grids (`#portafolio`, `#servicios`, `#proceso`) to keep hierarchy distinct without heavy borders.

## Elevation & Depth

Surfaces are flat by default and separated by `1px solid rgba(255, 255, 255, 0.08)`. Interactive cards elevate subtly on fine-pointer hover (`transform: translateY(-2px)`, `box-shadow: 0 18px 36px -14px rgba(0, 0, 0, 0.65)`). Modals use a dimmed backdrop (`rgba(0, 0, 0, 0.80)`) with `backdrop-filter: blur(4px)` and `0 22px 48px -16px rgba(0, 0, 0, 0.72)`.

## Shapes

- **Cards & Monitors:** `rounded-2xl` (`16px`) for primary containers, `rounded-xl` (`12px`) for nested media frames, inputs, and buttons.
- **Pills:** `rounded-full` strictly for compact status badges and modal close triggers.

## Components

- **Buttons (`.btn-press`):** `44px+` minimum hit area, `150ms cubic-bezier(0.23, 1, 0.32, 1)` press feedback (`scale(0.97)` on `:active`), visible `2px` cobalt focus-visible ring.
- **Hero Cinema Monitor:** Integrated switcher (`Machala VFX`, `Comercial Veo 3.1`, `Render 3D`) with mute/unmute toggle and direct Instagram Reel link.
- **Project Detail Modal:** `max-h-[92vh] overflow-y-auto`, sticky `40px` close trigger, two-column `9:16` reel layout on `md+` screens to prevent viewport overflow, Escape and backdrop-click dismissal.
- **FAQ Accordion:** Native `aria-expanded` toggle driving smooth CSS grid-row transition (`220ms`).
- **WhatsApp Brief Builder:** Live formatted preview + instant `wa.me` launch with zero artificial loading modals.

## Do's and Don'ts

**Do:**
- Lead with playable video proof and clear commercial outcomes.
- Keep `prefers-reduced-motion: reduce` and `@media (hover: hover) and (pointer: fine)` respected across every transition.
- Keep card internals flat using dividers (`border-white/[0.08]`) and spacing.

**Don't:**
- Never add glowing neon blurs, gradient-clipped headings, pulsing status dots, or starfield/grid backgrounds.
- Never nest bordered cards inside `.studio-surface` containers.
- Never delay WhatsApp conversion triggers with simulated loading animations.
