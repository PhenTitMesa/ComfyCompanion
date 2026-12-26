const $ = s => document.querySelector(s);

// Theme
function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  $('#theme').textContent = mode === 'dark' ? '☀️' : '🌙';
  $('#theme').setAttribute('aria-label', `Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`);
  try { localStorage.setItem('theme', mode); } catch {}
}
let saved = 'light';
try { saved = localStorage.getItem('theme') || saved; } catch {}
setTheme(saved);
$('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

// Chat: each character has its own file in data/
let story, current, timer, request = 0;

function show(id) {
  const { face, text, choices } = story[id];
  const line = $('#line'), box = $('#choices'), textbox = $('.textbox');
  clearInterval(timer);
  box.replaceChildren();
  $('.sprite').src = `assets/${current}/${face}.png`;
  let i = 0;
  const finish = () => {
    clearInterval(timer);
    line.textContent = text;
    box.replaceChildren(...choices.map(({ label, next }) => {
      const b = document.createElement('button');
      b.textContent = label;
      b.onclick = () => show(next);
      return b;
    }));
    textbox.onclick = null;
  };
  line.textContent = '';
  textbox.onclick = finish; // tap to skip typing
  timer = setInterval(() => {
    line.textContent = text.slice(0, ++i);
    if (i >= text.length) finish();
  }, 28);
}

async function loadCharacter(card) {
  const { id, name } = card.dataset;
  const ticket = ++request; // ignore slower, older clicks
  clearInterval(timer);
  $('#choices').replaceChildren();
  $('.textbox').onclick = null;
  $('#line').textContent = 'Loading…';
  $('#speaker').textContent = name;
  $('.sprite').src = `assets/${id}/neutral.png`;
  $('.sprite').alt = name;
  try {
    const res = await fetch(`data/${id}.json`);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    if (ticket !== request) return;
    story = data;
    current = id;
    Object.values(story).forEach(n => { new Image().src = `assets/${id}/${n.face}.png`; });
    show('start');
  } catch {
    if (ticket === request) $('#line').textContent = 'Couldn’t load the dialogue. Run the page through a local server, then pick the character again.';
  }
}

const cards = document.querySelectorAll('.card');
cards.forEach(card => card.onclick = () => {
  cards.forEach(c => {
    c.classList.toggle('selected', c === card);
    c.setAttribute('aria-pressed', c === card);
  });
  loadCharacter(card);
  $('#chat').scrollIntoView();
});
loadCharacter($('.card.selected'));

// Navbar: on top at first, floats to the bottom after scrolling
const navbar = $('.navbar');
const placeNav = () => navbar.classList.toggle('floating', window.scrollY > 90);
window.addEventListener('scroll', placeNav, { passive: true });
placeNav();
