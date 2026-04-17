/*
  ═══════════════════════════════════════════════════════
  OrgFarm — Login.js
  Login & Sign-Up page interactions.

  Contents:
  1. Password policy helpers
  2. Per-user progress isolation helpers
  3. Form field validation utilities
  4. Sign-in handler  → real API → stores token + session → redirects
  5. Password visibility toggle
  6. Sign-up modal    → real API → stores token + session → redirects
  7. Session check on page load
  ═══════════════════════════════════════════════════════
*/


/* ═══════════════════════════════════════════════════════
   1. PASSWORD POLICY
   ═══════════════════════════════════════════════════════ */
const PASSWORD_POLICY = {
  minLength   : 6,
  hasUppercase: /[A-Z]/,
  hasSpecial  : /[^A-Za-z0-9]/,
  hasLowercase: /[a-z]/,
  hasNumber   : /\d/,
};

function isPasswordPolicyValid(password) {
  return (
    password.length >= PASSWORD_POLICY.minLength &&
    PASSWORD_POLICY.hasUppercase.test(password) &&
    PASSWORD_POLICY.hasSpecial.test(password)
  );
}

function getPasswordPolicyMessage() {
  return 'Password must be at least 6 characters and include 1 capital letter and 1 special character.';
}

function getPasswordStrength(password) {
  if (!password) return { label: '', className: 'strength-empty' };

  if (!isPasswordPolicyValid(password)) return { label: 'Weak', className: 'strength-weak' };

  let bonusScore = 0;
  if (password.length >= 10)                       bonusScore += 1;
  if (PASSWORD_POLICY.hasLowercase.test(password)) bonusScore += 1;
  if (PASSWORD_POLICY.hasNumber.test(password))    bonusScore += 1;

  if (bonusScore >= 2) return { label: 'Strong',   className: 'strength-strong'   };
  return                      { label: 'Moderate', className: 'strength-moderate' };
}

function updateSignupPasswordStrength(password) {
  const strengthEl = document.getElementById('signup-password-strength');
  if (!strengthEl) return;
  const { label, className } = getPasswordStrength(password);
  strengthEl.classList.remove('strength-empty', 'strength-weak', 'strength-moderate', 'strength-strong');
  strengthEl.classList.add(className);
  strengthEl.textContent = label ? `Password strength: ${label}` : 'Password strength: -';
}


/* ═══════════════════════════════════════════════════════
   2. PER-USER PROGRESS ISOLATION
   ═══════════════════════════════════════════════════════ */
const PROGRESS_KEYS = [
  'orgfarm_xp',
  'orgfarm_badges',
  'orgfarm_completed_lessons',
  'orgfarm_quiz_scores',
  'orgfarm_streak',
  'orgfarm_achievements',
  'orgfarm_game_state',
  'orgfarm_progress',
];

function clearUserProgress() {
  PROGRESS_KEYS.forEach(key => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
  // Also wipe dynamic per-user keys
  const keysToRemove = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith('orgfarm_user_')) keysToRemove.push(key);
  }
  keysToRemove.forEach(key => localStorage.removeItem(key));
}

function getCurrentSessionEmail() {
  try {
    const s =
      JSON.parse(localStorage.getItem('orgfarm_session')  || 'null') ||
      JSON.parse(sessionStorage.getItem('orgfarm_session') || 'null');
    return s && s.loggedIn ? s.email.toLowerCase() : null;
  } catch (_) { return null; }
}

function switchUserIfNeeded(newEmail) {
  const current = getCurrentSessionEmail();
  if (current && current !== newEmail.toLowerCase()) {
    clearUserProgress();
  }
}


/* ═══════════════════════════════════════════════════════
   3. UTILITY HELPERS
   ═══════════════════════════════════════════════════════ */
function setVisible(elementId, visible) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.classList.toggle('hidden', !visible);
}

function setFieldError(groupId, errorId, message) {
  const group = document.getElementById(groupId);
  const error = document.getElementById(errorId);
  if (group) group.classList.toggle('has-error', Boolean(message));
  if (error) error.textContent = message || '';
}

function clearErrors() {
  setFieldError('group-email',    'error-email',    '');
  setFieldError('group-password', 'error-password', '');
  setVisible('form-alert', false);
}

function showAlert(message) {
  const alertEl = document.getElementById('alert-text');
  if (alertEl) alertEl.textContent = message;
  setVisible('form-alert', true);
}

function showSuccessAndRedirect() {
  setVisible('success-overlay', true);
  setTimeout(() => {
    const bar = document.getElementById('loader-bar');
    if (bar) bar.style.width = '100%';
  }, 50);
  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1800);
}


/* ═══════════════════════════════════════════════════════
   4. SIGN-IN HANDLER  (Real API)
   ═══════════════════════════════════════════════════════ */
document.getElementById('login-form').addEventListener('submit', async function (e) {
  e.preventDefault();
  clearErrors();

  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const remember = document.getElementById('remember-me').checked;

  /* -- Client-side validation -- */
  let hasError = false;

  if (!email) {
    setFieldError('group-email', 'error-email', 'Please enter your email address.');
    hasError = true;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFieldError('group-email', 'error-email', 'Please enter a valid email address.');
    hasError = true;
  }

  if (!password) {
    setFieldError('group-password', 'error-password', 'Please enter your password.');
    hasError = true;
  } else if (!isPasswordPolicyValid(password)) {
    setFieldError('group-password', 'error-password', getPasswordPolicyMessage());
    hasError = true;
  }

  if (hasError) return;

  /* -- Show loading state -- */
  const btnText   = document.querySelector('.btn-text');
  const btnLoader = document.getElementById('btn-loader');
  const btnSignin = document.getElementById('btn-signin');

  btnText.textContent = 'Signing in...';
  setVisible('btn-loader', true);
  btnSignin.disabled = true;

  /* -- Call Real Login API -- */
  try {
    const res  = await fetch("https://orgfarm-backend.onrender.com/api/auth/login", {
      method : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body   : JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      btnText.textContent = 'Sign In';
      setVisible('btn-loader', false);
      btnSignin.disabled = false;
      showAlert(data.message || 'Login failed. Please check your credentials.');
      return;
    }

    // Save JWT token
    localStorage.setItem('token', data.token);

    // Save user object  (backend returns { id, username, email })
    localStorage.setItem('user', JSON.stringify(data.user));

    /* -- Clear progress if switching users -- */
    switchUserIfNeeded(data.user.email);

    /* -- Save session using data.user.username (NOT .name) -- */
    const session = {
      name    : data.user.username,   // FIX: backend returns username, not name
      email   : data.user.email,
      loggedIn: true,
      loginAt : new Date().toISOString(),
    };

    if (remember) {
      localStorage.setItem('orgfarm_session', JSON.stringify(session));
    } else {
      sessionStorage.setItem('orgfarm_session', JSON.stringify(session));
      localStorage.removeItem('orgfarm_session');
    }

    showSuccessAndRedirect();

  } catch (err) {
    // Network error / server unreachable
    btnText.textContent = 'Sign In';
    setVisible('btn-loader', false);
    btnSignin.disabled = false;
    showAlert('Unable to reach the server. Please check your connection and try again.');
    console.error('Login error:', err);
  }
});


/* ═══════════════════════════════════════════════════════
   5. PASSWORD VISIBILITY TOGGLE
   ═══════════════════════════════════════════════════════ */
document.getElementById('toggle-pw').addEventListener('click', function () {
  const pwInput  = document.getElementById('password');
  const isHidden = pwInput.type === 'password';

  pwInput.type     = isHidden ? 'text'          : 'password';
  this.textContent = isHidden ? '🙈'            : '👁';
  this.title       = isHidden ? 'Hide password' : 'Show password';
});


/* ═══════════════════════════════════════════════════════
   6. SIGN-UP MODAL  (Real API - no more fake localStorage)
   ═══════════════════════════════════════════════════════ */

/* Open modal */
document.getElementById('signup-link').addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('signup-modal').classList.remove('hidden');
});

/* Close modal - X button */
document.getElementById('modal-close').addEventListener('click', function () {
  document.getElementById('signup-modal').classList.add('hidden');
});

/* Close modal - backdrop click */
document.getElementById('signup-modal').addEventListener('click', function (e) {
  if (e.target === this) this.classList.add('hidden');
});

/* Password strength meter */
const signupPasswordInput = document.getElementById('su-pw');
if (signupPasswordInput) {
  signupPasswordInput.addEventListener('input', function () {
    updateSignupPasswordStrength(this.value);
  });
  updateSignupPasswordStrength(signupPasswordInput.value);
}

/* Sign-up form submit - REAL API, saveRegisteredUser() removed */
document.getElementById('signup-form').addEventListener('submit', async function (e) {
  e.preventDefault();

  const name     = document.getElementById('su-name').value.trim();
  const email    = document.getElementById('su-email').value.trim();
  const password = document.getElementById('su-pw').value;

  const alertEl   = document.getElementById('signup-alert');
  const alertText = document.getElementById('signup-alert-text');

  alertEl.classList.add('hidden');

  /* -- Client-side validation -- */
  if (!name || !email || !password) {
    alertText.textContent = 'Please fill in all fields.';
    alertEl.classList.remove('hidden');
    return;
  }

  if (!isPasswordPolicyValid(password)) {
    alertText.textContent = getPasswordPolicyMessage();
    alertEl.classList.remove('hidden');
    return;
  }

  /* -- Call Real Register API -- */
  try {
    const res  = await fetch('https://orgfarm-backend.onrender.com/api/auth/register', {
      method : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body   : JSON.stringify({ username: name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alertText.textContent = data.message || 'Signup failed. Please try again.';
      alertEl.classList.remove('hidden');
      return;
    }

    // Save JWT token
    localStorage.setItem('token', data.token);

    // Save user object
    localStorage.setItem('user', JSON.stringify(data.user));

    /* -- Clear old user's progress -- */
    clearUserProgress();
    localStorage.removeItem('orgfarm_session');
    sessionStorage.removeItem('orgfarm_session');

    /* -- Save session using data.user.username (NOT .name) -- */
    const session = {
      name    : data.user.username,   // FIX: backend returns username, not name
      email   : data.user.email,
      loggedIn: true,
      loginAt : new Date().toISOString(),
    };

    localStorage.setItem('orgfarm_session', JSON.stringify(session));

    /* -- Close modal + show success overlay + redirect -- */
    document.getElementById('signup-modal').classList.add('hidden');
    showSuccessAndRedirect();

  } catch (err) {
    alertText.textContent = 'Unable to reach the server. Please check your connection.';
    alertEl.classList.remove('hidden');
    console.error('Signup error:', err);
  }
});


/* ═══════════════════════════════════════════════════════
   7. CHECK IF ALREADY LOGGED IN
   Only redirect if the session is genuinely valid.
   ═══════════════════════════════════════════════════════ */
(function checkExistingSession() {
  try {
    const lsRaw = localStorage.getItem('orgfarm_session');
    const ssRaw = sessionStorage.getItem('orgfarm_session');

    const session =
      (lsRaw ? JSON.parse(lsRaw) : null) ||
      (ssRaw ? JSON.parse(ssRaw) : null);

    if (session && session.loggedIn === true && session.email && session.name) {
      window.location.href = 'index.html';
    }
  } catch (_) {
    // Corrupted session - clear and stay on login page
    localStorage.removeItem('orgfarm_session');
    sessionStorage.removeItem('orgfarm_session');
  }
})();