/*
  ============================================================
  ScrollGrow.js
  Scroll-driven tree growth + altitude-rising effects

  How it works
  ------------
  1. On every scroll frame, compute scrollProgress (0 → 1)
     from how far the user has scrolled down the full page.

  2. Each .deco element has --grow-start (set in CSS).
     Its individual scale = how far past its threshold the
     scroll has gone, remapped 0→1.  Shrinks back on scroll up.

  3. Effect elements (.butterfly-wrap, .bee-wrap, .sun-wrap,
     .water-drop, .leaf-float) each declare a data-max-altitude
     (how many px to rise at full scroll).  JS sets --altitude
     on them as a negative px value so the CSS animations
     automatically incorporate the rise into their keyframes.

  How to add your own effect
  --------------------------
  Give the element:
    - a class matching one of the .xxx-wrap classes in CSS
    - data-max-altitude="80"   ← how high it should rise (px)

  That's it. The JS loop below handles the rest.
  ============================================================
*/

(function () {
  'use strict';

  /* ── helpers ── */
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
  const lerp  = (a, b, t)   => a + (b - a) * t;

  /* ── gather elements ── */
  const decos    = Array.from(document.querySelectorAll('.deco'));
  const effects  = Array.from(document.querySelectorAll(
    '.butterfly-wrap, .bee-wrap, .sun-wrap, .water-drop, .leaf-float, .sunflower-wrap'
  ));
  const vineBar  = document.querySelector('.vine-bar');

  /* Read the --grow-start CSS custom property set on each .deco */
  function getGrowStart(el) {
    const raw = getComputedStyle(el).getPropertyValue('--grow-start').trim();
    return parseFloat(raw) || 0;
  }

  /* Cache grow-start values once */
  const growStarts = decos.map(getGrowStart);

  /* ── scroll state ── */
  let ticking = false;

  function getScrollProgress() {
    const scrollTop    = window.scrollY || document.documentElement.scrollTop;
    const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return 0;
    return clamp(scrollTop / docHeight, 0, 1);
  }

  /* ── main update ── */
  function update() {
    const p = getScrollProgress();   /* 0 = top, 1 = bottom */

    /* --- vine progress bar --- */
    if (vineBar) vineBar.style.height = (p * 100) + '%';

    /* --- each .deco grows/shrinks based on scroll position --- */
    decos.forEach((el, i) => {
      const start    = growStarts[i];
      const range    = 1 - start;                 /* how much scroll space it has */
      const local    = clamp((p - start) / range, 0, 1);   /* 0→1 within its window */

      /* Smooth easing so it feels organic */
      const eased    = local < 0.5
        ? 2 * local * local
        : 1 - Math.pow(-2 * local + 2, 2) / 2;   /* ease-in-out quad */

      el.style.transform = `scaleY(${eased})`;
      el.style.opacity   = String(eased);
    });

    /* --- effect altitude rises with scroll --- */
    effects.forEach(el => {
      const maxAlt = parseFloat(el.dataset.maxAltitude || el.dataset.maxAltitude) || 0;
      if (!maxAlt) return;

      /* altitude is negative (moves element upward) */
      const altitude = -(p * maxAlt);
      el.style.setProperty('--altitude', altitude + 'px');

      /* also fade in the effect once scroll > 5% */
      const visibility = clamp((p - 0.05) / 0.15, 0, 1);
      el.style.opacity = String(visibility);
    });

    ticking = false;
  }

  /* ── rAF-throttled scroll listener ── */
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  /* ── also run on page load in case user starts mid-page ── */
  update();

})();

/*
  ScrollGrow.js
  Scroll-driven tree/sunflower growth + altitude-rising effects.
*/

(function () {
  'use strict';

  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

  const decos   = Array.from(document.querySelectorAll('.deco'));
  const effects = Array.from(document.querySelectorAll('.scroll-effect'));
  const vineBar = document.querySelector('.vine-bar');

  const growStarts = decos.map(el =>
    parseFloat(getComputedStyle(el).getPropertyValue('--grow-start')) || 0
  );

  let ticking = false;

  function getScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    return docHeight <= 0 ? 0 : clamp(scrollTop / docHeight, 0, 1);
  }

  function update() {
    const p = getScrollProgress();

    if (vineBar) vineBar.style.height = (p * 100) + '%';

    decos.forEach((el, i) => {
      const start = growStarts[i];
      const range = 1 - start;
      const local = clamp((p - start) / range, 0, 1);
      const eased = local < 0.5
        ? 2 * local * local
        : 1 - Math.pow(-2 * local + 2, 2) / 2;

      el.style.transform = `scaleY(${eased})`;
      el.style.opacity   = String(eased);
    });

    effects.forEach(el => {
      const maxAlt   = parseFloat(el.dataset.maxAltitude) || 0;
      const altitude = -(p * maxAlt);
      el.style.setProperty('--altitude', altitude + 'px');

      const visibility = clamp((p - 0.05) / 0.15, 0, 1);
      el.style.opacity = String(visibility);
    });

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });

  update();

})();


/*
  ============================================================
  HOW TO USE IN YOUR HTML
  ============================================================

  1. Link both files in every page <head>:

       <link rel="stylesheet" href="Animation.css">

  2. Add the script just before </body>:

       <script src="ScrollGrow.js"></script>

  ============================================================
  SIDE PANEL MARKUP EXAMPLE
  ============================================================

  Your existing .side-panel divs should look like this.
  The data-max-altitude tells JS how high (px) each effect
  should rise when the page is fully scrolled.

  Left panel (tree side):

    <div class="side-panel left">
      <div class="ground"></div>

      <!-- Tree trunk + crown — grows from bottom on scroll -->
      <div class="deco" style="bottom:10px; left:30px; font-size:3.5rem;">🌳</div>

      <!-- Grass blades — grow first (nth-child order matters) -->
      <div class="deco" style="bottom:10px; left:10px; font-size:1.4rem;">🌿</div>
      <div class="deco" style="bottom:10px; left:60px; font-size:1.2rem;">🌱</div>
      <div class="deco" style="bottom:10px; left:80px; font-size:1rem;">🌾</div>

      <!-- Butterfly — rises 100px as tree grows -->
      <div class="butterfly-wrap" data-max-altitude="100"
           style="bottom:80px; left:40px; font-size:1.5rem;">🦋</div>

      <!-- Bee — rises 80px -->
      <div class="bee-wrap" data-max-altitude="80"
           style="bottom:70px; left:15px; font-size:1.2rem;">🐝</div>

      <!-- Floating leaves -->
      <div class="leaf-float" data-max-altitude="60"
           style="bottom:120px; left:50px; --dur:4s; --delay:0s;">🍃</div>
      <div class="leaf-float" data-max-altitude="60"
           style="bottom:140px; left:20px; --dur:6s; --delay:1.5s;">🍂</div>

      <!-- Water drops -->
      <div class="water-drop" data-max-altitude="40"
           style="bottom:60px; left:55px; font-size:1rem;">💧</div>
    </div>

  Right panel (sunflower side):

    <div class="side-panel right">
      <div class="ground"></div>

      <!-- Sunflower — grows on scroll -->
      <div class="deco" style="bottom:10px; right:20px; font-size:3rem;">🌻</div>
      <div class="deco" style="bottom:10px; right:70px; font-size:2rem;">🌼</div>

      <!-- Sun — rises 120px -->
      <div class="sun-wrap" data-max-altitude="120"
           style="bottom:60px; right:30px; font-size:2rem;">☀️</div>

      <!-- Bee on sunflower side -->
      <div class="bee-wrap" data-max-altitude="90"
           style="bottom:80px; right:55px; font-size:1.1rem;">🐝</div>
    </div>

  ============================================================
  NOTES
  ============================================================
  • .deco elements MUST be ordered in the DOM as nth-child 1–7
    because the CSS --grow-start delay is set by nth-child.
    The first child grows first (at scroll = 0%), the last
    child starts growing at 58% scroll.

  • data-max-altitude controls how high an effect floats.
    Typical values:
      water / worms  →  30–50px
      butterflies    →  80–120px
      bees           →  60–100px
      sun            →  100–150px

  • Effects start fading in after 5% scroll and are fully
    visible by 20% scroll (see visibility lerp in update()).

  • The vine-bar height is also driven by scroll (0→100%).
    Make sure .vine-bar exists in the DOM (it's in your
    existing markup).
  ============================================================
*/