// KnowBridge: sample students and front-end interactions
const students = [
  { id: 'maya', name: 'Maya Kapoor', course: 'Visual Communication · Year 3', bio: 'I enjoy turning ideas into simple, useful designs.', offers: ['UI/UX Design', 'Figma', 'Brand Identity'], seeks: ['Frontend Development', 'Photography'], interests: ['Design', 'Startups'], availability: 'Weekends', category: 'Design', initials: 'MK', color: 'rose' },
  { id: 'ishaan', name: 'Ishaan Rao', course: 'Computer Science · Year 3', bio: 'I build small apps and love learning with other people.', offers: ['Python', 'Web Development', 'Data Analysis'], seeks: ['Public Speaking', 'Video Editing'], interests: ['Technology', 'Music'], availability: 'Weekdays', category: 'Technology', initials: 'IR', color: 'blue' },
  { id: 'zoya', name: 'Zoya Ali', course: 'Media Studies · Year 2', bio: 'Storyteller with a camera. Always happy to share what I know.', offers: ['Photography', 'Video Editing', 'Content Writing'], seeks: ['UI/UX Design', 'Spanish'], interests: ['Photography', 'Film', 'Design'], availability: 'Flexible', category: 'Creative', initials: 'ZA', color: 'peach' },
  { id: 'rishi', name: 'Rishi Nair', course: 'Business · Year 2', bio: 'I like making good ideas easier to bring to life.', offers: ['Pitching', 'Business Strategy', 'Excel'], seeks: ['Figma', 'Frontend Development'], interests: ['Startups', 'Design'], availability: 'Weekends', category: 'Business', initials: 'RN', color: 'lilac' },
  { id: 'anika', name: 'Anika Bose', course: 'Psychology · Year 3', bio: 'Interested in wellbeing, research, and thoughtful conversations.', offers: ['Public Speaking', 'Mindfulness', 'Research Methods'], seeks: ['Python', 'Photography'], interests: ['Wellness', 'Reading'], availability: 'Weekdays', category: 'Wellness', initials: 'AB', color: 'yellow' },
  { id: 'dev', name: 'Dev Shah', course: 'Music Production · Year 2', bio: 'Producer by night and curious learner the rest of the time.', offers: ['Music Production', 'Guitar', 'Audio Editing'], seeks: ['Video Editing', 'Brand Identity'], interests: ['Music', 'Film'], availability: 'Flexible', category: 'Creative', initials: 'DS', color: 'mint' }
];
const defaultProfile = {
  name: 'OMANSH ANEJA', course: 'Undergraduate Student',
  bio: 'Curious builder who enjoys design, music, and learning by doing.',
  offers: ['Frontend Development', 'Figma Basics', 'Presentation Design'],
  seeks: ['Photography', 'Public Speaking', 'Python'],
  interests: ['Design', 'Music', 'Startups'], availability: 'Weekends'
};
const STORE = 'knowledge-bridge-demo-v1';
const OLD_STORE = 'synx-skillswap-demo-v1';
const $ = (id) => document.getElementById(id);
const safe = (text) => String(text ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
function validProfile(profile) {
  return profile && typeof profile.name === 'string' && typeof profile.course === 'string' &&
    Array.isArray(profile.offers) && Array.isArray(profile.seeks) &&
    Array.isArray(profile.interests) && typeof profile.availability === 'string';
}
function validRequest(request) {
  return request && typeof request.id === 'string' &&
    ['me', ...students.map((student) => student.id)].includes(request.from) &&
    ['me', ...students.map((student) => student.id)].includes(request.to) &&
    request.from !== request.to && typeof request.learn === 'string' &&
    typeof request.teach === 'string' &&
    ['pending', 'accepted', 'declined', 'cancelled'].includes(request.status) &&
    Number.isFinite(Number(request.createdAt));
}
let saved;
try {
  const raw = localStorage.getItem(STORE) || localStorage.getItem(OLD_STORE);
  saved = raw ? JSON.parse(raw) : null;
} catch {
  saved = null;
}
const state = saved && validProfile(saved.profile) && Array.isArray(saved.requests)
  ? {
      profile: { ...defaultProfile, ...saved.profile },
      favorites: Array.isArray(saved.favorites) ? saved.favorites.filter((id) => students.some((student) => student.id === id)) : [],
      requests: saved.requests.filter(validRequest)
    }
  : { profile: { ...defaultProfile }, favorites: [], requests: [{ id: 'sample-incoming', from: 'maya', to: 'me', learn: 'Photography', teach: 'Figma Basics', note: 'I would love to learn some camera basics. Happy to share Figma tips!', status: 'pending', createdAt: Date.now() - 86400000 }] };
let requestFilter = 'all';
let savedOnly = false;
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(state)); }
  catch { toast('Could not save in this browser.', 'error'); }
}
function toast(message, type = 'success') {
  const item = document.createElement('div');
  item.className = `toast ${type}`;
  item.textContent = message;
  $('toast-region').append(item);
  setTimeout(() => item.remove(), 3200);
}
function person(id) { return id === 'me' ? state.profile : students.find((item) => item.id === id); }
function initials(name) { return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase(); }
function pendingFor(id) { return state.requests.some((item) => item.from === 'me' && item.to === id && item.status === 'pending'); }
function match(student) {
  const normalize = (value) => String(value).trim().toLocaleLowerCase();
  const learn = student.offers.find((skill) => state.profile.seeks.some((want) => normalize(skill) === normalize(want)));
  const teach = student.seeks.find((skill) => state.profile.offers.some((offer) => normalize(skill) === normalize(offer)));
  const shared = student.interests.filter((item) => state.profile.interests.some((mine) => normalize(item) === normalize(mine)));
  const availabilityMatch = student.availability === state.profile.availability ||
    student.availability === 'Flexible' || state.profile.availability === 'Flexible';
  const factors = [
    { name: 'Skill you want to learn', points: learn ? 35 : 0, detail: learn ? `They can teach ${learn}` : 'No direct skill match yet' },
    { name: 'Skill you can share', points: teach ? 35 : 0, detail: teach ? `They want to learn ${teach}` : 'No reciprocal skill match yet' },
    { name: 'Shared interests', points: Math.min(shared.length, 3) * 5, detail: shared.length ? shared.slice(0, 3).join(', ') : 'No shared interests listed' },
    { name: 'Availability', points: availabilityMatch ? 5 : 0, detail: availabilityMatch ? 'Availability overlaps or is flexible' : 'Availability differs' }
  ];
  const score = Math.min(100, 10 + factors.reduce((total, item) => total + item.points, 0));
  const reasons = factors.filter((item) => item.points > 0).map((item) => item.detail);
  return { score, reasons: reasons.slice(0, 3), factors };
}
function renderStats() {
  const accepted = state.requests.filter((item) => item.status === 'accepted').length;
  const pending = state.requests.filter((item) => item.status === 'pending').length;
  $('dashboard-stats').innerHTML = `
    <article class="stat-card"><span class="stat-icon violet">✦</span><div><b>${students.length + 1}</b><small>Campus learners</small></div><span class="stat-note">A growing community</span></article>
    <article class="stat-card"><span class="stat-icon green">⇄</span><div><b>${accepted}</b><small>Active exchanges</small></div><span class="stat-note">Learn together</span></article>
    <article class="stat-card"><span class="stat-icon amber">↗</span><div><b>${pending}</b><small>Open requests</small></div><span class="stat-note">Your next connection</span></article>`;
  $('request-count').textContent = pending;
  $('request-total').textContent = state.requests.length;
  $('accepted-total').textContent = accepted;
}
function renderStudents() {
  const query = $('search-input').value.trim().toLowerCase();
  const category = $('category-filter').value;
  const availability = $('availability-filter').value;
  const sort = $('sort-filter').value;
  const results = students.map((student) => ({ student, match: match(student) })).filter(({ student }) => {
    const text = [student.name, student.course, student.bio, ...student.offers, ...student.seeks, ...student.interests].join(' ').toLowerCase();
    return (!query || text.includes(query)) && (category === 'all' || student.category === category) &&
      (availability === 'all' || student.availability === availability) &&
      (!savedOnly || state.favorites.includes(student.id));
  });
  results.sort((a, b) => sort === 'name' ? a.student.name.localeCompare(b.student.name) :
    sort === 'availability' ? a.student.availability.localeCompare(b.student.availability) : b.match.score - a.match.score);
  $('student-list').innerHTML = results.map(({ student, match }) => `
    <article class="student-card">
      <div class="card-top"><div class="avatar ${student.color}">${student.initials}</div><div class="card-tools">
        <button class="match-badge" data-explain="${student.id}" type="button"><i></i>${match.score}% match</button>
        <button class="save-person ${state.favorites.includes(student.id) ? 'saved' : ''}" data-favorite="${student.id}" type="button" aria-label="Save ${safe(student.name)}">${state.favorites.includes(student.id) ? '★' : '☆'}</button>
      </div></div>
      <h3>${safe(student.name)}</h3><p class="course">${safe(student.course)}</p><p class="bio">${safe(student.bio)}</p>
      <div class="match-reasons"><b>WHY THIS MATCH</b>${match.reasons.map((reason) => `<span><i>✓</i>${safe(reason)}</span>`).join('')}</div>
      <div class="skill-group"><small>CAN TEACH</small><div>${student.offers.map((skill) => `<span class="skill-tag">${safe(skill)}</span>`).join('')}</div></div>
      <div class="skill-group"><small>WANTS TO LEARN</small><div>${student.seeks.map((skill) => `<span class="skill-tag">${safe(skill)}</span>`).join('')}</div></div>
      <footer class="card-footer"><span class="availability">● ${safe(student.availability)}</span><button class="button button-primary button-small" data-request="${student.id}" type="button" ${pendingFor(student.id) ? 'disabled' : ''}>${pendingFor(student.id) ? 'Request sent' : 'Connect ↗'}</button></footer>
    </article>`).join('');
  $('results-count').textContent = `${results.length} student${results.length === 1 ? '' : 's'}`;
  $('no-results').hidden = results.length !== 0;
  $('student-list').hidden = results.length === 0;
}
function renderRequests() {
  const requests = state.requests.filter((item) => requestFilter === 'all' ||
    (requestFilter === 'incoming' && item.to === 'me') || (requestFilter === 'outgoing' && item.from === 'me'));
  $('request-list').innerHTML = requests.map((item) => {
    const incoming = item.to === 'me';
    const other = person(incoming ? item.from : item.to);
    const actions = item.status === 'pending'
      ? incoming
        ? `<button class="button button-primary" data-action="accept" data-id="${item.id}">Accept</button><button class="button button-light" data-action="decline" data-id="${item.id}">Decline</button>`
        : `<button class="button button-light" data-action="cancel" data-id="${item.id}">Cancel request</button>`
      : '';
    return `<article class="request-card"><div class="avatar ${other?.color || 'mint'}">${initials(other?.name || 'Student')}</div><div class="request-person"><b>${safe(other?.name || 'Student')}</b><small>${incoming ? 'Incoming' : 'Outgoing'} · Learn: ${safe(item.learn)} · Share: ${safe(item.teach)}</small>${item.note ? `<small>“${safe(item.note)}”</small>` : ''}</div><span class="request-status ${item.status}">${item.status[0].toUpperCase() + item.status.slice(1)}</span><div class="request-actions">${actions}</div></article>`;
  }).join('');
  $('requests-empty').hidden = requests.length !== 0;
  $('request-list').hidden = requests.length === 0;
}
function profileStrength() {
  const profile = state.profile;
  const checks = [profile.name, profile.course, profile.bio, profile.offers.length, profile.seeks.length, profile.interests.length];
  return Math.round(checks.filter(Boolean).length / checks.length * 100);
}
function renderProfile() {
  const p = state.profile;
  const initialsText = initials(p.name);
  $('nav-name').textContent = p.name;
  $('user-initials').textContent = initialsText;
  $('profile-name').textContent = p.name;
  $('profile-initials').textContent = initialsText;
  $('edit-name').value = p.name;
  $('edit-course').value = p.course;
  $('edit-bio').value = p.bio || '';
  $('edit-offers').value = p.offers.join(', ');
  $('edit-seeks').value = p.seeks.join(', ');
  $('edit-interests').value = p.interests.join(', ');
  $('edit-availability').value = p.availability;
  const strength = profileStrength();
  $('completion-label').textContent = `${strength}% complete`;
  $('profile-progress').style.width = `${strength}%`;
}
function renderApp() { renderStats(); renderStudents(); renderRequests(); renderProfile(); }
function showView(name, updateHistory = true) {
  document.querySelectorAll('.page-view').forEach((page) => {
    const active = page.id === `view-${name}`;
    page.classList.toggle('active', active);
    if (active) page.setAttribute('aria-current', 'page');
    else page.removeAttribute('aria-current');
  });
  document.querySelectorAll('.nav-link').forEach((button) => {
    const active = button.dataset.view === name;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  $('breadcrumb-view').textContent = name[0].toUpperCase() + name.slice(1);
  if (updateHistory && location.hash !== `#${name}`) history.pushState({ view: name }, '', `#${name}`);
  document.querySelector(`#view-${name}`)?.setAttribute('aria-current', 'page');
}
function clearErrors(form) {
  form.querySelectorAll('.field').forEach((field) => {
    field.classList.remove('invalid');
    const error = field.querySelector('.field-error');
    if (error) error.textContent = '';
  });
}
function showError(input, message) {
  const field = input.closest('.field');
  field.classList.add('invalid');
  field.querySelector('.field-error').textContent = message;
}
function splitSkills(text) {
  const unique = new Map();
  text.split(',').map((item) => item.trim().replace(/\s+/g, ' ')).filter(Boolean).forEach((item) => {
    const key = item.toLocaleLowerCase();
    if (!unique.has(key) && item.length <= 40) unique.set(key, item);
  });
  return [...unique.values()].slice(0, 8);
}
function openRequest(id) {
  const student = students.find((item) => item.id === id);
  $('request-target').value = id;
  $('dialog-person').textContent = `${student.name} · ${match(student).score}% match`;
  $('learn-skill').innerHTML = student.offers.map((item) => `<option>${safe(item)}</option>`).join('');
  $('offer-skill').innerHTML = state.profile.offers.map((item) => `<option>${safe(item)}</option>`).join('');
  $('request-note').value = '';
  clearErrors($('request-form'));
  $('request-dialog').showModal();
}
function explainMatch(id) {
  const student = students.find((item) => item.id === id);
  const result = match(student);
  $('match-dialog-title').textContent = `Why ${student.name} is a ${result.score}% match`;
  $('match-explanation').innerHTML = `<div class="score-summary"><strong>${result.score}%</strong><span>match score</span></div><p class="score-note">This transparent rule-based score rewards complementary skills, shared interests, and compatible availability. It is not an AI prediction.</p><div class="factor-list">${result.factors.map((item) => `<div class="factor-row"><span><b>${safe(item.name)}</b><small>${safe(item.detail)}</small></span><strong>+${item.points}</strong></div>`).join('')}</div><p class="score-total">Base score <b>10</b> · Maximum score <b>100</b></p>`;
  $('match-dialog').showModal();
}
function resetFilters() {
  $('search-input').value = '';
  $('category-filter').value = $('availability-filter').value = 'all';
  $('sort-filter').value = 'match';
  savedOnly = false;
  $('favorites-toggle').textContent = '☆ Saved only';
  $('favorites-toggle').setAttribute('aria-pressed', 'false');
  $('favorites-toggle').classList.remove('active');
  renderStudents();
}
$('search-form').addEventListener('submit', (event) => { event.preventDefault(); renderStudents(); });
$('category-filter').addEventListener('change', renderStudents);
$('availability-filter').addEventListener('change', renderStudents);
$('sort-filter').addEventListener('change', renderStudents);
$('clear-filters').addEventListener('click', resetFilters);
$('empty-clear').addEventListener('click', resetFilters);
$('favorites-toggle').addEventListener('click', (event) => {
  savedOnly = !savedOnly;
  event.currentTarget.textContent = savedOnly ? '★ Showing saved' : '☆ Saved only';
  event.currentTarget.setAttribute('aria-pressed', String(savedOnly));
  event.currentTarget.classList.toggle('active', savedOnly);
  renderStudents();
});
$('student-list').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.favorite) {
    const id = button.dataset.favorite;
    state.favorites = state.favorites.includes(id) ? state.favorites.filter((item) => item !== id) : [...state.favorites, id];
    save(); renderStudents();
  } else if (button.dataset.explain) explainMatch(button.dataset.explain);
  else if (button.dataset.request && !button.disabled) openRequest(button.dataset.request);
});
$('find-match').addEventListener('click', () => {
  savedOnly = false;
  $('favorites-toggle').textContent = '☆ Saved only';
  $('favorites-toggle').setAttribute('aria-pressed', 'false');
  $('favorites-toggle').classList.remove('active');
  $('search-input').value = '';
  $('category-filter').value = 'all';
  $('availability-filter').value = 'all';
  $('sort-filter').value = 'match';
  renderStudents();
  $('student-list').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('close-request').addEventListener('click', () => $('request-dialog').close());
$('request-dialog').addEventListener('click', (event) => { if (event.target === $('request-dialog')) $('request-dialog').close(); });
$('close-match').addEventListener('click', () => $('match-dialog').close());
$('match-dialog').addEventListener('click', (event) => { if (event.target === $('match-dialog')) $('match-dialog').close(); });
$('request-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  clearErrors(form);
  if (!$('learn-skill').value) return showError($('learn-skill'), 'Choose a skill to learn.');
  if (!$('offer-skill').value) return showError($('offer-skill'), 'Choose knowledge to share.');
  const to = $('request-target').value;
  if (!students.some((student) => student.id === to)) return toast('That student could not be found. Please try again.', 'error');
  if (state.requests.some((item) => item.from === 'me' && item.to === to && item.status === 'pending')) return toast('You already have a pending request with this student.', 'error');
  if (state.requests.some((item) => item.from === to && item.to === 'me' && item.status === 'pending')) return toast('This student has already sent you a pending request. Please respond to it first.', 'error');
  if (!$('learn-skill').value || !$('offer-skill').value) return toast('Please choose both skills before sending.', 'error');
  state.requests.push({ id: `request-${Date.now()}`, from: 'me', to, learn: $('learn-skill').value, teach: $('offer-skill').value, note: $('request-note').value.trim(), status: 'pending', createdAt: Date.now() });
  save(); $('request-dialog').close(); renderApp(); toast('Your knowledge exchange request has been sent.');
});
$('request-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  const request = state.requests.find((item) => item.id === button?.dataset.id);
  if (!request || request.status !== 'pending') return;
  const action = button.dataset.action;
  if (!['accept', 'decline', 'cancel'].includes(action)) return;
  if (action === 'cancel' && !confirm('Cancel this knowledge exchange request?')) return;
  request.status = { accept: 'accepted', decline: 'declined', cancel: 'cancelled' }[action];
  save(); renderApp(); toast(`Request ${request.status}.`);
});
document.querySelectorAll('[data-request-filter]').forEach((button) => button.addEventListener('click', () => {
  requestFilter = button.dataset.requestFilter;
  document.querySelectorAll('[data-request-filter]').forEach((tab) => tab.classList.toggle('active', tab === button));
  renderRequests();
}));
$('profile-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  clearErrors(form);
  const fields = [['edit-name', 'Add your name.'], ['edit-course', 'Add your course.'], ['edit-offers', 'Add a skill you can share.'], ['edit-seeks', 'Add a skill you want to learn.']];
  for (const [id, message] of fields) {
    if (!$(id).value.trim()) return showError($(id), message);
  }
  if ($('edit-name').value.trim().length < 2) return showError($('edit-name'), 'Name should have at least 2 characters.');
  if (!splitSkills($('edit-offers').value).length) return showError($('edit-offers'), 'Add at least one skill.');
  if (!splitSkills($('edit-seeks').value).length) return showError($('edit-seeks'), 'Add at least one skill.');
  const itemCount = (value) => value.split(',').map((item) => item.trim()).filter(Boolean).length;
  if (itemCount($('edit-offers').value) > 8 || itemCount($('edit-seeks').value) > 8 || itemCount($('edit-interests').value) > 8) {
    return toast('You can enter up to 8 items in each list.', 'error');
  }
  if ($('edit-name').value.trim().length > 48) return showError($('edit-name'), 'Name must be 48 characters or fewer.');
  Object.assign(state.profile, {
    name: $('edit-name').value.trim(), course: $('edit-course').value.trim(), bio: $('edit-bio').value.trim(),
    offers: splitSkills($('edit-offers').value), seeks: splitSkills($('edit-seeks').value),
    interests: splitSkills($('edit-interests').value), availability: $('edit-availability').value
  });
  save(); renderApp(); toast('Your profile has been saved in this browser.');
});
document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => showView(button.dataset.view)));
$('reset-demo').addEventListener('click', () => {
  if (!confirm('Reset this browser demo to the original sample data?')) return;
  localStorage.removeItem(STORE); localStorage.removeItem(OLD_STORE); location.reload();
});
window.addEventListener('popstate', () => {
  const nextView = location.hash.slice(1);
  showView(['discover', 'requests', 'profile'].includes(nextView) ? nextView : 'discover', false);
});
const view = location.hash.slice(1);
if (['discover', 'requests', 'profile'].includes(view)) showView(view);
renderApp();
