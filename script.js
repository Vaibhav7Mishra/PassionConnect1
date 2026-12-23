(() => {
  const loginForm = document.querySelector('#login-form');
  const signupForm = document.querySelector('#signup-form');
  const tabs = [...document.querySelectorAll('.mode-tab')];
  const title = document.querySelector('#form-title');
  const kicker = document.querySelector('#form-kicker');
  const description = document.querySelector('#form-description');
  const prompt = document.querySelector('#switch-prompt');
  const toast = document.querySelector('#toast');
  const toastMessage = document.querySelector('#toast-message');
  const policyDialog = document.querySelector('#policy-dialog');
  let toastTimer;

  const refreshIcons = () => window.lucide?.createIcons();
  refreshIcons();
  window.addEventListener('load',refreshIcons);

  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3500);
  }

  function clearFormState(form) {
    form.querySelectorAll('.field-error,.form-feedback').forEach((node) => { node.textContent = ''; });
    form.querySelectorAll('.input-wrap').forEach((node) => node.classList.remove('has-error'));
    form.querySelectorAll('input').forEach((input) => input.removeAttribute('aria-invalid'));
  }

  function setMode(mode) {
    const isSignup = mode === 'signup';
    loginForm.hidden = isSignup;
    signupForm.hidden = !isSignup;
    tabs.forEach((tab) => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    title.innerHTML = isSignup ? 'Find your <span>people.</span>' : 'Good to see you <span>again.</span>';
    kicker.textContent = isSignup ? 'YOUR NEXT CHAPTER STARTS HERE' : 'WELCOME BACK';
    description.textContent = isSignup ? 'Create an account and bring your passions closer.' : 'Pick up where your passions left off.';
    prompt.innerHTML = isSignup
      ? 'Already part of the community? <button type="button" data-mode="login">Log in</button>'
      : 'New to PassionConnect? <button type="button" data-mode="signup">Create an account</button>';
    clearFormState(loginForm);
    clearFormState(signupForm);
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => setMode(tab.dataset.mode)));
  tabs.forEach((tab, index) => tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    tabs[nextIndex].focus();
    setMode(tabs[nextIndex].dataset.mode);
  }));
  prompt.addEventListener('click', (event) => {
    const switchButton = event.target.closest('[data-mode]');
    if (switchButton) setMode(switchButton.dataset.mode);
  });

  document.querySelectorAll('[data-password-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.passwordToggle);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      button.setAttribute('aria-pressed', String(show));
      button.innerHTML = `<i data-lucide="${show ? 'eye-off' : 'eye'}" aria-hidden="true"></i>`;
      refreshIcons();
      input.focus();
    });
  });

  function emailIsValid(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()); }
  function markError(input, message) {
    const error = document.getElementById(`${input.id}-error`);
    if (error) error.textContent = message;
    input.closest('.input-wrap')?.classList.toggle('has-error', Boolean(message));
    input.setAttribute('aria-invalid', String(Boolean(message)));
  }

  function validateLogin() {
    const email = document.querySelector('#login-email');
    const password = document.querySelector('#login-password');
    markError(email, emailIsValid(email.value) ? '' : 'Enter a valid email address.');
    markError(password, password.value ? '' : 'Enter your password.');
    const invalid = !emailIsValid(email.value) ? email : !password.value ? password : null;
    invalid?.focus();
    return !invalid;
  }

  function validateSignup() {
    const name = document.querySelector('#signup-name');
    const email = document.querySelector('#signup-email');
    const password = document.querySelector('#signup-password');
    const terms = document.querySelector('#terms-check');
    const errors = [[name, name.value.trim().length >= 2 ? '' : 'Enter your name (at least 2 characters).'], [email, emailIsValid(email.value) ? '' : 'Enter a valid email address.'], [password, password.value.length >= 8 ? '' : 'Use at least 8 characters for your password.']];
    errors.forEach(([input, message]) => markError(input, message));
    const termsError = document.querySelector('#signup-terms-error');
    termsError.textContent = terms.checked ? '' : 'Please agree to the Terms and Privacy Policy to continue.';
    terms.setAttribute('aria-invalid', String(!terms.checked));
    const invalid = errors.find(([, message]) => message)?.[0] || (!terms.checked ? terms : null);
    invalid?.focus();
    return !invalid;
  }

  [loginForm, signupForm].forEach((form) => form.addEventListener('input', (event) => {
    const input = event.target;
    if (input.matches('input[type="email"],input[type="password"],input[type="text"]')) {
      markError(input, '');
      form.querySelector('.form-feedback').textContent = '';
    }
  }));

  function saveSession(name, email) {
    const demo = email.trim().toLowerCase() === 'demo@passionconnect.com';
    const user = { isLoggedIn: true, id: demo ? 'user_101' : `user_${Date.now()}`, name: demo ? 'Alex Demo' : name.trim(), email: email.trim().toLowerCase() };
    // Replace this localStorage write with the real authentication/session API.
    localStorage.setItem('user_login', JSON.stringify(user));
    const params = new URLSearchParams(location.search);
    const target = 'index.html';
    const requestId = params.get('request');
    const nextUrl = requestId && /^[\w-]+$/.test(requestId) ? `${target}?request=${encodeURIComponent(requestId)}` : target;
    window.location.assign(nextUrl);
  }

  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedback = document.querySelector('#login-feedback');
    feedback.textContent = '';
    if (!validateLogin()) return;
    const email = document.querySelector('#login-email').value;
    const password = document.querySelector('#login-password').value;
    // Dummy login accepts any non-empty password; the demo button pre-fills the advertised credentials.
    if (email.trim().toLowerCase() === 'demo@passionconnect.com' && password !== '123456') {
      markError(document.querySelector('#login-password'), 'For the demo account, use password 123456.');
      return;
    }
    saveSession('Alex Demo', email);
  });

  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const feedback = document.querySelector('#signup-feedback');
    feedback.textContent = '';
    if (!validateSignup()) return;
    saveSession(document.querySelector('#signup-name').value, document.querySelector('#signup-email').value);
  });

  document.querySelector('#demo-login').addEventListener('click', () => {
    document.querySelector('#login-email').value = 'demo@passionconnect.com';
    document.querySelector('#login-password').value = '123456';
    loginForm.requestSubmit();
  });

  document.querySelector('#signup-password').addEventListener('input', (event) => {
    const value = event.target.value;
    const score = Number(value.length >= 8) + Number(/[a-z]/.test(value) && /[A-Z]/.test(value)) + Number(/\d/.test(value)) + Number(/[^a-zA-Z0-9]/.test(value));
    const meter = document.querySelector('.strength-meter');
    meter.dataset.strength = String(score);
    document.querySelector('#strength-fill').style.width = `${score * 25}%`;
    document.querySelector('#password-strength-copy').textContent = value.length === 0 ? 'Use 8+ characters with a mix of letters and numbers' : ['Keep going — add more variety', 'A start — try adding a number', 'Getting stronger — add a symbol', 'Strong password'][Math.max(0, score - 1)];
  });
  document.querySelector('#terms-check').addEventListener('change', (event) => {
    if (event.target.checked) document.querySelector('#signup-terms-error').textContent = '';
    event.target.removeAttribute('aria-invalid');
  });
  document.querySelector('#forgot-link').addEventListener('click', (event) => {
    event.preventDefault();
    showToast('Password reset is a demo feature; no email will be sent.');
  });
  document.querySelectorAll('[data-social]').forEach((button) => button.addEventListener('click', () => showToast(`${button.dataset.social} sign-in is not connected in this demo.`)));
  document.querySelectorAll('[data-policy]').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    document.querySelector('#policy-title').textContent = link.dataset.policy;
    policyDialog.showModal();
  }));
  document.querySelector('.policy-close').addEventListener('click', () => policyDialog.close());
  document.querySelector('.policy-ok').addEventListener('click', () => policyDialog.close());
  policyDialog.addEventListener('click', (event) => { if (event.target === policyDialog) policyDialog.close(); });

  setMode(new URLSearchParams(location.search).get('mode') === 'signup' ? 'signup' : 'login');
})();
