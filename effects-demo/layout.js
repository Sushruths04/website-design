/**
 * layout.js — Shared Header & Footer for all effects-demo pages
 * ─────────────────────────────────────────────────────────────────
 * HOW TO USE:
 *   Edit the HEADER or FOOTER strings below.
 *   Changes automatically apply to every page that includes this file.
 *   No need to touch individual HTML files for header/footer changes.
 *
 * Each page needs these two placeholder divs in its HTML:
 *   <div id="shared-header"></div>   ← becomes the <header>
 *   <div id="shared-footer"></div>   ← becomes the <footer>
 * And this script tag near the bottom (before </body>):
 *   <script src="layout.js"></script>
 * ─────────────────────────────────────────────────────────────────
 */
(function () {

  /* ════════════════════════════════════════════════════════════════
     HEADER — edit here to change the top bar on every page
     ════════════════════════════════════════════════════════════════ */
  var HEADER = `
<header class="site-header">
  <div class="header-inner">
    <a href="../design-b1.html" class="logo">
      <div class="logo-thumb">
        <img src="../images/hub4lca_banner (1).png" alt="HUB4LCA">
      </div>
      <span class="logo-name">HUB4LCA</span>
    </a>
    <nav class="header-nav">
      <a href="#" class="nav-pill">District LCA Tool</a>
      <a href="#" class="nav-pill">The Project</a>
      <a href="#" class="nav-pill">The Institute</a>
      <a href="#" class="nav-pill">Contact</a>
      <a href="#" class="lang-btn">🇬🇧 English ▾</a>
    </nav>
  </div>
</header>`;

  /* ════════════════════════════════════════════════════════════════
     FOOTER — edit here to change the bottom section on every page
     ════════════════════════════════════════════════════════════════ */
  var FOOTER = `
<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-left">
      <h4>HUBLCA — Heuristic Urban Building Modelling for Life Cycle Assessment</h4>
      <p>Project duration: 01/2024 – 12/2026<br>German Research Foundation (DFG) – Grant No. 531801923</p>
    </div>
    <div class="footer-right">
      <div class="footer-contact">
        <a href="mailto:schildt@e3d.rwth-aachen.de">schildt@e3d.rwth-aachen.de</a>
        |
        <a href="https://www.linkedin.com/in/maximilian-schildt-952888195/" target="_blank">LinkedIn</a>
      </div>
      <div class="footer-logos">
        <span class="inst-badge badge-e3d">E3D · Lehrst.</span>
        <span class="inst-badge badge-rwth">RWTH AACHEN</span>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <span>Scorecard data licensed under <a href="https://spdx.org/licenses/CC-BY-4.0.html" target="_blank">CC BY 4.0</a></span>
    <a href="#">Privacy Policy</a>
  </div>
</footer>`;

  /* ── Inject into placeholders ─────────────────────────────────── */
  function inject() {
    var hEl = document.getElementById('shared-header');
    if (hEl) hEl.outerHTML = HEADER;

    var fEl = document.getElementById('shared-footer');
    if (fEl) fEl.outerHTML = FOOTER;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }

})();
