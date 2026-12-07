# Design System Master File — InternLink

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** InternLink — Internship Management System (USLT)
**Generated:** 2026-12-07
**Category:** Internal Admin Dashboard / Education Portal
**Design Dials:** Variance 4/10 (Balanced / Modern) | Motion 3/10 (Subtle) | Density 8/10 (Dense / Dashboard)
**Stack:** Angular 22 + Tailwind CSS v3
**Locked Color Palette:** Institutional — Navy `#1C3A63`, Gold `#EAA724`, White `#FFFFFF`

---

## Locked Color Palette

| Role | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| Primary / Navy | `#1C3A63` | `--color-primary` | Headers, active states, primary buttons, links, sidebar |
| Primary Dark | `#162C49` | `--color-primary-dark` | Hover states for primary elements |
| Primary Light | `#E8EEF6` | `--color-primary-light` | Subtle backgrounds, selected chips |
| Accent / Gold | `#EAA724` | `--color-accent` | Primary accent, highlights, active badges, borders |
| Accent Dark | `#B8860B` | `--color-accent-dark` | Hover states for gold elements |
| Accent Light | `#FBF0D9` | `--color-accent-light` | Warning/info backgrounds, subtle accents |
| Base / White | `#FFFFFF` | `--color-base` | Card backgrounds, modal backgrounds, page surface |
| Background | `#F1F5F9` | `--color-background` | Page-level background, slate-50 equivalent |
| Foreground / Text | `#0F172A` | `--color-foreground` | Body text, headings (slate-900 equivalent) |
| Muted Surface | `#F8FAFC` | `--color-muted` | Input backgrounds, secondary surfaces |
| Muted Text | `#64748B` | `--color-muted-foreground` | Secondary labels, captions, helper text |
| Border | `#E2E8F0` | `--color-border` | Input borders, card borders, dividers (slate-200) |
| Border Focus | `#1C3A63` | `--color-border-focus` | Focus ring color |
| Destructive | `#DC2626` | `--color-destructive` | Delete actions, error text |
| On Destructive | `#FFFFFF` | `--color-on-destructive` | Text on destructive buttons |
| Ring / Focus | `#1C3A63` | `--color-ring` | Keyboard focus rings |
| Success | `#059669` | `--color-success` | Verified/active status |
| Warning | `#D97706` | `--color-warning` | Pending status |
| Info | `#2563EB` | `--color-info` | Informational states |

**Color Notes:** Institutional navy + gold accent + white base. Derive neutral tints/shades by mixing `#1C3A63` and `#FFFFFF` (e.g., 8% opacity navy for light surfaces, 15% opacity for hover overlays). Keep `#EAA724` as the primary accent/highlight color — never use it for body text.

---

## Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--font-heading` | `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | Headings, page titles |
| `--font-body` | `system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | Body text, labels, UI copy |
| `--font-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` | Reference numbers, codes, IDs |
| `--text-xs` | `0.75rem` (12px) | Captions, badges, small labels |
| `--text-sm` | `0.875rem` (14px) | Body text, table cells |
| `--text-base` | `1rem` (16px) | Default body copy |
| `--text-lg` | `1.125rem` (18px) | Section headings |
| `--text-xl` | `1.25rem` (20px) | Page titles, card titles |
| `--text-2xl` | `1.5rem` (24px) | Major headings |
| `--font-weight-normal` | `400` | Regular text |
| `--font-weight-medium` | `500` | Emphasized text |
| `--font-weight-semibold` | `600` | Buttons, labels |
| `--font-weight-bold` | `700` | Headings, page titles |
| `--line-height-tight` | `1.25` | Headings |
| `--line-height-normal` | `1.5` | Body text |

**CSS Import:** System fonts — no external Google Fonts required. If custom fonts desired later: Inter (headings) + Inter (body).

---

## Spacing Variables (Density 8/10 — Dense Dashboard)

| Token | Value | Usage |
|-------|-------|-------|
| `--space-0` | `0` | |
| `--space-xs` | `4px` / `0.25rem` | Tight gaps, icon spacing |
| `--space-sm` | `8px` / `0.5rem` | Standard padding, inline gaps |
| `--space-md` | `12px` / `0.75rem` | Component padding |
| `--space-lg` | `16px` / `1rem` | Section padding |
| `--space-xl` | `20px` / `1.25rem` | Large gaps |
| `--space-2xl` | `24px` / `1.5rem` | Section margins |
| `--space-3xl` | `32px` / `2rem` | Hero/section padding |
| `--space-4xl` | `48px` / `3rem` | Page-level padding |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | `6px` | Small chips, badges |
| `--radius-md` | `10px` | Buttons, inputs, cards |
| `--radius-lg` | `16px` | Modals, large cards |
| `--radius-full` | `9999px` | Pills, avatars |

---

## Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(28, 58, 99, 0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(28, 58, 99, 0.08)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(28, 58, 99, 0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(28, 58, 99, 0.12)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button — Navy */
.btn-primary {
  background: #1C3A63;
  color: #FFFFFF;
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.875rem;
  border: none;
  transition: all 150ms ease;
  cursor: pointer;
}
.btn-primary:hover:not(:disabled) {
  background: #162C49;
}
/* Secondary Button — Ghost */
.btn-secondary {
  background: transparent;
  color: #1C3A63;
  border: 1px solid #E2E8F0;
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.875rem;
  transition: all 150ms ease;
  cursor: pointer;
}
.btn-secondary:hover:not(:disabled) {
  background: #F1F5F9;
}
/* Accent Button — Gold */
.btn-accent {
  background: #EAA724;
  color: #0F172A;
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.875rem;
  border: none;
  transition: all 150ms ease;
  cursor: pointer;
}
.btn-accent:hover:not(:disabled) {
  background: #B8860B;
}
/* Disabled State */
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
/* Focus State */
.btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px rgba(28, 58, 99, 0.3);
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 10px;
  padding: 20px;
  box-shadow: var(--shadow-sm);
  transition: all 150ms ease;
}
.card:hover {
  box-shadow: var(--shadow-md);
  border-color: #1C3A63;
}
```

### Inputs

```css
.input {
  padding: 10px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 10px;
  font-size: 0.875rem;
  background: #FFFFFF;
  color: #0F172A;
  transition: border-color 150ms ease, box-shadow 150ms ease;
}
.input:focus {
  border-color: #1C3A63;
  outline: none;
  box-shadow: 0 0 0 3px rgba(28, 58, 99, 0.15);
}
.input.error {
  border-color: #DC2626;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(28, 58, 99, 0.4);
  backdrop-filter: blur(4px);
}
.modal {
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 16px;
  padding: 24px;
  box-shadow: var(--shadow-xl);
  max-width: 600px;
  width: 92%;
}
```

### Badges / Status Pills

```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.badge-success { background: #ECFDF5; color: #059669; }
.badge-warning { background: #FEF3C7; color: #D97706; }
.badge-info { background: #EFF6FF; color: #2563EB; }
.badge-destructive { background: #FEF2F2; color: #DC2626; }
```

---

## Style Guidelines

**Style:** Flat Design — Institutional Dashboard

**Keywords:** 2D, minimalist, bold navy + gold, clean lines, simple shapes, typography-focused, modern, icon-heavy, institutional

**Best For:** Web apps, admin dashboards, education portals, corporate internal tools

**Key Effects:** No gradients, simple hover (color/opacity shift), fast loading, clean transitions (150-200ms ease), minimal SVG icons

### Page Pattern

**Pattern Name:** App Shell (Sidebar + Filterable Data Table + Detail Panel)

- **Conversion Strategy:** Internal application workflow — optimize for scan speed, keyboard navigation, and data density rather than marketing conversion.
- **CTA Placement:** Toolbar action buttons (no marketing hero or trial CTA)
- **Section Order:** Sidebar / Top Navigation > Filter & Search Bar > KPI / Status Strip > Primary Data Table > Detail Panel

---

## Motion

**Scroll Reveal** (Subtle) — Trigger: scroll (viewport enter) | Duration: 300-400ms | Easing: `power1.out`

**Framework notes:** Requires the ScrollTrigger plugin registered once via gsap.registerPlugin(ScrollTrigger); Use matchMedia('(prefers-reduced-motion: reduce)') to skip non-essential motion and render the final state immediately

- Keep the y offset small (8-12px) so it reads as a fade, not a slide
- Don't reveal below-the-fold content needed for SEO as invisible-by-default without a no-JS fallback
- toggleActions 'play none none reverse' avoids re-triggering on every scroll direction change

---

## Anti-Patterns (Do NOT Use)

- ❌ **Hidden assignments** — Don't hide required form fields or actions
- ❌ **Poor mobile** — No horizontal overflow, readable text at 320px+, proper touch targets
- ❌ **Cluttered navigation** — Keep sidebar focused, don't overload top bar
- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for keyboard a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
- [ ] Locked colors used: `#1C3A63` navy, `#EAA724` gold, `#FFFFFF` white
- [ ] No raw hex colors outside the design system tokens

---

## Guardrails (Non-Negotiable)

- DO NOT alter, refactor, or break existing business logic, routing, authentication, state management, form validation, or backend/API/database calls.
- Preserve all required inputs, buttons, actions, and data fields so existing workflows continue to work without regressions.
- Enforce mobile-first responsiveness: no horizontal overflow, readable text sizes, proper touch targets (≥44×44px), and clean stacking/scrolling for tables and sidebars on small screens (320px+).

---
