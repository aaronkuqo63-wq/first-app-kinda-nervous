const clock = document.querySelector('#clock');
const homeView = document.querySelector('#homeView');
const pageView = document.querySelector('#pageView');
const topEyebrow = document.querySelector('.eyebrow');
const topTitle = document.querySelector('.topbar h1');
let currentLanguage = localStorage.getItem('internio-language') === 'sq' ? 'sq' : 'en';

function updateClock() {
  const locale = currentLanguage === 'sq' ? 'sq-AL' : undefined;
  clock.textContent = new Date().toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });
}
updateClock();
setInterval(updateClock, 30_000);

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.querySelector('.phone-screen').appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast.hideTimer);
  toast.hideTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}

const jobs = [
  {
    id: 'featured-marketing',
    title: 'Digital Marketing Intern',
    titleSq: 'Praktikant/e i/e marketingut digjital',
    company: 'North Studio',
    meta: 'London · Hybrid',
    metaSq: 'Londër · Hibride',
    category: 'Internships',
    tags: ['Internship', '£14/hr'],
    tagsSq: ['Praktikë', '£14/orë'],
    distance: 4,
    pay: 14,
    description: 'Create social content, support campaign ideas, and learn directly from North Studio’s marketing team. No previous experience required.',
    descriptionSq: 'Krijo përmbajtje për rrjetet sociale, kontribuo me ide për fushata dhe mëso drejtpërdrejt nga ekipi i marketingut të North Studio. Nuk kërkohet përvojë e mëparshme.'
  },
  {
    id: 'retail-assistant',
    title: 'Retail Assistant',
    titleSq: 'Asistent/e shitjeje',
    company: 'Common & Co',
    meta: '2 km away · 12 hrs/week',
    metaSq: '2 km larg · 12 orë/javë',
    category: 'Part-time',
    tags: ['Part-time', '£12/hr'],
    tagsSq: ['Me kohë të pjesshme', '£12/orë'],
    distance: 2,
    pay: 12,
    description: 'Help customers, keep the shop floor welcoming, and work flexible weekly shifts with the Common & Co team.',
    descriptionSq: 'Ndihmo klientët, mbaj një ambient mikpritës në dyqan dhe puno me turne javore fleksibël me ekipin e Common & Co.'
  },
  {
    id: 'junior-design',
    title: 'Junior Design Intern',
    titleSq: 'Praktikant/e junior në dizajn',
    company: 'Atelier Labs',
    meta: 'Remote · Flexible hours',
    metaSq: 'Në distancë · Orar fleksibël',
    category: 'Internships',
    tags: ['Internship', 'Entry-level'],
    tagsSq: ['Praktikë', 'Nivel fillestar'],
    distance: 0,
    pay: 13,
    description: 'Support a small creative team with visual concepts, research, and day-to-day design tasks. Remote and flexible.',
    descriptionSq: 'Mbështet një ekip të vogël krijues me koncepte vizuale, kërkime dhe detyra të përditshme dizajni. Punë në distancë dhe fleksibël.'
  },
  {
    id: 'cafe-team',
    title: 'Cafe Team Member',
    titleSq: 'Anëtar/e i/e ekipit të kafenesë',
    company: 'Sunday Coffee',
    meta: '1.4 km away · Weekend shifts',
    metaSq: '1,4 km larg · Turne në fundjavë',
    category: 'Part-time',
    tags: ['Part-time', '£11/hr'],
    tagsSq: ['Me kohë të pjesshme', '£11/orë'],
    distance: 1.4,
    pay: 11,
    description: 'Join the weekend team, welcome customers, and learn the basics of a busy neighborhood cafe.',
    descriptionSq: 'Bëhu pjesë e ekipit të fundjavës, mirëprit klientët dhe mëso bazat e punës në një kafene të frekuentuar të lagjes.'
  },
  {
    id: 'social-media',
    title: 'Social Media Assistant',
    titleSq: 'Asistent/e për rrjetet sociale',
    company: 'Bright Kind',
    meta: 'Hybrid · 10 hrs/week',
    metaSq: 'Hibride · 10 orë/javë',
    category: 'Internships',
    tags: ['Internship', 'Creative'],
    tagsSq: ['Praktikë', 'Krijimtari'],
    distance: 5,
    pay: 13,
    description: 'Help plan social posts and gather creative ideas for a friendly, purpose-led team.',
    descriptionSq: 'Ndihmo në planifikimin e postimeve dhe sill ide krijuese për një ekip miqësor me mision të qartë.'
  }
];

const courses = [
  { id: 'presentations-course', title: 'Build Better Presentations', titleSq: 'Krijo prezantime më të mira', level: 'Beginner · 4 weeks', levelSq: 'Fillestar · 4 javë', art: '01', description: 'Plan a clear story, design slides with confidence, and present your ideas to any audience.', descriptionSq: 'Planifiko një rrëfim të qartë, krijo slajde me siguri dhe prezanto idetë e tua para çdo audience.' },
  { id: 'marketing-course', title: 'Intro to Digital Marketing', titleSq: 'Hyrje në marketingun digjital', level: 'Beginner · 3 weeks', levelSq: 'Fillestar · 3 javë', art: '02', description: 'Explore the essentials of digital campaigns, social media, and measuring what works.', descriptionSq: 'Eksploro bazat e fushatave digjitale, rrjeteve sociale dhe matjes së rezultateve.' },
  { id: 'interview-course', title: 'CV and Interview Skills', titleSq: 'Aftësi për CV dhe intervista', level: 'Beginner · 2 weeks', levelSq: 'Fillestar · 2 javë', art: '03', description: 'Build a stronger CV and practice the skills that help you feel prepared for interviews.', descriptionSq: 'Përmirëso CV-në dhe ushtro aftësitë që të ndihmojnë të ndihesh gati për intervista.' },
  { id: 'communication-course', title: 'Workplace Communication', titleSq: 'Komunikimi në vendin e punës', level: 'Beginner · 5 hours', levelSq: 'Fillestar · 5 orë', art: '04', description: 'Practice clear, confident communication for everyday situations at work.', descriptionSq: 'Ushtro komunikim të qartë dhe të sigurt për situatat e përditshme në punë.' }
];

const itemsById = new Map([...jobs, ...courses].map((item) => [item.id, item]));
const savedItems = new Set();
const startedCourses = new Set();
const profile = {
  name: 'Alex Morgan',
  location: 'London',
  skills: ['Communication', 'Creativity'],
  notifications: true,
  privateProfile: false
};
let activeCategory = 'All';
let sortBy = 'recommended';
let searchQuery = '';
let currentPage = 'Home';
let modalReturnFocus = null;

const albanianTranslations = {
  'Phone status': 'Statusi i telefonit',
  'Cellular signal': 'Sinjali celular',
  'Battery': 'Bateria',
  'Close dialog': 'Mbyll dritaren',
  'Student': 'Student/e',
  'WELCOME BACK': 'MIRË SE U KTHEVE',
  'Find your next step': 'Gjej hapin tënd të radhës',
  'Open profile': 'Hap profilin',
  'Search jobs or courses': 'Kërko punë ose kurse',
  'Filter results': 'Filtro rezultatet',
  'Opportunity categories': 'Kategoritë e mundësive',
  'All': 'Të gjitha',
  'Internships': 'Praktika',
  'Part-time': 'Me kohë të pjesshme',
  'Courses': 'Kurse',
  'FEATURED': 'E VEÇUAR',
  'Digital Marketing Intern': 'Praktikant/e i/e marketingut digjital',
  'Digital Marketing<br>Intern': 'Praktikant/e i/e<br>marketingut digjital',
  'London · Hybrid': 'Londër · Hibride',
  'Common & Co · 2 km': 'Common & Co · 2 km larg',
  'Atelier Labs · Remote': 'Atelier Labs · Në distancë',
  'View role': 'Shiko pozicionin',
  'Popular near you': 'Të njohura pranë teje',
  'See all': 'Shiko të gjitha',
  'Retail Assistant': 'Asistent/e shitjeje',
  'Part-time · £12/hr': 'Me kohë të pjesshme · £12/orë',
  'Junior Design Intern': 'Praktikant/e junior në dizajn',
  'Internship · Flexible': 'Praktikë · Fleksibël',
  'Courses for you': 'Kurse për ty',
  'BEGINNER · 4 WEEKS': 'FILLESTAR · 4 JAVË',
  'Build Better Presentations': 'Krijo prezantime më të mira',
  'Explore course': 'Eksploro kursin',
  'Main navigation': 'Navigimi kryesor',
  'Home': 'Kryefaqja',
  'Jobs': 'Punë',
  'Saved': 'Të ruajturat',
  'Profile': 'Profili',
  'Explore opportunities': 'Eksploro mundësitë',
  'Learn new skills': 'Mëso aftësi të reja',
  'Saved items': 'Artikujt e ruajtur',
  'Nothing to show yet': 'Nuk ka ende asgjë për të shfaqur',
  'Try changing your filters or search.': 'Provo të ndryshosh filtrat ose kërkimin.',
  'Course': 'Kurs',
  'View course': 'Shiko kursin',
  'IN PROGRESS': 'NË VAZHDIM',
  'Your profile': 'Profili yt',
  'Personal details': 'Të dhënat personale',
  'Skills and interests': 'Aftësitë dhe interesat',
  'Notifications': 'Njoftimet',
  'Privacy and security': 'Privatësia dhe siguria',
  'Settings': 'Cilësimet',
  'Manage your account and preferences.': 'Menaxho llogarinë dhe preferencat.',
  'ACCOUNT': 'LLOGARIA',
  'PREFERENCES': 'PREFERENCAT',
  'APP PREFERENCES': 'PREFERENCAT E APLIKACIONIT',
  'selected': 'të zgjedhura',
  'On': 'Aktiv',
  'Off': 'Joaktiv',
  'Private': 'Privat',
  'Visible': 'E dukshme',
  '‹ Profile': '‹ Profili',
  'Language': 'Gjuha',
  'Category': 'Kategoria',
  'Sort by': 'Rendit sipas',
  'Recommended': 'Të rekomanduara',
  'Nearest first': 'Më afër fillimisht',
  'Highest pay': 'Pagesa më e lartë',
  'Reset filters': 'Rivendos filtrat',
  'Filter opportunities': 'Filtro mundësitë',
  'Choose what you are looking for and how to sort results.': 'Zgjidh çfarë po kërkon dhe si t’i renditësh rezultatet.',
  'Apply filters': 'Apliko filtrat',
  'Filters applied': 'Filtrat u aplikuan',
  'No matching opportunities': 'Nuk u gjetën mundësi përputhëse',
  'Try adjusting your filters.': 'Provo të ndryshosh filtrat.',
  'Save': 'Ruaj',
  'Remove from saved': 'Hiq nga të ruajturat',
  'Saved to your list': 'U ruajt në listën tënde',
  'Removed from your saved list': 'U hoq nga lista jote e të ruajturave',
  'Showing all opportunities': 'Po shfaqen të gjitha mundësitë',
  'Showing {category}': 'Po shfaqen: {category}',
  'Edit the profile shown in this demo.': 'Ndrysho profilin që shfaqet në këtë demonstrim.',
  'Save details': 'Ruaj të dhënat',
  'Name': 'Emri',
  'Location': 'Vendndodhja',
  'Profile updated': 'Profili u përditësua',
  'Choose a few areas you would like to explore.': 'Zgjidh disa fusha që dëshiron të eksplorosh.',
  'Save interests': 'Ruaj interesat',
  'Communication': 'Komunikimi',
  'Creativity': 'Krijimtaria',
  'Technology': 'Teknologjia',
  'Customer service': 'Shërbimi ndaj klientit',
  'Interests updated': 'Interesat u përditësuan',
  'Control whether this demo shows notification reminders.': 'Zgjidh nëse ky demonstrim shfaq përkujtues njoftimesh.',
  'Turn off reminders': 'Çaktivizo përkujtuesit',
  'Turn on reminders': 'Aktivizo përkujtuesit',
  'Reminders turned on': 'Përkujtuesit u aktivizuan',
  'Reminders turned off': 'Përkujtuesit u çaktivizuan',
  'Your profile is only stored in this page session. No information is sent to a server.': 'Profili yt ruhet vetëm gjatë kësaj seance. Asnjë informacion nuk dërgohet në server.',
  'Make profile visible': 'Bëje profilin të dukshëm',
  'Hide profile from employers': 'Fsheh profilin nga punëdhënësit',
  'Profile hidden in this demo': 'Profili u fsheh në këtë demonstrim',
  'Profile visible in this demo': 'Profili është i dukshëm në këtë demonstrim',
  'Demo only — nothing is submitted or shared.': 'Vetëm demonstrim — asgjë nuk dërgohet ose ndahet.',
  'Password recovery is not available in this preview.': 'Rikuperimi i fjalëkalimit nuk ofrohet në këtë demonstrim.',
  'Start course': 'Fillo kursin',
  'Continue course': 'Vazhdo kursin',
  'Apply in this demo': 'Apliko në këtë demonstrim',
  'Save for later': 'Ruaj për më vonë',
  'Course started in this demo': 'Kursi filloi në këtë demonstrim',
  'Demo application started': 'Aplikimi demonstrues filloi',
  'Beginner · 4 weeks': 'Fillestar · 4 javë',
  'Beginner · 3 weeks': 'Fillestar · 3 javë',
  'Beginner · 2 weeks': 'Fillestar · 2 javë',
  'Beginner · 5 hours': 'Fillestar · 5 orë',
  'Internship': 'Praktikë',
  'Entry-level': 'Nivel fillestar',
  'Creative': 'Krijimtari',
  '£14/hr': '£14/orë',
  '£12/hr': '£12/orë',
  '£11/hr': '£11/orë',
  'Email': 'Emaili',
  'English': 'Anglisht',
  'Shqip': 'Shqip'
};

function t(text) {
  return currentLanguage === 'sq' ? albanianTranslations[text] || text : text;
}

function localizedItem(item, field) {
  return currentLanguage === 'sq' && item[`${field}Sq`] ? item[`${field}Sq`] : item[field];
}

function applyLanguage(language) {
  if (language !== 'en' && language !== 'sq') return;
  currentLanguage = language;
  localStorage.setItem('internio-language', language);
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
    element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
  });
  updateClock();
  openPage(currentPage);
  syncSaveButtons();
}

function listingMarkup(items) {
  if (!items.length) {
    return `<div class="saved-empty"><div><strong>${t('Nothing to show yet')}</strong><small>${t('Try changing your filters or search.')}</small></div></div>`;
  }
  return `<div class="search-results">${items.map((item) => {
    const isCourse = courses.includes(item);
    const meta = isCourse ? localizedItem(item, 'level') : `${item.company} · ${localizedItem(item, 'meta')}`;
    const tags = isCourse ? [t('Course')] : (currentLanguage === 'sq' ? item.tagsSq : item.tags);
    return `<article class="listing-card" data-item-id="${item.id}" data-category="${item.category || 'Courses'}" data-distance="${item.distance ?? ''}" data-pay="${item.pay ?? ''}">
      <button class="save-button" type="button" data-save-id="${item.id}" aria-label="Save ${item.title}">♡</button>
      <h3>${localizedItem(item, 'title')}</h3>
      <p>${meta}</p>
      <div class="tags">${tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
      <button class="listing-details" type="button" data-item-id="${item.id}">${t(isCourse ? 'View course' : 'View role')}</button>
    </article>`;
  }).join('')}</div>`;
}

function courseMarkup() {
  return `<h2>${t('Learn new skills')}</h2><div class="course-grid">${courses.map((course) => `
    <article class="course-tile">
      <button class="save-button" type="button" data-save-id="${course.id}" aria-label="Save ${course.title}">♡</button>
      <button class="course-tile-open" type="button" data-item-id="${course.id}">
        <span class="tile-art">${course.art}</span>
        <strong>${localizedItem(course, 'title')}</strong><small>${localizedItem(course, 'level')}</small>
        ${startedCourses.has(course.id) ? `<small class="course-progress">${t('IN PROGRESS')}</small>` : ''}
      </button>
    </article>`).join('')}</div>`;
}

function openPage(tab) {
  currentPage = tab;
  if (tab === 'Home') {
    homeView.hidden = false;
    pageView.hidden = true;
    topEyebrow.textContent = t('WELCOME BACK');
    topTitle.textContent = t('Find your next step');
    applyHomeFilters();
    return;
  }

  homeView.hidden = true;
  pageView.hidden = false;
  if (tab === 'Jobs') {
    pageView.innerHTML = `<h2>${t('Explore opportunities')}</h2>${listingMarkup(sortedItems(jobs))}`;
    applyPageFilters();
  } else if (tab === 'Courses') {
    pageView.innerHTML = courseMarkup();
  } else if (tab === 'Saved') {
    const items = [...savedItems].map((id) => itemsById.get(id)).filter(Boolean);
    pageView.innerHTML = `<h2>${t('Saved items')}</h2>${listingMarkup(items)}`;
  } else if (tab === 'Profile') {
    pageView.innerHTML = `<h2>${t('Your profile')}</h2>
      <div class="profile-card"><span class="avatar-button">AM</span><div><strong class="profile-name"></strong><small class="profile-location"></small></div></div>
      <div class="profile-menu">
        <button type="button" data-profile-action="details">${t('Personal details')} <span>›</span></button>
        <button type="button" data-profile-action="skills">${t('Skills and interests')} <span>›</span></button>
        <button type="button" data-profile-action="notifications">${t('Notifications')} <span>›</span></button>
        <button type="button" data-profile-action="privacy">${t('Privacy and security')} <span>›</span></button>
        <button type="button" data-open-settings>${t('Settings')} <span>›</span></button>
      </div>`;
    pageView.querySelector('.profile-name').textContent = profile.name;
    pageView.querySelector('.profile-location').textContent = `${t('Student')} · ${profile.location}`;
  } else if (tab === 'Settings') {
    pageView.innerHTML = `<button class="settings-back" type="button" data-open-profile">${t('‹ Profile')}</button>
      <p class="settings-intro">${t('Manage your account and preferences.')}</p>
      <section class="settings-group">
        <h3>${t('ACCOUNT')}</h3>
        <div class="profile-menu">
          <button type="button" data-profile-action="details">${t('Personal details')} <span>›</span></button>
          <button type="button" data-profile-action="skills">${t('Skills and interests')} <span>${currentLanguage === 'sq' ? `${profile.skills.length} ${t('selected')}` : `${profile.skills.length} selected`} ›</span></button>
        </div>
      </section>
      <section class="settings-group">
        <h3>${t('PREFERENCES')}</h3>
        <div class="profile-menu">
          <button type="button" data-profile-action="notifications">${t('Notifications')} <span>${t(profile.notifications ? 'On' : 'Off')} ›</span></button>
          <button type="button" data-profile-action="privacy">${t('Privacy and security')} <span>${t(profile.privateProfile ? 'Private' : 'Visible')} ›</span></button>
        </div>
      </section>`;
    pageView.insertAdjacentHTML('beforeend', `<section class="settings-group">
      <h3>${t('APP PREFERENCES')}</h3>
      <label class="language-setting"><span>${t('Language')}</span>
        <select id="languageSelect" aria-label="${t('Language')}">
          <option value="en" ${currentLanguage === 'en' ? 'selected' : ''}>English</option>
          <option value="sq" ${currentLanguage === 'sq' ? 'selected' : ''}>Shqip</option>
        </select>
      </label>
    </section>`);
  }
  topEyebrow.textContent = 'INTERNIO';
  topTitle.textContent = t(tab);
  syncSaveButtons();
}

function sortedItems(items) {
  const result = [...items];
  if (sortBy === 'distance') result.sort((a, b) => a.distance - b.distance);
  if (sortBy === 'pay') result.sort((a, b) => b.pay - a.pay);
  return result;
}

function applyHomeFilters() {
  const isCourses = activeCategory === 'Courses';
  document.querySelector('.featured-card').hidden = isCourses;
  document.querySelector('.opportunity-section').hidden = isCourses;
  document.querySelector('.course-section').hidden = activeCategory !== 'All' && !isCourses;

  document.querySelectorAll('.opportunity-item').forEach((item) => {
    const matchesCategory = activeCategory === 'All' || item.dataset.category === activeCategory;
    const matchesSearch = item.textContent.toLowerCase().includes(searchQuery);
    item.classList.toggle('hidden', !matchesCategory || !matchesSearch);
  });

  const featured = jobs[0];
  const featuredCard = document.querySelector('.featured-card');
  const matchesFeaturedCategory = activeCategory === 'All' || featured.category === activeCategory;
  featuredCard.classList.toggle('hidden', isCourses || !matchesFeaturedCategory || !localizedItem(featured, 'title').toLowerCase().includes(searchQuery));

  const courseCard = document.querySelector('.course-card');
  courseCard.classList.toggle('hidden', activeCategory !== 'All' && !isCourses || !courseCard.textContent.toLowerCase().includes(searchQuery));
}

function applyPageFilters() {
  const cards = [...pageView.querySelectorAll('.listing-card')];
  cards.forEach((card) => {
    const matchesCategory = activeCategory === 'All' || card.dataset.category === activeCategory;
    const matchesSearch = card.textContent.toLowerCase().includes(searchQuery);
    card.classList.toggle('hidden', !matchesCategory || !matchesSearch);
  });
  const resultList = pageView.querySelector('.search-results');
  if (resultList) {
    const visibleCards = cards.filter((card) => !card.classList.contains('hidden'));
    const emptyState = pageView.querySelector('.filter-empty');
    if (!visibleCards.length && !emptyState) {
      resultList.insertAdjacentHTML('afterend', `<div class="saved-empty filter-empty"><div><strong>${t('No matching opportunities')}</strong><small>${t('Try adjusting your filters.')}</small></div></div>`);
    } else if (visibleCards.length && emptyState) {
      emptyState.remove();
    }
  }
}

function syncSaveButtons() {
  document.querySelectorAll('[data-save-id]').forEach((button) => {
    const saved = savedItems.has(button.dataset.saveId);
    const item = itemsById.get(button.dataset.saveId);
    button.classList.toggle('saved', saved);
    button.textContent = saved ? '♥' : '♡';
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', `${t(saved ? 'Remove from saved' : 'Save')} ${item ? localizedItem(item, 'title') : ''}`.trim());
  });
}

function toggleSave(id) {
  const item = itemsById.get(id);
  if (!item) return;
  if (savedItems.has(id)) {
    savedItems.delete(id);
    showToast(t('Removed from your saved list'));
  } else {
    savedItems.add(id);
    showToast(t('Saved to your list'));
  }
  syncSaveButtons();
  if (document.querySelector('[data-tab="Saved"]').classList.contains('active')) openPage('Saved');
}

function showModal(title, copy, actionLabel, onAction) {
  modalReturnFocus = document.activeElement;
  let modal = document.querySelector('.detail-modal');
  if (!modal) {
    modal = document.createElement('section');
    modal.className = 'detail-modal';
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'detail-modal-title');
    document.querySelector('.phone-screen').appendChild(modal);
  }
  modal.innerHTML = `<button class="modal-close" type="button" aria-label="${t('Close dialog')}">×</button><h3 id="detail-modal-title"></h3><p class="modal-copy"></p><div class="modal-content"></div><button class="modal-action" type="button"></button><small class="demo-note">${t('Demo only — nothing is submitted or shared.')}</small>`;
  modal.querySelector('h3').textContent = title;
  modal.querySelector('.modal-copy').textContent = copy;
  modal.querySelector('.modal-action').textContent = actionLabel;
  modal.querySelector('.modal-action').addEventListener('click', () => {
    onAction?.(modal);
    closeModal(modal);
  });
  modal.querySelector('.modal-close').addEventListener('click', () => closeModal(modal));
  modal.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => {
    if (modal.getAttribute('aria-hidden') !== 'false') return;
    modal.classList.add('show');
    modal.querySelector('.modal-close')?.focus();
  });
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  const returnFocus = modalReturnFocus?.isConnected ? modalReturnFocus : document.querySelector('.nav-item.active');
  returnFocus?.focus();
  modalReturnFocus = null;
}

function showItem(item) {
  if (!item) return;
  const isCourse = courses.includes(item);
  const isStarted = startedCourses.has(item.id);
  const title = localizedItem(item, 'title');
  const description = localizedItem(item, 'description');
  showModal(
    title,
    isCourse ? description : `${item.company} · ${localizedItem(item, 'meta')}. ${description}`,
    t(isCourse ? (isStarted ? 'Continue course' : 'Start course') : 'Apply in this demo'),
    () => {
      if (isCourse) {
        startedCourses.add(item.id);
        if (document.querySelector('[data-tab="Courses"]').classList.contains('active')) openPage('Courses');
      }
      showToast(t(isCourse ? 'Course started in this demo' : 'Demo application started'));
    }
  );
  const modal = document.querySelector('.detail-modal');
  const saveButton = document.createElement('button');
  saveButton.className = 'modal-secondary';
  saveButton.type = 'button';
  saveButton.textContent = t(savedItems.has(item.id) ? 'Remove from saved' : 'Save for later');
  saveButton.addEventListener('click', () => {
    toggleSave(item.id);
    saveButton.textContent = t(savedItems.has(item.id) ? 'Remove from saved' : 'Save for later');
  });
  modal.querySelector('.modal-content').appendChild(saveButton);
}

function openFilters() {
  showModal(t('Filter opportunities'), t('Choose what you are looking for and how to sort results.'), t('Apply filters'), (modal) => {
    activeCategory = modal.querySelector('#filter-category').value;
    sortBy = modal.querySelector('#filter-sort').value;
    document.querySelectorAll('.category').forEach((button) => {
      button.classList.toggle('active', button.dataset.category === activeCategory);
    });
    applyHomeFilters();
    if (!pageView.hidden && document.querySelector('[data-tab="Jobs"]').classList.contains('active')) {
      openPage('Jobs');
    }
    showToast(t('Filters applied'));
  });
  const content = document.querySelector('.detail-modal .modal-content');
  content.innerHTML = `<label class="filter-field">${t('Category')}
      <select id="filter-category"><option value="All">${t('All')}</option><option value="Internships">${t('Internships')}</option><option value="Part-time">${t('Part-time')}</option><option value="Courses">${t('Courses')}</option></select>
    </label><label class="filter-field">${t('Sort by')}
      <select id="filter-sort"><option value="recommended">${t('Recommended')}</option><option value="distance">${t('Nearest first')}</option><option value="pay">${t('Highest pay')}</option></select>
    </label><button class="modal-secondary filter-reset" type="button">${t('Reset filters')}</button>`;
  content.querySelector('#filter-category').value = activeCategory;
  content.querySelector('#filter-sort').value = sortBy;
  content.querySelector('.filter-reset').addEventListener('click', () => {
    content.querySelector('#filter-category').value = 'All';
    content.querySelector('#filter-sort').value = 'recommended';
  });
}

function openProfileAction(action) {
  if (action === 'details') {
    showModal(t('Personal details'), t('Edit the profile shown in this demo.'), t('Save details'), (modal) => {
      profile.name = modal.querySelector('#profile-name').value.trim() || profile.name;
      profile.location = modal.querySelector('#profile-location').value.trim() || profile.location;
      if (currentPage === 'Profile' || currentPage === 'Settings') openPage(currentPage);
      showToast(t('Profile updated'));
    });
    const content = document.querySelector('.detail-modal .modal-content');
    content.innerHTML = `<label class="filter-field">${t('Name')}<input id="profile-name" type="text"></label><label class="filter-field">${t('Location')}<input id="profile-location" type="text"></label>`;
    content.querySelector('#profile-name').value = profile.name;
    content.querySelector('#profile-location').value = profile.location;
    return;
  }
  if (action === 'skills') {
    showModal(t('Skills and interests'), t('Choose a few areas you would like to explore.'), t('Save interests'), (modal) => {
      profile.skills = [...modal.querySelectorAll('input[name="skill"]:checked')].map((input) => input.value);
      refreshSettingsPage();
      showToast(t('Interests updated'));
    });
    const choices = ['Communication', 'Creativity', 'Technology', 'Customer service'];
    const content = document.querySelector('.detail-modal .modal-content');
    content.innerHTML = choices.map((skill) => `<label class="check-field"><input type="checkbox" name="skill" value="${skill}">${t(skill)}</label>`).join('');
    content.querySelectorAll('input').forEach((input) => { input.checked = profile.skills.includes(input.value); });
    return;
  }
  if (action === 'notifications') {
    showModal(t('Notifications'), t('Control whether this demo shows notification reminders.'), t(profile.notifications ? 'Turn off reminders' : 'Turn on reminders'), () => {
      profile.notifications = !profile.notifications;
      refreshSettingsPage();
      showToast(t(profile.notifications ? 'Reminders turned on' : 'Reminders turned off'));
    });
    return;
  }
  showModal(t('Privacy and security'), t('Your profile is only stored in this page session. No information is sent to a server.'), t(profile.privateProfile ? 'Make profile visible' : 'Hide profile from employers'), () => {
    profile.privateProfile = !profile.privateProfile;
    refreshSettingsPage();
    showToast(t(profile.privateProfile ? 'Profile hidden in this demo' : 'Profile visible in this demo'));
  });
}

function refreshSettingsPage() {
  if (currentPage === 'Settings') openPage('Settings');
}

document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach((nav) => nav.classList.remove('active'));
    item.classList.add('active');
    openPage(item.dataset.tab);
  });
});

document.addEventListener('click', (event) => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target.matches('[data-save-id]')) {
    toggleSave(target.dataset.saveId);
  } else if (target.matches('[data-item-id]')) {
    showItem(itemsById.get(target.dataset.itemId));
  } else if (target.matches('[data-profile-action]')) {
    openProfileAction(target.dataset.profileAction);
  } else if (target.matches('[data-open-settings]')) {
    openPage('Settings');
  } else if (target.matches('[data-open-profile]')) {
    document.querySelector('[data-tab="Profile"]').click();
  } else if (target.matches('.topbar .avatar-button')) {
    document.querySelector('[data-tab="Profile"]').click();
  } else if (target.matches('.category')) {
    activeCategory = target.dataset.category;
    document.querySelectorAll('.category').forEach((button) => button.classList.toggle('active', button === target));
    applyHomeFilters();
    showToast(activeCategory === 'All' ? t('Showing all opportunities') : t('Showing {category}').replace('{category}', t(activeCategory).toLowerCase()));
  } else if (target.matches('#filterButton')) {
    openFilters();
  } else if (target.matches('#seeJobs')) {
    document.querySelector('[data-tab="Jobs"]').click();
  } else if (target.matches('#seeCourses')) {
    document.querySelector('[data-tab="Courses"]').click();
  }
});

document.querySelector('#searchInput').addEventListener('input', (event) => {
  searchQuery = event.target.value.trim().toLowerCase();
  applyHomeFilters();
  if (!pageView.hidden && document.querySelector('[data-tab="Jobs"]').classList.contains('active')) applyPageFilters();
});

document.addEventListener('change', (event) => {
  if (event.target.matches('#languageSelect')) applyLanguage(event.target.value);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal(document.querySelector('.detail-modal'));
});

applyLanguage(currentLanguage);
syncSaveButtons();
applyHomeFilters();
