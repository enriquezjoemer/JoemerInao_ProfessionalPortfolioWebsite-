/* CONFIG: edit this object to update the whole portfolio */
const CONFIG = {
  tech: [
    { name: 'HTML', icon: 'html5/html5-original' }, { name: 'CSS', icon: 'css3/css3-original' },
    { name: 'JavaScript', icon: 'javascript/javascript-original' }, { name: 'Git', icon: 'git/git-original' },
    { name: 'GitHub', icon: 'github/github-original', inv: true }, { name: 'React', icon: 'react/react-original' },
    { name: 'TypeScript', icon: 'typescript/typescript-original' }, { name: 'Python', icon: 'python/python-original' },
    { name: 'Django', icon: 'django/django-plain', inv: true }, { name: 'PHP', icon: 'php/php-original' },
    { name: 'Laravel', icon: 'laravel/laravel-original' }, { name: 'MySQL', icon: 'mysql/mysql-original' },
    { name: 'PostgreSQL', icon: 'postgresql/postgresql-original' }, { name: 'Bootstrap', icon: 'bootstrap/bootstrap-original' },
    { name: 'VS Code', icon: 'vscode/vscode-original' }, { name: 'Vercel', icon: 'vercel/vercel-original', inv: true },
    { name: 'Netlify', icon: 'netlify/netlify-original' }
  ],
  education: [
    { level: 'College', school: 'Negros Oriental State University - Bayawan-Santa Catalina Campus', detail: 'Bachelor of Science in Computer Science - cGPA: 1.72', years: '2019 - 2022' },
    { level: 'Senior High School', school: 'Miguel L. Daclan National High School', detail: 'Academic / GAS', years: '2017 - 2018' },
    { level: 'Junior High School', school: 'CNHS - Vicente Z. Badon Campus', detail: '1st Honorable Mention', years: '2013 - 2016' },
    { level: 'Elementary', school: 'Arcadio L. Vergara Elem. School', detail: 'Awarded in recognition of diligence, perseverance, and a consistent commitment to school responsibilities', years: '2009 - 2012' }
  ],
  educationHighlights: ['Computer science foundation', 'Hands-on full-stack projects', 'Self-directed learner', 'Strong problem solving', 'Team collaboration', 'Clear communication'],
  hobbies: [
    { title: 'Building side projects', text: 'Turning small ideas into working apps to practice new tools.' },
    { title: 'Gaming', text: 'Strategy and co-op games that sharpen teamwork and planning.' },
    { title: 'Music', text: 'My go-to focus fuel during long coding sessions.' },
    { title: 'Reading tech', text: 'Docs, blogs and tutorials that keep me current.' },
    { title: 'Badminton', text: 'Staying active and learning to work in a team.' },
    { title: 'Photography', text: 'Training my eye for layout, light and detail.' }
  ],
  skills: [
    { group: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Bootstrap'] },
    { group: 'Backend', items: ['Python', 'Django', 'PHP', 'Laravel'] },
    { group: 'Databases', items: ['MySQL', 'PostgreSQL'] },
    { group: 'Tools and deployment', items: ['Git and GitHub', 'VS Code', 'Vercel', 'Netlify'] }
  ],
  projects: [
    { title: 'Portfolio Website', image: 'assets/projects/portfoliowebsite.png', text: 'A web development portfolio showcasing my technical skills, projects and qualifications for prospective employers and clients.', tags: ['HTML', 'CSS', 'JavaScript'], live: 'https://enriquezjoemer.github.io/JoemerInao_ProfessionalPortfolioWebsite-/', code: 'https://github.com/enriquezjoemer/Joemer-Inao-Portfolio', g: 'linear-gradient(135deg,#4f5dff,#10b5a0)' },
    { title: 'TaskFlow Manager', text: 'Describe what you built and what you learned while making it.', tags: ['React', 'TypeScript'], live: '', code: '', g: 'linear-gradient(135deg,#c455ff,#4f5dff)' },
    { title: 'SpendWise Tracker', text: 'Add a full-stack project here, even a simple one. Finished work counts.', tags: ['Laravel', 'MySQL'], live: '', code: '', g: 'linear-gradient(135deg,#ff7a59,#c455ff)' }
  ],
  contact: { email: 'joemerinao024@gmail.com', location: 'Brgy. Sangke, Hinoba-an, Negros Occidental, Philippines', github: 'https://github.com/enriquezjoemer', linkedin: 'https://linkedin.com/in/joemer-inao-348a303b6' }
};

const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const root = document.documentElement;
root.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const P = {arrow:'M5 12h14M13 6l6 6-6 6',download:'M12 4v11M7 11l5 5 5-5M5 20h14',send:'M22 2 11 13M22 2l-7 20-4-9-9-4z',up:'M12 19V5M5 12l7-7 7 7',code:'M16 18l6-6-6-6M8 6l-6 6 6 6',user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',cap:'M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5',mail:'M3 5h18v14H3zM3 7l9 6 9-6',sun:'M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',layers:'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',server:'M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01',db:'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',cloud:'M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z',ext:'M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',game:'M6 12h4M8 10v4M15 13h.01M18 11h.01M17.3 5H6.7a4 4 0 0 0-3.9 3.1l-1.5 7A3 3 0 0 0 4.2 19c.9 0 1.7-.5 2.1-1.2L7.4 16h9.2l1.1 1.8c.4.7 1.2 1.2 2.1 1.2a3 3 0 0 0 2.9-3.9l-1.5-7A4 4 0 0 0 17.3 5z',music:'M9 18V5l12-2v13M3 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0M15 16a3 3 0 1 0 6 0 3 3 0 1 0-6 0',book:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',pulse:'M22 12h-4l-3 9L9 3l-3 9H2',cam:'M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0'};
const ico = n => `<svg class="ico i-${n}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const fill = () => $$('i[data-ico]').forEach(i => { i.outerHTML = ico(i.dataset.ico); });
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const safe = fn => { try { fn(); } catch (e) { /* storage may be blocked */ } };

fill();
$('.theme-ico').innerHTML = ico('sun') + ico('moon');
/* Theme */
$('#theme-toggle').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next; safe(() => localStorage.setItem('theme', next));
});

/* Mobile menu */
const menuBtn = $('#menu-toggle'), nav = $('#nav');
const setMenu = open => { nav.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); menuBtn.firstElementChild.textContent = open ? '✕' : '☰'; };
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
$('#year').textContent = new Date().getFullYear();

/* Featured project = first project; numbered list = skill groups */
const feat = CONFIG.projects[0], c = CONFIG.contact;
$('#feat-title').textContent = feat.title;
$('#feat-text').textContent = feat.text;
const done = CONFIG.projects.filter(p => p.live || p.code).length;
$('#segs').innerHTML = CONFIG.projects.map((p, i) => `<i class="${i < done ? 'on' : ''}" style="--k:${i}"></i>`).join('');
$('#seg-label').textContent = `${done} of ${CONFIG.projects.length} projects published`;
$('#feat-links').innerHTML = (feat.live ? `<a href="${esc(feat.live)}">See the project &rarr;</a>` : '') + (feat.code ? `<a href="${esc(feat.code)}">View source &rarr;</a>` : '');
$('#skill-grid').innerHTML = CONFIG.skills.map((g, i) => `<li><b>${i + 1}</b><span><span class="t">${ico(['layers','server','db','cloud'][i % 4])}${esc(g.group)}</span><small>${g.items.map(esc).join(', ')}</small></span></li>`).join('');

/* Selected projects */
$('#project-grid').innerHTML = CONFIG.projects.map(p => {
  const href = p.live || p.code;
  const inner = `<div class="thumb" style="--g:${p.g}">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.remove()">` : esc(p.title[0])}${href ? `<span class="go">${ico('ext')}</span>` : ''}</div><p class="meta">${p.tags.map(esc).join(', ')}</p><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>`;
  return href ? `<a class="card" href="${esc(href)}">${inner}</a>` : `<div class="card">${inner}</div>`;
}).join('');

/* About, education */
const techItems = CONFIG.tech.map(t => `<span><img class="${t.inv ? 'inv' : ''}" src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${t.icon}.svg" alt="" width="26" height="26">${esc(t.name)}</span>`).join('');
$('#marquee').innerHTML = techItems + `<span class="dup" aria-hidden="true" style="display:contents">${techItems}</span>`;
$('#tools').innerHTML = CONFIG.tech.map(t => `<li><img class="${t.inv ? 'inv' : ''}" src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${t.icon}.svg" alt="" width="16" height="16" loading="lazy">${esc(t.name)}</li>`).join('');
$('#hobby-grid').innerHTML = CONFIG.hobbies.map((h, i) => `<li><span class="hob">${ico(['code','game','music','book','pulse','cam'][i % 6])}</span><div><h4>${esc(h.title)}</h4><p>${esc(h.text)}</p></div></li>`).join('');
$('#edu-list').innerHTML = CONFIG.education.map(e => `<li><span class="when">${esc(e.years)}</span><div><h4>${esc(e.school)}</h4><p>${esc(e.level)}. ${esc(e.detail)}</p></div></li>`).join('');
$('#edu-highlights').innerHTML = CONFIG.educationHighlights.map(h => `<li>${esc(h)}</li>`).join('');

/* Footer icons */
const ic = {
  mail: 'M2 5h20v14H2V5zm2 2v.5l8 5.5 8-5.5V7H4zm16 3.4-8 5.5-8-5.5V17h16v-6.6z',
  github: 'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.300.7-1.600-2.700-.3-5.500-1.300-5.500-5.900 0-1.300.5-2.400 1.200-3.200-.1-.3-.5-1.500.1-3.200 0 0 1-.3 3.300 1.200a11.500 11.500 0 0 1 6 0c2.300-1.500 3.300-1.200 3.300-1.200.7 1.700.2 2.900.1 3.200.8.800 1.200 1.900 1.200 3.200 0 4.600-2.800 5.600-5.500 5.900.4.400.8 1.100.8 2.200v3.300c0 .3.2.7.8.6A12 12 0 0 0 12 .3',
  linkedin: 'M4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM2.500 8.500h3V21h-3V8.500zm5.500 0h2.900v1.700c.5-.9 1.700-2 3.600-2 3.500 0 4.100 2.300 4.100 5.300V21h-3v-6.700c0-1.600 0-3.300-2-3.300s-2.600 1.400-2.600 3.200V21H8V8.500z'
};
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
$('#contact-info').innerHTML = [['Email', 'mailto:' + c.email, ic.mail], ['GitHub', c.github, ic.github], ['LinkedIn', c.linkedin, ic.linkedin]]
  .map(([l, h, d]) => `<li><a href="${esc(h)}" aria-label="${l}">${svg(d)}</a></li>`).join('');

/* Nav highlight */
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('.nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

/* Diploma lightbox */
const lb = $('#lightbox');
$('#diploma-btn').addEventListener('click', () => { $('#lb-img').src = 'assets/diploma/joemer-inao-diploma.jpg'; lb.showModal(); });
$('#lb-close').addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

/* Contact form: validate, then open the visitor's email app */
const form = $('#contact-form'), status = $('#form-status');
const rules = {
  name: v => v.trim().length >= 2 || 'Enter your name.',
  email: v => /^\S+@\S+\.\S+$/.test(v) || 'Enter a valid email address.',
  message: v => v.trim().length >= 10 || 'Write at least 10 characters.'
};
form.addEventListener('submit', e => {
  e.preventDefault(); let ok = true;
  for (const [f, check] of Object.entries(rules)) {
    const input = form.elements[f], res = check(input.value);
    $('#' + f + '-error').textContent = res === true ? '' : res;
    input.setAttribute('aria-invalid', res !== true); if (res !== true) ok = false;
  }
  if (!ok) { status.textContent = ''; return; }
  const d = new FormData(form);
  location.href = `mailto:${c.email}?subject=${encodeURIComponent('Portfolio message from ' + d.get('name'))}&body=${encodeURIComponent(d.get('message') + '\n\nReply to: ' + d.get('email'))}`;
  status.textContent = 'Opening your email app. To receive messages directly, connect a service like Formspree.';
  form.reset();
});

/* Motion: hero stagger, scroll reveals, progress bar, back-to-top */
$$('.hero-copy > *').forEach((el, n) => el.style.setProperty('--n', n));
$$('.featured > *, .numlist li, .block > h2, .card, .narrow > p, .tools, .hobbies li, .timeline li, .chips, .band-in').forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--i', el.matches('.numlist li, .card, .hobbies li, .timeline li') ? [...el.parentNode.children].indexOf(el) % 4 : 0); });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));
const bar = $('#progress'), hdr = $('.header'), topBtn = $('#top-btn');
addEventListener('scroll', () => {
  const max = root.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  hdr.classList.toggle('scrolled', scrollY > 10);
  topBtn.classList.toggle('show', scrollY > 700);
}, { passive: true });
topBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

/* Themed cursor (fine pointers only): dot + ring that morphs into a label over interactive elements */
if (matchMedia('(pointer: fine)').matches && !reduced) {
  root.classList.add('has-cursor');
  const dot = document.createElement('div'), ring = document.createElement('div'), lab = document.createElement('span');
  dot.className = 'cur-dot'; ring.className = 'cur-ring'; ring.append(lab); dot.setAttribute('aria-hidden', 'true'); ring.setAttribute('aria-hidden', 'true');
  document.body.append(dot, ring);
  let mx = 0, my = 0, rx = 0, ry = 0;
  const labelFor = t => {
    if (t.closest('[data-cursor]')) return t.closest('[data-cursor]').dataset.cursor;
    if (t.closest('#diploma-btn')) return 'Zoom';
    if (t.closest('#theme-toggle')) return 'Theme';
    if (t.closest('#top-btn')) return 'Top';
    if (t.closest('.card')) return 'View';
    if (t.closest('.icons a')) return t.closest('a').getAttribute('aria-label');
    if (t.closest('[download]')) return 'Download';
    if (t.closest('button[type=submit]')) return 'Send';
    if (t.closest('.nav a')) return 'Go';
    if (t.closest('a[href^="#"]')) return 'Go';
    if (t.closest('a')) return 'Open';
    if (t.closest('button,label')) return 'Click';
    return '';
  };
  addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY; root.classList.add('cur-on');
    dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
  }, { passive: true });
  (function loop() { rx += (mx - rx) * .2; ry += (my - ry) * .2; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; requestAnimationFrame(loop); })();
  document.addEventListener('pointerover', e => {
    const t = e.target;
    const isText = !!t.closest('input,textarea');
    ring.classList.toggle('text', isText); dot.classList.toggle('hide', isText);
    const l = isText ? '' : labelFor(t);
    ring.classList.toggle('label', !!l);
    if (l) { lab.textContent = l; ring.style.setProperty('--w', (lab.scrollWidth + 30) + 'px'); }
    dot.classList.toggle('hide', isText || !!l);
  });
  document.addEventListener('pointerleave', () => root.classList.remove('cur-on'));
  addEventListener('pointerdown', () => ring.classList.add('down'));
  addEventListener('pointerup', () => ring.classList.remove('down'));
}

/* Hero: chips drift gently with the pointer */
const heroEl = $('.hero');
if (heroEl && !reduced && matchMedia('(pointer: fine)').matches) {
  heroEl.addEventListener('pointermove', e => {
    const r = heroEl.getBoundingClientRect();
    heroEl.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5).toFixed(3));
    heroEl.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5).toFixed(3));
  });
}
