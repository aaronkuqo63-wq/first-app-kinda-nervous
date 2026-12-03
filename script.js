const clock = document.querySelector('#clock');
const homeView = document.querySelector('#homeView');
const pageView = document.querySelector('#pageView');
const topEyebrow = document.querySelector('.eyebrow');
const topTitle = document.querySelector('h1');

function updateClock() {
  clock.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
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
    company: 'North Studio',
    meta: 'London · Hybrid',
    category: 'Internships',
    tags: ['Internship', '£14/hr'],
    distance: 4,
    pay: 14,
    description: 'Create social content, support campaign ideas, and learn directly from North Studio’s marketing team. No previous experience required.'
  },
  {
    id: 'retail-assistant',
    title: 'Retail Assistant',
    company: 'Common & Co',
    meta: '2 km away · 12 hrs/week',
    category: 'Part-time',
    tags: ['Part-time', '£12/hr'],
    distance: 2,
    pay: 12,
    description: 'Help customers, keep the shop floor welcoming, and work flexible weekly shifts with the Common & Co team.'
  },
  {
    id: 'junior-design',
    title: 'Junior Design Intern',
    company: 'Atelier Labs',
    meta: 'Remote · Flexible hours',
    category: 'Internships',
    tags: ['Internship', 'Entry-level'],
    distance: 0,
    pay: 13,
    description: 'Support a small creative team with visual concepts, research, and day-to-day design tasks. Remote and flexible.'
  },
  {
    id: 'cafe-team',
    title: 'Cafe Team Member',
    company: 'Sunday Coffee',
    meta: '1.4 km away · Weekend shifts',
    category: 'Part-time',
    tags: ['Part-time', '£11/hr'],
    distance: 1.4,
    pay: 11,
    description: 'Join the weekend team, welcome customers, and learn the basics of a busy neighborhood cafe.'
  },
  {
    id: 'social-media',
    title: 'Social Media Assistant',
    company: 'Bright Kind',
    meta: 'Hybrid · 10 hrs/week',
    category: 'Internships',
    tags: ['Internship', 'Creative'],
    distance: 5,
    pay: 13,
    description: 'Help plan social posts and gather creative ideas for a friendly, purpose-led team.'
  }
];

const courses = [
  { id: 'presentations-course', title: 'Build Better Presentations', level: 'Beginner · 4 weeks', art: '01', description: 'Plan a clear story, design slides with confidence, and present your ideas to any audience.' },
  { id: 'marketing-course', title: 'Intro to Digital Marketing', level: 'Beginner · 3 weeks', art: '02', description: 'Explore the essentials of digital campaigns, social media, and measuring what works.' },
  { id: 'interview-course', title: 'CV and Interview Skills', level: 'Beginner · 2 weeks', art: '03', description: 'Build a stronger CV and practice the skills that help you feel prepared for interviews.' },
  { id: 'communication-course', title: 'Workplace Communication', level: 'Beginner · 5 hours', art: '04', description: 'Practice clear, confident communication for everyday situations at work.' }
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

function listingMarkup(items) {
  if (!items.length) {
    return '<div class="saved-empty"><div><strong>Nothing to show yet</strong><small>Try changing your filters or search.</small></div></div>';
  }
  return `<div class="search-results">${items.map((item) => {
    const isCourse = courses.includes(item);
    const meta = isCourse ? item.level : `${item.company} · ${item.meta}`;
    const tags = isCourse ? ['Course'] : item.tags;
    return `<article class="listing-card" data-item-id="${item.id}" data-category="${item.category || 'Courses'}" data-distance="${item.distance ?? ''}" data-pay="${item.pay ?? ''}">
      <button class="save-button" type="button" data-save-id="${item.id}" aria-label="Save ${item.title}">♡</button>
      <h3>${item.title}</h3>
      <p>${meta}</p>
      <div class="tags">${tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
      <button class="listing-details" type="button" data-item-id="${item.id}">View ${isCourse ? 'course' : 'role'}</button>
    </article>`;
  }).join('')}</div>`;
}

function courseMarkup() {
  return `<h2>Learn new skills</h2><div class="course-grid">${courses.map((course) => `
    <article class="course-tile">
      <button class="save-button" type="button" data-save-id="${course.id}" aria-label="Save ${course.title}">♡</button>
      <button class="course-tile-open" type="button" data-item-id="${course.id}">
        <span class="tile-art">${course.art}</span>
        <strong>${course.title}</strong><small>${course.level}</small>
        ${startedCourses.has(course.id) ? '<small class="course-progress">IN PROGRESS</small>' : ''}
      </button>
    </article>`).join('')}</div>`;
}

function openPage(tab) {
  if (tab === 'Home') {
    homeView.hidden = false;
    pageView.hidden = true;
    topEyebrow.textContent = 'WELCOME BACK';
    topTitle.textContent = 'Find your next step';
    applyHomeFilters();
    return;
  }

  homeView.hidden = true;
  pageView.hidden = false;
  if (tab === 'Jobs') {
    pageView.innerHTML = `<h2>Explore opportunities</h2>${listingMarkup(sortedItems(jobs))}`;
    applyPageFilters();
  } else if (tab === 'Courses') {
    pageView.innerHTML = courseMarkup();
  } else if (tab === 'Saved') {
    const items = [...savedItems].map((id) => itemsById.get(id)).filter(Boolean);
    pageView.innerHTML = `<h2>Saved items</h2>${listingMarkup(items)}`;
  } else if (tab === 'Profile') {
    pageView.innerHTML = `<h2>Your profile</h2>
      <div class="profile-card"><span class="avatar-button">AM</span><div><strong class="profile-name"></strong><small class="profile-location"></small></div></div>
      <div class="profile-menu">
        <button type="button" data-profile-action="details">Personal details <span>›</span></button>
        <button type="button" data-profile-action="skills">Skills and interests <span>›</span></button>
        <button type="button" data-profile-action="notifications">Notifications <span>›</span></button>
        <button type="button" data-profile-action="privacy">Privacy and security <span>›</span></button>
      </div>`;
    pageView.querySelector('.profile-name').textContent = profile.name;
    pageView.querySelector('.profile-location').textContent = `Student · ${profile.location}`;
  }
  topEyebrow.textContent = 'INTERNIO';
  topTitle.textContent = tab;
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
  featuredCard.classList.toggle('hidden', isCourses || !matchesFeaturedCategory || !featured.title.toLowerCase().includes(searchQuery));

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
      resultList.insertAdjacentHTML('afterend', '<div class="saved-empty filter-empty"><div><strong>No matching opportunities</strong><small>Try adjusting your filters.</small></div></div>');
    } else if (visibleCards.length && emptyState) {
      emptyState.remove();
    }
  }
}

function syncSaveButtons() {
  document.querySelectorAll('[data-save-id]').forEach((button) => {
    const saved = savedItems.has(button.dataset.saveId);
    button.classList.toggle('saved', saved);
    button.textContent = saved ? '♥' : '♡';
    button.setAttribute('aria-pressed', String(saved));
  });
}

function toggleSave(id) {
  const item = itemsById.get(id);
  if (!item) return;
  if (savedItems.has(id)) {
    savedItems.delete(id);
    showToast('Removed from your saved list');
  } else {
    savedItems.add(id);
    showToast('Saved to your list');
  }
  syncSaveButtons();
  if (document.querySelector('[data-tab="Saved"]').classList.contains('active')) openPage('Saved');
}

function showModal(title, copy, actionLabel, onAction) {
  let modal = document.querySelector('.detail-modal');
  if (!modal) {
    modal = document.createElement('section');
    modal.className = 'detail-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'detail-modal-title');
    document.querySelector('.phone-screen').appendChild(modal);
  }
  modal.innerHTML = `<button class="modal-close" type="button" aria-label="Close dialog">×</button><h3 id="detail-modal-title"></h3><p class="modal-copy"></p><div class="modal-content"></div><button class="modal-action" type="button"></button><small class="demo-note">Demo only — nothing is submitted or shared.</small>`;
  modal.querySelector('h3').textContent = title;
  modal.querySelector('.modal-copy').textContent = copy;
  modal.querySelector('.modal-action').textContent = actionLabel;
  modal.querySelector('.modal-action').addEventListener('click', () => {
    onAction?.(modal);
    modal.classList.remove('show');
  });
  modal.querySelector('.modal-close').addEventListener('click', () => modal.classList.remove('show'));
  modal.classList.add('show');
  modal.querySelector('.modal-close').focus();
}

function showItem(item) {
  if (!item) return;
  const isCourse = courses.includes(item);
  const isStarted = startedCourses.has(item.id);
  showModal(
    item.title,
    isCourse ? item.description : `${item.company} · ${item.meta}. ${item.description}`,
    isCourse ? (isStarted ? 'Continue course' : 'Start course') : 'Apply in this demo',
    () => {
      if (isCourse) {
        startedCourses.add(item.id);
        if (document.querySelector('[data-tab="Courses"]').classList.contains('active')) openPage('Courses');
      }
      showToast(isCourse ? 'Course started in this demo' : 'Demo application started');
    }
  );
  const modal = document.querySelector('.detail-modal');
  const saveButton = document.createElement('button');
  saveButton.className = 'modal-secondary';
  saveButton.type = 'button';
  saveButton.textContent = savedItems.has(item.id) ? 'Remove from saved' : 'Save for later';
  saveButton.addEventListener('click', () => {
    toggleSave(item.id);
    saveButton.textContent = savedItems.has(item.id) ? 'Remove from saved' : 'Save for later';
  });
  modal.querySelector('.modal-content').appendChild(saveButton);
}

function openFilters() {
  showModal('Filter opportunities', 'Choose what you are looking for and how to sort results.', 'Apply filters', (modal) => {
    activeCategory = modal.querySelector('#filter-category').value;
    sortBy = modal.querySelector('#filter-sort').value;
    document.querySelectorAll('.category').forEach((button) => {
      button.classList.toggle('active', button.dataset.category === activeCategory);
    });
    applyHomeFilters();
    if (!pageView.hidden && document.querySelector('[data-tab="Jobs"]').classList.contains('active')) {
      openPage('Jobs');
    }
    showToast('Filters applied');
  });
  const content = document.querySelector('.detail-modal .modal-content');
  content.innerHTML = `<label class="filter-field">Category
      <select id="filter-category"><option>All</option><option>Internships</option><option>Part-time</option><option>Courses</option></select>
    </label><label class="filter-field">Sort by
      <select id="filter-sort"><option value="recommended">Recommended</option><option value="distance">Nearest first</option><option value="pay">Highest pay</option></select>
    </label><button class="modal-secondary filter-reset" type="button">Reset filters</button>`;
  content.querySelector('#filter-category').value = activeCategory;
  content.querySelector('#filter-sort').value = sortBy;
  content.querySelector('.filter-reset').addEventListener('click', () => {
    content.querySelector('#filter-category').value = 'All';
    content.querySelector('#filter-sort').value = 'recommended';
  });
}

function openProfileAction(action) {
  if (action === 'details') {
    showModal('Personal details', 'Edit the profile shown in this demo.', 'Save details', (modal) => {
      profile.name = modal.querySelector('#profile-name').value.trim() || profile.name;
      profile.location = modal.querySelector('#profile-location').value.trim() || profile.location;
      if (!pageView.hidden) openPage('Profile');
      showToast('Profile updated');
    });
    const content = document.querySelector('.detail-modal .modal-content');
    content.innerHTML = '<label class="filter-field">Name<input id="profile-name" type="text"></label><label class="filter-field">Location<input id="profile-location" type="text"></label>';
    content.querySelector('#profile-name').value = profile.name;
    content.querySelector('#profile-location').value = profile.location;
    return;
  }
  if (action === 'skills') {
    showModal('Skills and interests', 'Choose a few areas you would like to explore.', 'Save interests', (modal) => {
      profile.skills = [...modal.querySelectorAll('input[name="skill"]:checked')].map((input) => input.value);
      showToast('Interests updated');
    });
    const choices = ['Communication', 'Creativity', 'Technology', 'Customer service'];
    const content = document.querySelector('.detail-modal .modal-content');
    content.innerHTML = choices.map((skill) => `<label class="check-field"><input type="checkbox" name="skill" value="${skill}">${skill}</label>`).join('');
    content.querySelectorAll('input').forEach((input) => { input.checked = profile.skills.includes(input.value); });
    return;
  }
  if (action === 'notifications') {
    showModal('Notifications', 'Control whether this demo shows notification reminders.', profile.notifications ? 'Turn off reminders' : 'Turn on reminders', () => {
      profile.notifications = !profile.notifications;
      showToast(profile.notifications ? 'Reminders turned on' : 'Reminders turned off');
    });
    return;
  }
  showModal('Privacy and security', 'Your profile is only stored in this page session. No information is sent to a server.', profile.privateProfile ? 'Make profile visible' : 'Hide profile from employers', () => {
    profile.privateProfile = !profile.privateProfile;
    showToast(profile.privateProfile ? 'Profile hidden in this demo' : 'Profile visible in this demo');
  });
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
  } else if (target.matches('.topbar .avatar-button')) {
    document.querySelector('[data-tab="Profile"]').click();
  } else if (target.matches('.category')) {
    activeCategory = target.dataset.category;
    document.querySelectorAll('.category').forEach((button) => button.classList.toggle('active', button === target));
    applyHomeFilters();
    showToast(activeCategory === 'All' ? 'Showing all opportunities' : `Showing ${activeCategory.toLowerCase()}`);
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

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') document.querySelector('.detail-modal')?.classList.remove('show');
});

syncSaveButtons();
applyHomeFilters();
