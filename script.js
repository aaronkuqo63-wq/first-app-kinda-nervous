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

const listings = [
  { title: 'Retail Assistant', company: 'Common & Co', meta: '2 km away · 12 hrs/week', tags: ['Part-time', '£12/hr'] },
  { title: 'Junior Design Intern', company: 'Atelier Labs', meta: 'Remote · Flexible hours', tags: ['Internship', 'Entry-level'] },
  { title: 'Cafe Team Member', company: 'Sunday Coffee', meta: '1.4 km away · Weekend shifts', tags: ['Part-time', '£11/hr'] },
  { title: 'Social Media Assistant', company: 'Bright Kind', meta: 'Hybrid · 10 hrs/week', tags: ['Internship', 'Creative'] }
];

const savedItems = new Set();

const courses = [
  { title: 'Build Better Presentations', level: 'Beginner · 4 weeks', art: '01' },
  { title: 'Intro to Digital Marketing', level: 'Beginner · 3 weeks', art: '02' },
  { title: 'CV and Interview Skills', level: 'Beginner · 2 weeks', art: '03' },
  { title: 'Workplace Communication', level: 'Beginner · 5 hours', art: '04' }
];

function listingMarkup(items) {
  return `<div class="search-results">${items.map((item) => `
    <article class="listing-card">
      <button class="save-button" aria-label="Save ${item.title}">♡</button>
      <h3>${item.title}</h3>
      <p>${item.company}<br>${item.meta}</p>
      <div class="tags">${item.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
    </article>`).join('')}</div>`;
}

const pages = {
  Jobs: `<h2>Explore opportunities</h2>${listingMarkup(listings)}`,
  Courses: `<h2>Learn new skills</h2><div class="course-grid">${courses.map((course) => `
    <article class="course-tile"><div class="tile-art">${course.art}</div><strong>${course.title}</strong><small>${course.level}</small></article>`).join('')}</div>`,
  Saved: '',
  Profile: `<h2>Your profile</h2><div class="profile-card"><span class="avatar-button">AM</span><div><strong>Alex Morgan</strong><small>Student · London</small></div></div><div class="profile-menu"><button>Personal details <span>›</span></button><button>Skills and interests <span>›</span></button><button>Notifications <span>›</span></button><button>Privacy and security <span>›</span></button></div>`
};

function openPage(tab) {
  if (tab === 'Home') {
    homeView.hidden = false;
    pageView.hidden = true;
    topEyebrow.textContent = 'WELCOME BACK';
    topTitle.textContent = 'Find your next step';
    return;
  }
  homeView.hidden = true;
  pageView.hidden = false;
  if (tab === 'Saved') {
    const items = [...savedItems].map((title) => ({ title, company: 'Internio', meta: 'Saved opportunity', tags: ['Saved'] }));
    pageView.innerHTML = `<h2>Saved items</h2>${items.length ? listingMarkup(items) : '<div class="saved-empty"><div><strong>Your list is empty</strong><small>Save jobs and courses to find them here.</small></div></div>'}`;
  } else {
    pageView.innerHTML = pages[tab] || '';
  }
  topEyebrow.textContent = 'INTERNIO';
  topTitle.textContent = tab;
  bindDynamicButtons();
}

function bindDynamicButtons() {
  pageView.querySelectorAll('.save-button').forEach((button) => {
    button.addEventListener('click', () => toggleSave(button));
  });
  pageView.querySelectorAll('.course-tile').forEach((tile) => {
    tile.addEventListener('click', () => showToast(`${tile.querySelector('strong').textContent} selected`));
  });
  pageView.querySelectorAll('.profile-menu button').forEach((button) => {
    button.addEventListener('click', () => showToast(`${button.childNodes[0].textContent.trim()} selected`));
  });
}

function toggleSave(button) {
  button.classList.toggle('saved');
  const isSaved = button.classList.contains('saved');
  button.textContent = isSaved ? '♥' : '♡';
  const title = button.closest('article')?.querySelector('h3')?.textContent || 'Digital Marketing Intern';
  if (isSaved) savedItems.add(title);
  else savedItems.delete(title);
  showToast(isSaved ? 'Saved to your list' : 'Removed from saved');
}

document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', () => {
    const tab = item.dataset.tab;
    if (item.classList.contains('scan-button')) {
      item.animate([{ transform: 'scale(1)' }, { transform: 'scale(.88)' }, { transform: 'scale(1)' }], { duration: 260 });
      document.querySelectorAll('.nav-item').forEach((nav) => nav.classList.remove('active'));
      item.classList.add('active');
      openPage('Courses');
      return;
    }
    document.querySelectorAll('.nav-item').forEach((nav) => nav.classList.remove('active'));
    item.classList.add('active');
    openPage(tab);
  });
});

document.querySelectorAll('.save-button').forEach((button) => button.addEventListener('click', () => toggleSave(button)));
document.querySelectorAll('.category').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('.category').forEach((category) => category.classList.remove('active'));
  button.classList.add('active');
  const category = button.dataset.category;
  document.querySelectorAll('.opportunity-item').forEach((item) => {
    item.classList.toggle('hidden', category !== 'All' && item.dataset.category !== category);
  });
  showToast(category === 'All' ? 'Showing all opportunities' : `${category} selected`);
}));

document.querySelector('#filterButton').addEventListener('click', () => showToast('Filters opened'));
document.querySelector('#searchInput').addEventListener('input', (event) => {
  const query = event.target.value.trim().toLowerCase();
  document.querySelectorAll('.opportunity-item').forEach((item) => {
    item.classList.toggle('hidden', query !== '' && !item.textContent.toLowerCase().includes(query));
  });
});
document.querySelector('#seeJobs').addEventListener('click', () => document.querySelector('[data-tab="Jobs"]').click());
document.querySelector('#seeCourses').addEventListener('click', () => document.querySelector('[data-tab="Courses"]').click());
document.querySelector('.view-job').addEventListener('click', () => showModal('Digital Marketing Intern', 'Create social content, support campaign ideas, and learn directly from North Studio’s marketing team. No previous experience required.'));
document.querySelector('.course-save').addEventListener('click', () => showToast('Course added to your learning list'));
document.querySelector('.avatar-button').addEventListener('click', () => document.querySelector('[data-tab="Profile"]').click());

function showModal(title, copy) {
  let modal = document.querySelector('.detail-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.className = 'detail-modal';
    document.querySelector('.phone-screen').appendChild(modal);
  }
  modal.innerHTML = `<h3>${title}</h3><p>${copy}</p><button>Apply without experience</button>`;
  modal.classList.add('show');
  modal.querySelector('button').addEventListener('click', () => {
    modal.classList.remove('show');
    showToast('Application started');
  });
}
