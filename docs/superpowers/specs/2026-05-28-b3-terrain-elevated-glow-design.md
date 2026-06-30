---
name: b3-terrain-elevated-glow
description: Replace B3 Terrain static dot-grid background with animated mesh blob gradients and apply GlowCard cursor-tracking spotlight effect to the active stage card — all in vanilla HTML/CSS/JS
metadata:
  type: project
---

# B3 Terrain — Elevated Glow Design

**File:** `website_design/design-b3.html`
**Stack:** Vanilla HTML/CSS/JS (no React, no Tailwind, no npm)
**Date:** 2026-05-28

## Problem

The existing B3 Terrain background (dot-grid + cursor spotlight via `body::before`/`::after`) feels static and mechanical — a "thought slide" rather than a smooth, living surface. The stage cards also lack tactile depth on hover beyond the existing 3D tilt.

## Goal

1. Replace the background with a slow, organic animated mesh gradient (5 blurred blobs in B3's forest-green palette).
2. Add a cursor-tracking spotlight/border-glow effect to the active card only (`card1` — Post-Simulation Archetypes).
3. Leave all other elements unchanged: header, hero text, footer, typography, the Stage 03 disabled card.

---

## Background Design

**Base colour:** `#f5f2ec` (warm cream — unchanged)

**Remove:**
- `body { background-image: radial-gradient(circle, ...) }` (dot-grid)
- `body::after` (cursor spotlight)
- `body::before` (edge vignette)
- JS `mousemove` handler for `--cx`/`--cy`

**Add:** `<div class="bg-blobs" aria-hidden="true">` — `position: fixed; inset: 0; z-index: 0; pointer-events: none; overflow: hidden` — containing 5 children:

| Class    | Size       | Color                         | Duration | Start position       |
|----------|------------|-------------------------------|----------|----------------------|
| blob-1   | 500×500px  | `rgba(46,125,50,.16)`         | 22s      | top-left             |
| blob-2   | 400×400px  | `rgba(122,184,64,.11)`        | 28s      | center-right         |
| blob-3   | 350×350px  | `rgba(184,212,180,.18)`       | 24s      | bottom-right         |
| blob-4   | 450×450px  | `rgba(60,110,45,.09)`         | 32s      | bottom-left          |
| blob-5   | 280×280px  | `rgba(150,200,100,.08)`       | 19s      | top-center           |

Each blob: `position: absolute; border-radius: 50%; filter: blur(90px); animation: blobFloatN Xs ease-in-out infinite`.

Each `@keyframes blobFloatN` uses `translate()` + light `scale()` at 3 keyframes (0%, ~35%, ~70%, 100%) for an organic drift. No two blobs share the same animation curve.

---

## Spotlight Card Design

**Target:** `#card1` (`<a class="stage-card">` — Post-Simulation Archetypes) only.

**Unchanged:** Card structure, typography, icon, title, badge, description, CTA, tilt JS, `::before` accent bar, `::after` corner dots.

**HTML change:** Add `.glow-card` class; insert `<div class="gc-border" aria-hidden="true"></div>` as first child.

**CSS variables on card:**
- `--gcx: -600px` (card-local X, updated by JS)
- `--gcy: -600px` (card-local Y, updated by JS)

**Surface spotlight (on `.glow-card`):**
```css
background-color: #fff;
background-image: radial-gradient(
  220px 220px at var(--gcx) var(--gcy),
  rgba(46,125,50,.07) 0%, transparent 75%
);
```

**Border glow (`.gc-border`):**
```
position: absolute; inset: 0; border-radius: var(--card-radius);
padding: 2px; pointer-events: none; z-index: 2;
background: radial-gradient(200px 200px at var(--gcx) var(--gcy),
  rgba(46,125,50,.85) 0%, rgba(122,184,64,.5) 30%, transparent 70%);
mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
mask-composite: exclude;  /* shows only the 2px border ring */
opacity: 0; transition: opacity .35s ease;
```
On `.glow-card:hover .gc-border` → `opacity: 1`.

**JS handler (added to existing `<script>` block):**
```js
(function() {
  var gc = document.getElementById('card1');
  gc.addEventListener('pointermove', function(e) {
    var r = gc.getBoundingClientRect();
    gc.style.setProperty('--gcx', (e.clientX - r.left) + 'px');
    gc.style.setProperty('--gcy', (e.clientY - r.top)  + 'px');
  });
  gc.addEventListener('pointerleave', function() {
    gc.style.setProperty('--gcx', '-600px');
    gc.style.setProperty('--gcy', '-600px');
  });
})();
```

---

## Z-Index Stack (unchanged hierarchy)

| Layer         | z-index | position |
|---------------|---------|----------|
| bg-blobs      | 0       | fixed    |
| hero / content | 1      | relative |
| site-header   | 200     | sticky   |
| design-badge  | 9999    | fixed    |

Footer needs `position: relative; z-index: 1` added (currently unstyled for z-index).

---

## Non-Goals

- No changes to Stage 03 disabled card
- No changes to any other HTML file in the project
- No React, TypeScript, Tailwind, or npm dependencies
