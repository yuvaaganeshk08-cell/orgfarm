/*
  ═══════════════════════════════════════════════════════
  OrgFarm — db.js
  Per-User Progress Database (localStorage-based)

  HOW IT WORKS:
  Instead of storing data like:
    localStorage.setItem('orgfarm_xp', 500)

  Everything is stored under the logged-in user's email:
    localStorage.setItem('orgfarm_data_demo@orgfarm.in', { xp: 500, ... })

  So each user has their own completely separate progress.

  HOW TO USE IN YOUR OTHER JS FILES:
  ─────────────────────────────────
  // Save progress
  OrgFarmDB.set('xp', 500);
  OrgFarmDB.set('badges', ['first_lesson', 'streak_3']);
  OrgFarmDB.set('completed_lessons', [1, 2, 5]);

  // Read progress
  const xp = OrgFarmDB.get('xp');             // → 500
  const xp = OrgFarmDB.get('xp', 0);          // → 0 if not set (default)

  // Delete one key
  OrgFarmDB.remove('xp');

  // Wipe ALL progress for current user (e.g. reset button)
  OrgFarmDB.clearAll();

  // Get current logged-in user info
  const user = OrgFarmDB.getCurrentUser();
  // → { name: 'Demo Farmer', email: 'demo@orgfarm.in', loggedIn: true }

  ADD THIS TO EVERY PAGE'S HTML (before your other scripts):
  <script src="db.js"></script>
  ═══════════════════════════════════════════════════════
*/

const OrgFarmDB = (() => {

  /* ── Get the current logged-in user's email (used as the key namespace) ── */
  function getUserEmail() {
    try {
      const session =
        JSON.parse(localStorage.getItem('orgfarm_session') || 'null') ||
        JSON.parse(sessionStorage.getItem('orgfarm_session') || 'null');

      if (session && session.loggedIn && session.email) {
        return session.email.toLowerCase().trim();
      }
    } catch (_) {}
    return null;
  }

  /* ── Build the master storage key for this user ── */
  function getMasterKey(email) {
    return 'orgfarm_data_' + email;
  }

  /* ── Load the entire data object for the current user ── */
  function loadUserData() {
    const email = getUserEmail();
    if (!email) return {};
    try {
      const raw = localStorage.getItem(getMasterKey(email));
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  /* ── Save the entire data object for the current user ── */
  function saveUserData(data) {
    const email = getUserEmail();
    if (!email) return false;
    try {
      localStorage.setItem(getMasterKey(email), JSON.stringify(data));
      return true;
    } catch (_) {
      return false;
    }
  }

  /* ══════════════════════════════════════════════════
     PUBLIC API
     ══════════════════════════════════════════════════ */
  return {

    /**
     * Save a value for the current user.
     * OrgFarmDB.set('xp', 500)
     * OrgFarmDB.set('badges', ['badge1', 'badge2'])
     */
    set(key, value) {
      const data = loadUserData();
      data[key] = value;
      return saveUserData(data);
    },

    /**
     * Read a value for the current user.
     * OrgFarmDB.get('xp')          → value or undefined
     * OrgFarmDB.get('xp', 0)       → 0 if key doesn't exist
     */
    get(key, defaultValue = undefined) {
      const data = loadUserData();
      return key in data ? data[key] : defaultValue;
    },

    /**
     * Delete a single key for the current user.
     * OrgFarmDB.remove('xp')
     */
    remove(key) {
      const data = loadUserData();
      delete data[key];
      return saveUserData(data);
    },

    /**
     * Wipe ALL progress for the current user.
     * OrgFarmDB.clearAll()
     */
    clearAll() {
      const email = getUserEmail();
      if (!email) return;
      localStorage.removeItem(getMasterKey(email));
    },

    /**
     * Get all saved data for the current user (for debugging).
     * OrgFarmDB.getAll() → { xp: 500, badges: [...], ... }
     */
    getAll() {
      return loadUserData();
    },

    /**
     * Get the current logged-in user's session info.
     * OrgFarmDB.getCurrentUser() → { name, email, loggedIn, loginAt }
     */
    getCurrentUser() {
      try {
        return (
          JSON.parse(localStorage.getItem('orgfarm_session') || 'null') ||
          JSON.parse(sessionStorage.getItem('orgfarm_session') || 'null') ||
          null
        );
      } catch (_) {
        return null;
      }
    },

    /**
     * Check if anyone is currently logged in.
     * OrgFarmDB.isLoggedIn() → true / false
     */
    isLoggedIn() {
      const user = this.getCurrentUser();
      return !!(user && user.loggedIn && user.email);
    },

    /**
     * Log out the current user — clears session but keeps their progress
     * saved so they can log back in and continue.
     * OrgFarmDB.logout()  →  then redirect to Login.html
     */
    logout() {
      localStorage.removeItem('orgfarm_session');
      sessionStorage.removeItem('orgfarm_session');
      window.location.href = 'Login.html';
    },

  };

})();