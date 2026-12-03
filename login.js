const clock = document.querySelector('#clock');
const entryView = document.querySelector('#entryView');
const welcomeScreen = document.querySelector('#welcomeScreen');
const loginScreen = document.querySelector('#loginScreen');
const authForm = document.querySelector('#authForm');
const authMessage = document.querySelector('#authMessage');
const phoneScreen = document.querySelector('.phone-screen');
const languageToggle = document.querySelector('#languageToggle');
const languageMenu = document.querySelector('#languageMenu');
const languageIcon = document.querySelector('#languageIcon');
const translations = {
  en: {
    title: 'Welcome to Internio',
    phoneStatus: 'Phone status',
    cellularSignal: 'Cellular signal',
    wifi: 'Wi-Fi',
    battery: 'Battery',
    entryWelcome: 'Welcome to Internio',
    back: 'Back',
    selectLanguage: 'Select language',
    languageLabel: 'Language',
    welcomeSwipe: 'Swipe in any direction or press Enter to open login',
    catchphrase: 'Add your catchphrase here',
    swipeToStart: 'Swipe to get started',
    entryEyebrow: 'YOUR NEXT STEP STARTS HERE',
    welcomeBack: 'Welcome back',
    createStudentAccount: 'Create your student account',
    createBusinessAccount: 'Create your business account',
    studentDescription: 'Find opportunities, learn new skills, and grow your experience.',
    businessDescription: 'Sign in to share opportunities with emerging talent.',
    accountType: 'Choose account type',
    studentRole: "I'm a student",
    businessRole: "I'm a business",
    studentNote: 'For students exploring work, learning, and what comes next.',
    businessNote: 'For teams hiring students and early-career talent.',
    accountAction: 'Account action',
    logIn: 'Log in',
    createAccount: 'Create account',
    fullName: 'Full name',
    yourName: 'Your name',
    companyLabel: 'Business name',
    emailAddress: 'Email address',
    workEmail: 'Work email address',
    namePlaceholder: 'Your name',
    companyPlaceholder: 'Your business',
    emailPlaceholder: 'you@example.com',
    password: 'Password',
    passwordPlaceholder: 'At least 8 characters',
    forgotPassword: 'Forgot password?',
    logInStudent: 'Log in as a student',
    logInBusiness: 'Log in as a business',
    createStudent: 'Create student account',
    createBusiness: 'Create business account',
    authDisclaimer: "Preview only: authentication isn't connected. Your details aren't sent or stored.",
    browseDemo: 'Browse the student demo instead',
    passwordRecovery: 'Password recovery is not available in this preview.'
  },
  sq: {
    title: 'Mirë se vjen në Internio',
    phoneStatus: 'Statusi i telefonit',
    cellularSignal: 'Sinjali celular',
    wifi: 'Wi-Fi',
    battery: 'Bateria',
    entryWelcome: 'Mirë se vjen në Internio',
    back: 'Kthehu',
    selectLanguage: 'Zgjidh gjuhën',
    languageLabel: 'Gjuha',
    welcomeSwipe: 'Rrëshqit në cilindo drejtim ose shtyp Enter për të hapur hyrjen',
    catchphrase: 'Shto sloganin tënd këtu',
    swipeToStart: 'Rrëshqit për të filluar',
    entryEyebrow: 'HAPI YT I RADHËS FILLON KËTU',
    welcomeBack: 'Mirë se u ktheve',
    createStudentAccount: 'Krijo llogari studentore',
    createBusinessAccount: 'Krijo llogari biznesi',
    studentDescription: 'Gjej mundësi, mëso aftësi të reja dhe zhvillo përvojën tënde.',
    businessDescription: 'Hyr për të ndarë mundësi me talentet e reja.',
    accountType: 'Zgjidh llojin e llogarisë',
    studentRole: 'Jam student',
    businessRole: 'Përfaqësoj një biznes',
    studentNote: 'Për studentët që eksplorojnë punën, mësimin dhe hapat e ardhshëm.',
    businessNote: 'Për ekipet që kërkojnë studentë dhe talente në fillim të karrierës.',
    accountAction: 'Veprimi i llogarisë',
    logIn: 'Hyr',
    createAccount: 'Krijo llogari',
    fullName: 'Emri i plotë',
    yourName: 'Emri yt',
    companyLabel: 'Emri i biznesit',
    emailAddress: 'Adresa e emailit',
    workEmail: 'Emaili i punës',
    namePlaceholder: 'Emri yt',
    companyPlaceholder: 'Biznesi yt',
    emailPlaceholder: 'ti@shembull.com',
    password: 'Fjalëkalimi',
    passwordPlaceholder: 'Të paktën 8 karaktere',
    forgotPassword: 'Ke harruar fjalëkalimin?',
    logInStudent: 'Hyr si student',
    logInBusiness: 'Hyr si biznes',
    createStudent: 'Krijo llogari studenti',
    createBusiness: 'Krijo llogari biznesi',
    authDisclaimer: 'Vetëm demonstrim: hyrja nuk është lidhur. Të dhënat e tua nuk dërgohen ose ruhen.',
    browseDemo: 'Shfleto demonstrimin si student',
    passwordRecovery: 'Rikuperimi i fjalëkalimit nuk ofrohet në këtë demonstrim.'
  }
};
let selectedAccountType = 'student';
let authMode = 'login';
let currentLanguage = 'en';
let authMessageKind = '';
let swipeStart = null;
let loginTransitionTimer;
let swipeTransitioning = false;

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}
updateClock();
setInterval(updateClock, 30_000);

function updateAuthScreen() {
  const isBusiness = selectedAccountType === 'business';
  const isSignup = authMode === 'signup';
  const copy = translations[currentLanguage];
  document.querySelector('#loginHeading').textContent = isSignup
    ? (isBusiness ? copy.createBusinessAccount : copy.createStudentAccount)
    : copy.welcomeBack;
  document.querySelector('#loginDescription').textContent = isBusiness
    ? copy.businessDescription
    : copy.studentDescription;
  document.querySelector('#accountNote').textContent = isBusiness
    ? copy.businessNote
    : copy.studentNote;
  document.querySelector('#emailLabel').textContent = isBusiness ? copy.workEmail : copy.emailAddress;
  document.querySelector('#nameLabel').textContent = isBusiness ? copy.yourName : copy.fullName;
  document.querySelector('#companyLabel').textContent = copy.companyLabel;
  document.querySelector('#nameField').hidden = !isSignup;
  document.querySelector('#companyField').hidden = !isBusiness || !isSignup;
  document.querySelector('#accountName').required = isSignup;
  document.querySelector('#companyName').required = isBusiness && isSignup;
  document.querySelector('#forgotPassword').hidden = isSignup;
  document.querySelector('#authPassword').autocomplete = isSignup ? 'new-password' : 'current-password';
  document.querySelector('#authSubmitText').textContent = isSignup
    ? (isBusiness ? copy.createBusiness : copy.createStudent)
    : (isBusiness ? copy.logInBusiness : copy.logInStudent);
}

function updateAuthMessage() {
  if (!authMessageKind) {
    authMessage.textContent = '';
    return;
  }
  if (authMessageKind === 'recovery') {
    authMessage.textContent = translations[currentLanguage].passwordRecovery;
    return;
  }
  authMessage.textContent = currentLanguage === 'en'
    ? `The ${selectedAccountType} ${authMode === 'signup' ? 'sign-up' : 'login'} isn't connected yet. No details were sent or stored.`
    : `Ky demonstrim nuk e aktivizon ${authMode === 'signup' ? 'regjistrimin' : 'hyrjen'} për ${selectedAccountType === 'business' ? 'bizneset' : 'studentët'}. Të dhënat nuk u dërguan dhe nuk u ruajtën.`;
}

function setAuthMessage(kind) {
  authMessageKind = kind;
  updateAuthMessage();
}

function applyLanguage(language) {
  const copy = translations[language];
  if (!copy) return;
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = copy.title;
  languageIcon.textContent = language.toUpperCase();
  document.querySelectorAll('[data-l10n]').forEach((element) => {
    element.textContent = copy[element.dataset.l10n];
  });
  document.querySelectorAll('[data-l10n-placeholder]').forEach((element) => {
    element.placeholder = copy[element.dataset.l10nPlaceholder];
  });
  document.querySelectorAll('[data-l10n-aria-label]').forEach((element) => {
    element.setAttribute('aria-label', copy[element.dataset.l10nAriaLabel]);
  });
  document.querySelectorAll('[data-language]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  });
  updateAuthScreen();
  updateAuthMessage();
}

function closeLanguageMenu() {
  languageMenu.hidden = true;
  languageToggle.setAttribute('aria-expanded', 'false');
}

languageToggle.addEventListener('click', () => {
  const shouldOpen = languageMenu.hidden;
  languageMenu.hidden = !shouldOpen;
  languageToggle.setAttribute('aria-expanded', String(shouldOpen));
  if (shouldOpen) {
    languageMenu.querySelector(`[data-language="${currentLanguage}"]`).focus();
  }
});

languageMenu.addEventListener('click', (event) => {
  const button = event.target.closest('[data-language]');
  if (!button) return;
  applyLanguage(button.dataset.language);
  closeLanguageMenu();
  languageToggle.focus();
});

document.addEventListener('pointerdown', (event) => {
  if (!languageMenu.hidden && !languageMenu.contains(event.target) && !languageToggle.contains(event.target)) {
    closeLanguageMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !languageMenu.hidden) {
    closeLanguageMenu();
    languageToggle.focus();
  }
});

function showLoginScreen() {
  phoneScreen.classList.remove('welcome-active', 'swiping');
  welcomeScreen.hidden = true;
  loginScreen.hidden = false;
  document.querySelector('#entryBack').hidden = false;
  entryView.scrollTop = 0;
  swipeTransitioning = false;
  document.querySelector('[data-auth-role="student"]').focus();
}

function showWelcomeScreen() {
  clearTimeout(loginTransitionTimer);
  phoneScreen.classList.remove('swiping');
  phoneScreen.classList.add('welcome-active');
  loginScreen.hidden = true;
  welcomeScreen.hidden = false;
  document.querySelector('#entryBack').hidden = true;
  entryView.scrollTop = 0;
  phoneScreen.style.removeProperty('--swipe-x');
  phoneScreen.style.removeProperty('--swipe-y');
  loginScreen.style.removeProperty('--login-from-x');
  loginScreen.style.removeProperty('--login-from-y');
  welcomeScreen.classList.remove('swipe-exit');
  swipeTransitioning = false;
  welcomeScreen.focus();
}

function transitionToLogin(deltaX, deltaY) {
  if (swipeTransitioning) return;
  swipeTransitioning = true;
  const distance = Math.hypot(deltaX, deltaY) || 1;
  const directionX = deltaX / distance;
  const directionY = deltaY / distance;
  phoneScreen.style.setProperty('--swipe-x', `${directionX * 88}px`);
  phoneScreen.style.setProperty('--swipe-y', `${directionY * 88}px`);
  loginScreen.style.setProperty('--login-from-x', `${directionX * -30}px`);
  loginScreen.style.setProperty('--login-from-y', `${directionY * -30}px`);
  phoneScreen.classList.add('swiping');
  welcomeScreen.classList.add('swipe-exit');
  loginTransitionTimer = setTimeout(showLoginScreen, 580);
}

welcomeScreen.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
  swipeStart = { x: event.clientX, y: event.clientY };
  welcomeScreen.setPointerCapture(event.pointerId);
});

welcomeScreen.addEventListener('pointerup', (event) => {
  if (!swipeStart) return;
  const deltaX = event.clientX - swipeStart.x;
  const deltaY = event.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.hypot(deltaX, deltaY) < 56) return;
  transitionToLogin(deltaX, deltaY);
});

welcomeScreen.addEventListener('pointercancel', () => { swipeStart = null; });
welcomeScreen.addEventListener('keydown', (event) => {
  if (!['Enter', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const directions = {
    ArrowUp: [0, -1],
    ArrowDown: [0, 1],
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0]
  };
  const [deltaX, deltaY] = directions[event.key] || [0, -1];
  transitionToLogin(deltaX, deltaY);
});

document.querySelector('#entryBack').addEventListener('click', showWelcomeScreen);

document.querySelectorAll('[data-auth-role]').forEach((button) => {
  button.addEventListener('click', () => {
    selectedAccountType = button.dataset.authRole;
    document.querySelectorAll('[data-auth-role]').forEach((option) => {
      const selected = option === button;
      option.classList.toggle('selected', selected);
      option.setAttribute('aria-pressed', String(selected));
    });
    setAuthMessage('');
    updateAuthScreen();
  });
});

document.querySelectorAll('[data-auth-mode]').forEach((button) => {
  button.addEventListener('click', () => {
    authMode = button.dataset.authMode;
    document.querySelectorAll('[data-auth-mode]').forEach((option) => {
      const selected = option === button;
      option.classList.toggle('selected', selected);
      option.setAttribute('aria-pressed', String(selected));
    });
    authForm.reset();
    setAuthMessage('');
    updateAuthScreen();
  });
});

document.querySelector('#forgotPassword').addEventListener('click', () => {
  setAuthMessage('recovery');
});

authForm.addEventListener('submit', (event) => {
  event.preventDefault();
  setAuthMessage('auth');
});

applyLanguage('en');
