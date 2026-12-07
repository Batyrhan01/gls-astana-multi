const wa = m => 'https://wa.me/77754540308?text=' + encodeURIComponent(m);
document.querySelectorAll('a.wa').forEach(a => { if (a.dataset.msg) a.href = wa(a.dataset.msg); a.target = '_blank'; a.rel = 'noopener'; });

const tabs = document.querySelector('.tabs');
if (tabs) {
  const places = JSON.parse(document.getElementById('places').textContent);
  const panel = document.getElementById('panel'), $ = id => document.getElementById(id);
  const show = i => {
    const p = places[i];
    [...tabs.children].forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; });
    $('p-lang').textContent = p.lang; $('p-note').textContent = p.note;
    $('p-title').textContent = p.title; $('p-story').textContent = p.story;
    $('p-btn').href = wa(p.msg);
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
  };
  places.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.role = 'tab'; b.textContent = p.name; b.setAttribute('aria-controls', 'panel');
    b.onclick = () => show(i);
    tabs.append(b);
  });
  tabs.addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const i = ([...tabs.children].indexOf(document.activeElement) + d + places.length) % places.length;
    show(i); tabs.children[i].focus();
  });
  show(0);
}

const form = document.querySelector('form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(form);
  window.open(wa(form.dataset.hello + ' ' + [...f.entries()].filter(([, v]) => v).map(([k, v]) => k + ': ' + v).join(', ') + '.'), '_blank', 'noopener');
});
