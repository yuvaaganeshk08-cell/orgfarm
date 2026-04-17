
/* ============================================================
   DARK MODE CONTROLLER
   ============================================================ */

const DarkMode = {

  /* localStorage key */
  STORAGE_KEY: 'orgfarm_theme',

  /* Is dark mode currently active? */
  isDark: false,


  /* ── Apply theme IMMEDIATELY (before first paint) ──────────
     Called synchronously — no setTimeout — so there is
     no flash of the wrong theme on page load.              */
  applyOnLoad() {
    const saved = localStorage.getItem(DarkMode.STORAGE_KEY);

    /* Also respect the OS preference if no saved choice yet */
    const prefersDark =
      saved === 'dark' ||
      (saved === null && window.matchMedia('(prefers-color-scheme: dark)').matches);

    DarkMode.isDark = prefersDark;

    if (prefersDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  },


  /* ── Toggle between dark and light ── */
  toggle() {
    DarkMode.isDark = !DarkMode.isDark;

    /* Add transition class so colours animate smoothly */
    document.documentElement.classList.add('dm-transitioning');
    setTimeout(() => {
      document.documentElement.classList.remove('dm-transitioning');
    }, 400);

    /* Apply or remove the dark-mode attribute */
    if (DarkMode.isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    /* Save the user's choice */
    localStorage.setItem(DarkMode.STORAGE_KEY, DarkMode.isDark ? 'dark' : 'light');

    /* Update the button appearance */
    DarkMode.updateButton();
  },


  /* ── Build the toggle button and add it to the page ── */
  buildButton() {
    /* Don't create a duplicate if the script loads twice */
    if (document.getElementById('darkmode-btn')) return;

    const btn = document.createElement('button');
    btn.id = 'darkmode-btn';
    btn.setAttribute('aria-label', 'Toggle dark mode');
    document.body.appendChild(btn);

    /* Set initial icon + tooltip */
    DarkMode.updateButton();

    /* Click handler */
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      DarkMode.toggle();
    });

    /* Keyboard: Enter or Space */
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        DarkMode.toggle();
      }
    });

    /* Keyboard shortcut: D = toggle dark mode
       (only when not typing in an input field)          */
    document.addEventListener('keydown', (e) => {
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName);
      if (!typing && e.key.toLowerCase() === 'd' && !e.ctrlKey && !e.metaKey) {
        DarkMode.toggle();
      }
    });
  },


  /* ── Update button icon, label, and tooltip ── */
  updateButton() {
    const btn = document.getElementById('darkmode-btn');
    if (!btn) return;

    if (DarkMode.isDark) {
      /* Currently dark → button offers to go light */
      btn.textContent = '\uD83C\uDF19';
      btn.setAttribute('data-tooltip', 'Light mode (D)');
      btn.setAttribute('aria-label',   'Switch to light mode');
      btn.title = 'Switch to light mode';
    } else {
      /* Currently light → button offers to go dark */
      btn.textContent = '\u2600\uFE0F';
      btn.setAttribute('data-tooltip', 'Dark mode (D)');
      btn.setAttribute('aria-label',   'Switch to dark mode');
      btn.title = 'Switch to dark mode';
    }
  },


  /* ── Listen for OS preference changes ──────────────────────
     If the user changes their OS dark/light mode and hasn't
     manually overridden it, we follow the OS change.        */
  listenForOSChange() {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');

    mq.addEventListener('change', (e) => {
      /* Only follow OS if the user hasn't made a manual choice */
      const saved = localStorage.getItem(DarkMode.STORAGE_KEY);
      if (saved !== null) return; /* user has a manual preference — respect it */

      DarkMode.isDark = e.matches;
      if (DarkMode.isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      DarkMode.updateButton();
    });
  },

};


/* ============================================================
   STEP 1 — Apply theme before paint (runs synchronously)
   This prevents the "flash of wrong theme" on page load.
   ============================================================ */
DarkMode.applyOnLoad();


/* ============================================================
   STEP 2 — Build the button and set up listeners after DOM
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  DarkMode.buildButton();
  DarkMode.listenForOSChange();
});





/*Butterfly Cursor*/
  (() => {
    const cursor = document.getElementById("butterfly-cursor");
    let tx = innerWidth / 2, ty = innerHeight / 2;
    let x = tx, y = ty;
    const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

    addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      cursor.style.opacity = "1";
    });

    addEventListener("mouseleave", () => cursor.style.opacity = "0");
    addEventListener("mouseenter", () => cursor.style.opacity = "1");

    function animate() {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      const tilt = clamp((tx - x) * 0.35, -16, 16);

      cursor.style.left = `${x}px`;
      cursor.style.top = `${y}px`;
      cursor.style.setProperty("--tilt", `${tilt}deg`);

      requestAnimationFrame(animate);
    }
    animate();
  })();
