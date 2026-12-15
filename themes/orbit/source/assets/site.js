const root = document.documentElement;
const mode = document.querySelector('.mode');
function setMode(dark) {
  root.classList.toggle('dark', dark);
  mode.setAttribute('aria-pressed', dark);
  mode.querySelector('path').setAttribute('d', dark
    ? 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2'
    : 'M21 14A9.5 9.5 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z');
}
try { setMode(localStorage.getItem('mode') === 'dark'); } catch {}
mode.onclick = () => {
  const dark = !root.classList.contains('dark');
  setMode(dark);
  try { localStorage.setItem('mode', dark ? 'dark' : 'light'); } catch {}
};
const menu = document.querySelector('.menu'), nav = document.querySelector('nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });
const language = document.querySelector('.language');
if (language) {
  const base = language.pathname;
  function updateNav() {
    const active = [...document.querySelectorAll('section[id]')].filter(s => s.getBoundingClientRect().top < 145).pop();
    const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 3;
    const hash = bottom ? '#blog' : active ? '#' + active.id : '';
    language.href = base + hash;
    nav.querySelectorAll('a[href^="#"]').forEach(a => {
      if (a.hash===hash) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', updateNav, {passive:true});
  updateNav();
}
const search = document.querySelector('input[type=search]');
if (search) {
  const select = document.querySelector('select');
  function filter() {
    let count=0;
    for(const item of document.querySelectorAll('.entry')) {
      item.hidden = !item.textContent.toLowerCase().includes(search.value.trim().toLowerCase())
        || !!(select?.value && item.querySelector('small').textContent !== select.value);
      if (!item.hidden) count++;
    }
    document.querySelector('#empty').hidden = count > 0;
  }
  search.oninput = filter;
  if (select) select.onchange = filter;
  addEventListener('pageshow', filter);
  filter();
}
