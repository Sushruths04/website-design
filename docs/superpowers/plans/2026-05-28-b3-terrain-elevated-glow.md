# B3 Terrain — Elevated Glow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace `design-b3.html`'s static dot-grid background with animated soft-green blob gradients, and add a cursor-tracking spotlight/border-glow (GlowCard) effect to the active stage card.

**Architecture:** All changes are in a single vanilla HTML file. Background blobs are fixed `<div>` elements animated purely with CSS `@keyframes`. The card glow uses CSS custom properties (`--gcx`/`--gcy`) updated by JS `pointermove`, with a CSS mask technique to render a border-only radial gradient.

**Tech Stack:** Vanilla HTML5, CSS3 (mask-composite, radial-gradient, @keyframes), Vanilla JS (no frameworks, no npm)

---

## File Map

| File | Action |
|------|--------|
| `website_design/design-b3.html` | Modify — the only file touched |

---

### Task 1: Remove existing background effects

**Files:**
- Modify: `website_design/design-b3.html` — CSS block (lines ~27–53) and JS block (lines ~248–258)

- [ ] **Step 1: Remove dot-grid and cursor-spotlight CSS from the `<style>` block**

Find and delete these three CSS rules entirely:

```css
/* ── Dot-grid base. Cursor spotlight layered via ::after ── */
body {
  font-family:'Outfit',sans-serif; color:var(--text); font-size:15px; line-height:1.6;
  background-color: #f5f2ec;
  background-image: radial-gradient(circle, rgba(80,125,55,.38) 1.5px, transparent 1.5px);
  background-size: 24px 24px;
  min-height: 100vh; overflow-x: hidden;
}

/* Cursor spotlight — a radial glow that follows the mouse, illuminating dots beneath */
body::after {
  content: '';
  position: fixed; inset: 0;
  pointer-events: none; z-index: 0;
  background: radial-gradient(
    circle 300px at var(--cx) var(--cy),
    rgba(70,150,50,.42) 0%,
    rgba(80,140,55,.22) 48%,
    transparent 75%
  );
}

/* Soft edge-only vignette — center stays fully clear */
body::before {
  content: ''; position: fixed; inset: 0; pointer-events: none; z-index: 0;
  background: radial-gradient(ellipse 58% 58% at 50% 50%, transparent 38%, rgba(245,242,236,.55) 100%);
}
```

Replace the `body` rule (keep all typographic properties, remove only the dot-grid):

```css
body {
  font-family:'Outfit',sans-serif; color:var(--text); font-size:15px; line-height:1.6;
  background-color: #f5f2ec;
  min-height: 100vh; overflow-x: hidden;
}
```

- [ ] **Step 2: Remove the cursor-spotlight JS from the `<script>` block**

Find and delete this entire IIFE at the top of the script block (lines ~248–258):

```js
/* Cursor spotlight — updates --cx / --cy on :root so body::after follows the mouse */
(function() {
  var root = document.documentElement;
  document.addEventListener('mousemove', function(e) {
    root.style.setProperty('--cx', e.clientX + 'px');
    root.style.setProperty('--cy', e.clientY + 'px');
  });
  document.addEventListener('mouseleave', function() {
    root.style.setProperty('--cx', '-600px');
    root.style.setProperty('--cy', '-600px');
  });
})();
```

Also remove the `/* Cursor spotlight position — updated by JS */` comment and these two lines from `:root`:

```css
  /* Cursor spotlight position — updated by JS */
  --cx: -600px; --cy: -600px;
```

- [ ] **Step 3: Verify in browser**

Open `design-b3.html` in a browser. The page should show a plain warm-cream background, no dots, no cursor glow. Cards, header, and footer should look identical to before.

---

### Task 2: Add animated blob background

**Files:**
- Modify: `website_design/design-b3.html` — HTML body start + CSS `<style>` block + footer CSS

- [ ] **Step 1: Add the blob container to the HTML**

Immediately after `<body>` (before `<div class="design-badge">`), insert:

```html
<div class="bg-blobs" aria-hidden="true">
  <div class="blob blob-1"></div>
  <div class="blob blob-2"></div>
  <div class="blob blob-3"></div>
  <div class="blob blob-4"></div>
  <div class="blob blob-5"></div>
</div>
```

- [ ] **Step 2: Add blob CSS to the `<style>` block**

Insert after the `body { ... }` rule:

```css
/* ── Animated blob background ── */
.bg-blobs {
  position: fixed; inset: 0;
  pointer-events: none; z-index: 0;
  overflow: hidden;
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
}

.blob-1 {
  width: 500px; height: 500px;
  background: rgba(46,125,50,.16);
  top: -80px; left: -80px;
  animation: blobFloat1 22s ease-in-out infinite;
}
.blob-2 {
  width: 400px; height: 400px;
  background: rgba(122,184,64,.11);
  top: 25%; right: -60px;
  animation: blobFloat2 28s ease-in-out infinite;
}
.blob-3 {
  width: 350px; height: 350px;
  background: rgba(184,212,180,.18);
  bottom: -60px; right: 18%;
  filter: blur(110px);
  animation: blobFloat3 24s ease-in-out infinite;
}
.blob-4 {
  width: 450px; height: 450px;
  background: rgba(60,110,45,.09);
  bottom: 8%; left: -100px;
  animation: blobFloat4 32s ease-in-out infinite;
}
.blob-5 {
  width: 280px; height: 280px;
  background: rgba(150,200,100,.08);
  top: 18%; left: 33%;
  filter: blur(70px);
  animation: blobFloat5 19s ease-in-out infinite;
}

@keyframes blobFloat1 {
  0%,100% { transform: translate(0,0) scale(1); }
  33%      { transform: translate(80px,60px) scale(1.05); }
  66%      { transform: translate(30px,110px) scale(.96); }
}
@keyframes blobFloat2 {
  0%,100% { transform: translate(0,0) scale(1); }
  40%     { transform: translate(-90px,50px) scale(1.08); }
  72%     { transform: translate(-40px,-70px) scale(.96); }
}
@keyframes blobFloat3 {
  0%,100% { transform: translate(0,0) scale(1); }
  30%     { transform: translate(-60px,-80px) scale(1.04); }
  65%     { transform: translate(50px,-40px) scale(.97); }
}
@keyframes blobFloat4 {
  0%,100% { transform: translate(0,0) scale(1); }
  35%     { transform: translate(70px,-60px) scale(1.06); }
  70%     { transform: translate(100px,40px) scale(.94); }
}
@keyframes blobFloat5 {
  0%,100% { transform: translate(0,0) scale(1); }
  50%     { transform: translate(-50px,-50px) scale(1.1); }
}
```

- [ ] **Step 3: Fix footer z-index so it renders above the blobs**

Find the `.site-footer` rule:

```css
.site-footer { background:rgba(216,230,192,.94); backdrop-filter:blur(12px); ... }
```

Add `position: relative; z-index: 1;` to it:

```css
.site-footer { background:rgba(216,230,192,.94); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px); border-top:1px solid var(--header-border); padding:32px; position:relative; z-index:1; }
```

- [ ] **Step 4: Verify in browser**

Open `design-b3.html`. The background should show 5 soft green blobs slowly drifting — the effect is subtle and organic. Move the page focus away to another window for a few seconds, then come back: the blobs should still be moving (CSS-driven, not JS). Header, hero, cards, and footer all appear correctly above the blobs.

---

### Task 3: Add GlowCard spotlight to the active card

**Files:**
- Modify: `website_design/design-b3.html` — HTML card1 markup + CSS `<style>` block + JS `<script>` block

- [ ] **Step 1: Add `.glow-card` class and the border-glow element to card1**

Find the opening tag of `card1`:

```html
<a href="category-select.html" class="stage-card" id="card1">
```

Change it to:

```html
<a href="category-select.html" class="stage-card glow-card" id="card1">
  <div class="gc-border" aria-hidden="true"></div>
```

(The `<div class="gc-border">` is inserted as the first child, before `<div class="stage-num">`.)

- [ ] **Step 2: Add glow card CSS to the `<style>` block**

Insert after the `.stage-card:hover .cta-arrow` rule:

```css
/* ── GlowCard spotlight — active card only ── */
.glow-card {
  --gcx: -600px;
  --gcy: -600px;
  background-color: #fff;
  background-image: radial-gradient(
    220px 220px at var(--gcx) var(--gcy),
    rgba(46,125,50,.07) 0%,
    transparent 75%
  );
}

/* Border spotlight ring — visible only in the 2px border area via CSS mask */
.gc-border {
  pointer-events: none;
  position: absolute;
  inset: 0;
  border-radius: var(--card-radius);
  padding: 2px;
  background: radial-gradient(
    200px 200px at var(--gcx) var(--gcy),
    rgba(46,125,50,.85) 0%,
    rgba(122,184,64,.5) 30%,
    transparent 70%
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: destination-out;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity .35s ease;
  z-index: 2;
}

.glow-card:hover .gc-border {
  opacity: 1;
}
```

- [ ] **Step 3: Add the pointermove JS handler**

Inside the existing `<script>` block, after the closing `})();` of the card-tilt IIFE, append:

```js
/* GlowCard spotlight — tracks cursor within card1 */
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

- [ ] **Step 4: Verify in browser — golden path**

Open `design-b3.html` and move the cursor over the "Post-Simulation Archetypes" card:
- A soft green glow should bloom on the card surface beneath the cursor
- The card border should light up with a green spotlight ring exactly where the cursor is
- Moving the cursor across the card should fluidly track both effects
- The 3D tilt from the existing JS should still work simultaneously

- [ ] **Step 5: Verify — edge cases**

- Move cursor off the card: both glow and border fade out smoothly (opacity transition)
- Hover the Stage 03 disabled card: no glow effect (it has `pointer-events: none`)
- Scroll the page then hover card1: glow still tracks correctly (using card-local coords via `getBoundingClientRect()`)
- Resize the browser window: glow resets on `pointerleave`, correct on next `pointermove`
- Background blobs still animate during all of the above (CSS independent)

---

## Self-Review Against Spec

- [x] Dot-grid removed → Task 1 Step 1
- [x] `body::after` removed → Task 1 Step 1
- [x] `body::before` removed → Task 1 Step 1
- [x] JS cursor-spotlight handler removed → Task 1 Step 2
- [x] `--cx`/`--cy` removed from `:root` → Task 1 Step 2
- [x] 5 blobs with correct colors and durations → Task 2 Step 2
- [x] Footer z-index fixed → Task 2 Step 3
- [x] `.glow-card` class added to card1 → Task 3 Step 1
- [x] `.gc-border` div inserted → Task 3 Step 1
- [x] Surface spotlight CSS → Task 3 Step 2
- [x] Border glow CSS with mask technique → Task 3 Step 2
- [x] Both `-webkit-mask-composite` and `mask-composite` for cross-browser → Task 3 Step 2
- [x] `pointermove`/`pointerleave` JS handler → Task 3 Step 3
- [x] Stage 03 disabled card untouched → no task needed (it has `pointer-events: none` already)
- [x] No changes to other files → confirmed
