/* CONFIG: edit this object to update the whole portfolio */
const CONFIG = {
  tech: [
    { name: 'HTML', icon: 'html5/html5-original' }, { name: 'CSS', icon: 'css3/css3-original' },
    { name: 'JavaScript', icon: 'javascript/javascript-original' }, { name: 'Git', icon: 'git/git-original' },
    { name: 'GitHub', icon: 'github/github-original', inv: true }, { name: 'React', icon: 'react/react-original' },
    { name: 'TypeScript', icon: 'typescript/typescript-original' }, { name: 'Python', icon: 'python/python-original' },
    { name: 'Node.js', icon: 'nodejs/nodejs-original' }, { name: 'Express', icon: 'express/express-original', inv: true },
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
    { group: 'Backend', items: ['Node.js', 'Express', 'Python', 'Django', 'PHP', 'Laravel'] },
    { group: 'Databases', items: ['MySQL', 'PostgreSQL'] },
    { group: 'AI tools and APIs', items: ['OpenAI API', 'Gemini API', 'Claude API', 'GitHub Copilot', 'Vercel AI SDK'] },
    { group: 'Tools and deployment', items: ['Git and GitHub', 'VS Code', 'Vercel', 'Netlify'] }
  ],
  // Local business projects. Fill in the details below when you finish a real project,
  // and get the owner's permission before publishing names, address, photos or their words.
  // Photos go in assets/projects/local-business/.
  businessBriefs: [
    { businessName: '', ownerName: '', address: '', testimonial: '', businessPhoto: '', ownerPhoto: '',
      image: '', live: '', code: '', business: 'Sari-sari store', status: 'Ongoing', tags: ["JavaScript", "MySQL"], icon: "code", software: 'Stock and Sales Tracker',
      problem: 'Handwritten sales and stock records make it hard to spot low inventory.',
      solution: 'A simple sales log updates stock levels and flags items for reorder.' },
    { businessName: '', ownerName: '', address: '', testimonial: '', businessPhoto: '', ownerPhoto: '',
      image: '', live: '', code: '', business: 'Laundry shop', status: 'Ongoing', tags: ["React", "Node.js"], icon: "layers", software: 'Laundry Order Desk',
      problem: 'Staff track customer orders on paper and may miss pickup updates.',
      solution: 'A shared order board records items, status, and pickup dates.' },
    { businessName: '', ownerName: '', address: '', testimonial: '', businessPhoto: '', ownerPhoto: '',
      image: '', live: '', code: '', business: 'Food kitchen', status: 'Ongoing', tags: ["JavaScript", "PHP"], icon: "layers", software: 'Order Management Dashboard',
      problem: 'Orders from different channels are difficult to reconcile at closing time.',
      solution: 'A central order register groups orders by status and summarizes daily sales.' },
    { businessName: '', ownerName: '', address: '', testimonial: '', businessPhoto: '', ownerPhoto: '',
      image: '', live: '', code: '', business: 'Water refilling station', status: 'Ongoing', tags: ["JavaScript", "MySQL"], icon: "db", software: 'Refill Delivery Scheduler',
      problem: 'Delivery requests arrive through calls and messages, making routes and returnable containers hard to track.',
      solution: 'A delivery board groups requests by area and records container returns.' },
    { businessName: '', ownerName: '', address: '', testimonial: '', businessPhoto: '', ownerPhoto: '',
      image: '', live: '', code: '', business: 'Motorcycle repair shop', status: 'Ongoing', tags: ["React", "MySQL"], icon: "code", software: 'Repair Job Register',
      problem: 'Paper job cards make it difficult to check repair status and parts used.',
      solution: 'A digital job register records service requests, parts, and repair status.' },
  ],
  projects: [
    { id: 'barangay', selected: true, title: 'Barangay Management System - Brgy. Sangke', text: 'A system to keep resident records, certificate requests and community reports organized for barangay staff.', tags: ['PHP', 'Laravel', 'MySQL'], live:'', code:'', status: 'Ongoing', audience: 'Barangay Sangke officials and staff', why: 'One searchable place for resident records, document requests and reports, with staff accounts controlling who can see them.', caseTitle: 'From paper records to one organized system', problem: 'Paper-based records can make it slow to find a resident, prepare a certificate or summarize reports.', steps: [['Register','Resident records','Plan one searchable profile per resident and household.'],['Request','Certificates','Log clearance, residency and indigency requests.'],['Process','Staff review','Check details, then prepare the document.'],['Report','Summaries','Count residents and requests for barangay reporting.']] },
    { title: 'Portfolio Website', image: 'assets/projects/portfolio-preview.png?v=4', text: 'A published, responsive portfolio that organizes project previews, source links, development process, and contact information for visitors.', tags: ['HTML', 'CSS', 'JavaScript'], live: 'https://enriquezjoemer.github.io/JoemerInao_ProfessionalPortfolioWebsite-/', code: 'https://github.com/enriquezjoemer/JoemerInao_ProfessionalPortfolioWebsite-', status: 'Published', audience: 'Recruiters, hiring teams, and freelance clients', why: 'The live site brings project previews, repository links, and contact details together in one navigable interface.', problem: 'Visitors need a clear route from my profile to project details, source code, and contact information.', steps: [['Clarify','Visitor goals','Identify what a prospective employer or client needs to learn first.'],['Structure','HTML sections','Arrange the profile, projects, and contact details in a clear order.'],['Style','CSS hierarchy','Use responsive layouts and consistent visual cues to guide attention.'],['Guide','JavaScript interactions','Add useful navigation and controls that help visitors explore.']], g: 'linear-gradient(135deg,#4f5dff,#10b5a0)' },
    { id: 'taskflow', selected: true, title: 'TaskFlow Manager', caseTitle: 'From scattered notes to one clear task list', text: 'A personal project concept for organizing tasks and making daily priorities easier to follow.', tags: ['React', 'TypeScript'], live:'', code:'https://github.com/enriquezjoemer/TaskFlow-Manager', status: 'Ongoing', audience: 'People balancing personal tasks and small project work', why: 'Keep priorities visible and turn a long task list into a practical next action.', problem: 'Tasks scattered across notes and reminders can make it hard to see what matters today.', steps: [['Capture','Gather tasks','Bring notes into one dependable list.'],['Prioritize','Set a clear order','Make the most important next task visible.'],['Track','Show progress','Distinguish tasks that are planned, active, or complete.'],['Review','Plan the next step','Use progress to decide what to work on next.']], g: 'linear-gradient(135deg,#c455ff,#4f5dff)' },
    { title: 'SpendWise Tracker', text: 'A personal project concept for recording expenses and understanding everyday spending.', tags: ['Laravel', 'MySQL'], live:'', code:'https://github.com/enriquezjoemer/SpendWise-Tracker', status: 'Ongoing', audience: 'Individuals who want a simple view of daily spending', why: 'Turn expense entries into a clearer picture that can support more intentional choices.', problem: 'Small purchases are easy to forget, making it difficult to understand where money goes.', steps: [['Record','Log an expense','Capture an amount, date, and short note while it is fresh.'],['Group','Organize categories','Collect similar purchases so totals are easy to compare.'],['Review','See spending patterns','Summarize expenses over a chosen period.'],['Adjust','Choose a next action','Use the summary to set a practical spending goal.']], g: 'linear-gradient(135deg,#ff7a59,#c455ff)' }
  ],
  contact: { email: 'joemerinao024@gmail.com', location: 'Brgy. Sangke, Hinoba-an, Negros Occidental, Philippines', github: 'https://github.com/enriquezjoemer', linkedin: 'https://linkedin.com/in/joemer-inao-348a303b6' }
};

const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const root = document.documentElement;
root.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const P = {arrow:'M5 12h14M13 6l6 6-6 6',down:'M12 5v14m-7-7 7 7 7-7',download:'M12 4v11M7 11l5 5 5-5M5 20h14',send:'M22 2 11 13M22 2l-7 20-4-9-9-4z',up:'M12 19V5M5 12l7-7 7 7',code:'M16 18l6-6-6-6M8 6l-6 6 6 6',user:'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',cap:'M22 10 12 5 2 10l10 5 10-5zM6 12v5c3 2 9 2 12 0v-5',mail:'M3 5h18v14H3zM3 7l9 6 9-6',sun:'M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',moon:'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',layers:'M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',server:'M3 4h18v6H3zM3 14h18v6H3zM7 7h.01M7 17h.01',db:'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',cloud:'M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z',ext:'M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',spark:'m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3zm7 12 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z',cycle:'M20 7h-5l2.2-2.2A8 8 0 0 0 4.5 8M4 17h5l-2.2 2.2A8 8 0 0 0 19.5 16M20 7l-2-2M4 17l2 2',paint:'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.6-3.2 1.5 1.5 0 0 1 1.2-2.4H18a3 3 0 0 0 3-3c0-5.2-4-9.4-9-9.4zM7.5 11h.01M10 7.5h.01M15 8h.01M17 11h.01',info:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-14v.01M12 11v5',check:'M20 6 9 17l-5-5',search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.3-4.3',pen:'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z'};
P.badminton='M5 3c-2.4 2.4-1.6 6.8 1.4 9.8s7.4 3.8 9.8 1.4 1.6-6.8-1.4-9.8S7.4.6 5 3zm10.3 10.3 5.4 5.4m-16-12 9 9m-6-12 9 9m-11-6 9 9m-5-11-7 7m11-6-7 7m3-10-7 7';
Object.assign(P,{game:'M6 12h12a4 4 0 0 1 3.8 5.3l-.6 1.8a2 2 0 0 1-3.2.8L15.5 18h-7l-2.5 1.9a2 2 0 0 1-3.2-.8l-.6-1.8A4 4 0 0 1 6 12zm1-3v6m-3-3h6m7-1h.01m3 2h.01',music:'M9 18V5l12-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3m12-2a3 3 0 1 1-3-3 3 3 0 0 1 3 3',book:'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',cam:'M14 4h-4L8 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'});
P.briefcase='M3 7h18v14H3zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-13 5h18m-11 0v2h4v-2';
const ico = n => `<svg class="ico i-${n}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const fill = () => $$('i[data-ico]').forEach(i => { i.outerHTML = ico(i.dataset.ico); });
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const safe = fn => { try { fn(); } catch (e) { /* storage may be blocked */ } };

fill();
/* Editable appearance: light/dark/system plus a saved accent palette */
const savedMode = localStorage.getItem('theme-mode') || localStorage.getItem('theme') || 'light';
const savedAccent = localStorage.getItem('theme-accent') || 'teal';
function setMode(mode) {
  const resolved = mode === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : mode;
  root.dataset.theme = resolved; root.dataset.mode = mode;
  $$('.mode-options [data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
  safe(() => localStorage.setItem('theme-mode', mode));
}
function setAccent(accent) {
  root.dataset.accent = accent;
  $$('.swatches button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.accent === accent)));
  safe(() => localStorage.setItem('theme-accent', accent));
}
function setNavSide(side) {
  const position = side === 'left' ? 'left' : 'right';
  root.dataset.navSide = position;
  $$('[data-nav-side]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.navSide === position)));
  safe(() => localStorage.setItem('nav-side', position));
}
setMode(savedMode); setAccent(savedAccent); setNavSide(localStorage.getItem('nav-side') || 'right');
const themePanel = $('#theme-panel'), themePicker = $('#theme-picker');
function showThemePanel(open) { themePanel.hidden = !open; themePicker.setAttribute('aria-expanded', String(open)); }
themePicker.addEventListener('click', () => showThemePanel(themePanel.hidden));
$('#theme-close').addEventListener('click', () => showThemePanel(false));
$$('.mode-options [data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
$$('.swatches button').forEach(b => b.addEventListener('click', () => setAccent(b.dataset.accent)));
$$('[data-nav-side]').forEach(b => b.addEventListener('click', () => setNavSide(b.dataset.navSide)));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (root.dataset.mode === 'system') setMode('system'); });

/* Navigation helpers */
const sideNav = $('.side-nav');
$$('a', sideNav).forEach(a => a.addEventListener('click', () => showThemePanel(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') showThemePanel(false); });

/* Animate evidence-backed portfolio project and engineering-area counts. */
const proofCounts={projects:CONFIG.projects.filter(p=>p.live).length,freelance:1,focus:CONFIG.skills.length};
const proofObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;const el=entry.target,key=el.dataset.proof,target=proofCounts[key],suffix=key==='freelance'?'+':'';proofObserver.unobserve(el);if(reduced){el.textContent=target+suffix;return}const start=performance.now(),duration=1050;function tick(now){const t=Math.min((now-start)/duration,1),value=Math.round(target*(1-Math.pow(1-t,3)));el.textContent=value+suffix;if(t<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}),{threshold:.45});
$$('[data-proof]').forEach(el=>proofObserver.observe(el));

/* Project case study: describe the problem and a visible path to the outcome */
const c = CONFIG.contact;
function fillCase(feat){
$('#feat-title').textContent = feat.title;
$('#feat-text').textContent = feat.text;
$('#feat-role').innerHTML = `<span class="status-pill">${ico('check')} ${esc(feat.status)}</span><span class="audience-pill">For ${esc(feat.audience)}</span>`;
$('#feat-tags').innerHTML = feat.tags.map((t,i)=>`<span class="tech-pill"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${CONFIG.tech.find(x=>x.name.toLowerCase()===t.toLowerCase())?.icon||'javascript/javascript-original'}.svg" alt="" loading="lazy">${esc(t)}</span>`).join('');
$('#feat-problem-title').textContent = feat.caseTitle;
$('#feat-problem').textContent = feat.problem;
$('#feat-flow').innerHTML = feat.steps.map((s,i)=>`<button type="button" class="flow-step" style="--step:${i}" aria-label="${esc(s[0])}: ${esc(s[2])}"><span class="flow-icon">${ico(['spark','code','layers','arrow'][i%4])}</span><span class="flow-index">0${i+1}</span><b>${esc(s[0])}</b><small>${esc(s[1])}</small><span class="flow-step-pop">${esc(s[2])}</span>${i<feat.steps.length-1?'<i class="flow-arrow" data-ico="arrow"></i>':''}</button>`).join('');fill();
$('#feat-outcome').innerHTML = `<b>Why it matters</b><span>${esc(feat.why)}</span>`;
$('#feat-links').innerHTML = (feat.live ? `<a href="${esc(feat.live)}">View live project ${ico('ext')}</a>` : '');
}

/* Project cards share one layout for personal and local business work. */
const webUrl = value => /^https?:\/\//i.test(value || '') ? value : '';
const deviconBase = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
function renderStack(tags=[]) {
  return tags.map(name=>{
    const tech=CONFIG.tech.find(t=>t.name.toLowerCase()===name.toLowerCase());
    const logo=tech ? '<img src="'+deviconBase+esc(tech.icon)+'.svg" alt="" loading="lazy" onerror="this.hidden=true">' : '';
    return '<span class="project-tech-item">'+logo+'<span>'+esc(name)+'</span></span>';
  }).join('');
}
function renderPhoto(src, label, alt, icon) {
  const image=src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">` : '';
  return `<div class="photo-frame">${image}<div class="photo-placeholder" ${src?'hidden':''}>${ico(icon)}<span>${esc(label)}</span></div></div>`;
}
function feedbackForm(i, kind='projects') {
  return '<details class="project-feedback"><summary>Client &amp; Visitor&#39;s feedback</summary><form class="feedback-form" data-kind="'+kind+'" data-project-index="'+i+'"><label>Share your thoughts on this project<textarea required maxlength="1000" name="feedback"></textarea></label><button type="submit">Open email draft</button></form></details>';
}
function renderCompact(p, i, local=false) {
  const live=webUrl(p.live), code=webUrl(p.code), title=local?p.software:p.title;
  return '<article class="mini-card"><h4>'+esc(title)+'</h4><p class="mini-meta">'+esc(local?p.business+', '+p.status.toLowerCase():p.status)+'</p><p>'+esc(local?p.solution:p.text)+'</p><div class="project-tech">'+renderStack(p.tags)+'</div><div class="project-links">'+
    (live?'<a href="'+esc(live)+'">Live preview</a>':'')+(code?'<a href="'+esc(code)+'">Source code</a>':'')+'</div>'+
    (local?renderClient(p)+feedbackForm(i,'businessBriefs'):'')+'</article>';
}
function renderClient(p) {
  const owner=p.ownerName||'Business owner', shop=p.businessName||'Business';
  const row=(label,value)=>'<div><dt>'+label+'</dt><dd'+(value?'':' class="is-empty"')+'>'+esc(value||'To be added')+'</dd></div>';
  return '<figure class="client-proof">'+
    '<div class="client-shop">'+renderPhoto(p.businessPhoto,'Business photo',shop,'briefcase')+'</div>'+
    '<div class="client-identity">'+renderPhoto(p.ownerPhoto,'Owner photo',owner,'user')+
    '<dl>'+row('Business name',p.businessName)+row('Owner',p.ownerName)+row('Address',p.address)+'</dl></div>'+
    '<blockquote'+(p.testimonial?'':' class="is-empty"')+'>“'+esc(p.testimonial||'Awaiting client feedback')+'”</blockquote></figure>';
}
function renderProject(p, i, local=false) {
  const live=webUrl(p.live), code=webUrl(p.code), proof=webUrl(p.proofUrl);
  const title=local?p.software:p.title;
  const icon=local?(p.icon || 'code'):['check','cycle','layers'][i%3];
  const feedbackHtml=local ? renderClient(p)+feedbackForm(i,'businessBriefs') : '';
  const visual=p.image ? `<img src="${esc(p.image)}" alt="Preview of ${esc(title)}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">` : '';
  const steps=!local && p.steps ? `
    <div class="project-flow" aria-label="Solution steps">${p.steps.map(s=>`
      <button type="button" class="project-flow-step" aria-label="${esc(s[0])}: ${esc(s[2])}">
        <b>${esc(s[0])}</b><small>${esc(s[1])}</small><span class="project-step-pop">${esc(s[2])}</span>
      </button>`).join('')}
      <span class="project-flow-actor" aria-hidden="true">${ico('arrow')}</span>
    </div>` : '';
  const screenshot=local ? `<div class="project-visual screenshot-area">${renderPhoto(p.image,'Website screenshot',title+' website screenshot','code')}</div>` :
    `<div class="project-visual">${visual}<span class="project-glyph" ${p.image?'hidden':''} aria-hidden="true">${ico(icon)}</span></div>`;
  const action=(url,label,symbol)=>url ? `<a href="${esc(url)}">${ico(symbol)} ${label}</a>` : local ? `<button type="button" class="project-soon">${ico(symbol)} <span>${label}</span></button>` :
    `<span class="project-link-pending" aria-disabled="true">${ico(symbol)} ${label} · pending</span>`;
  return `<article class="project-case">
    <div class="project-left">
      ${screenshot}
      <div class="project-title-row"><h4>${esc(title)}</h4><span class="project-state" data-status="${esc(String(p.status).toLowerCase())}"><i class="status-track" aria-hidden="true"></i>${esc(p.status)}</span></div>
      <p class="project-summary">${esc(local?"Software for a "+p.business.toLowerCase():p.text)}</p>
      <div class="project-tech" aria-label="Technology stack">${renderStack(p.tags)}</div>
      <div class="project-links">${action(live,'Live preview','ext')}${action(code,'Source code','code')}
        ${proof?`<a href="${esc(proof)}">Project evidence ${ico('ext')}</a>`:''}</div>
    </div>
    <div class="project-right">
      <h4 class="solution-heading">${local?'Business problem and solution':'Problem Encountered &amp; Proposed Solution'}</h4>
      <h5>Problem</h5><p class="project-problem">${esc(p.problem)}</p>
      <h5>Solution</h5><p class="project-solution">${esc(local?p.solution:p.why)}</p>
      ${steps}${!local && p.caseTitle?'<button type="button" class="btn case-toggle" data-case="'+i+'" aria-expanded="false" aria-controls="case-study">View case study</button>':feedbackHtml}
    </div>
  </article>`;
}
$('#project-grid').innerHTML=CONFIG.projects.map((p,i)=>p.selected?renderProject(p,i):'').join('');
$('#personal-more').innerHTML=CONFIG.projects.map((p,i)=>p.selected?'':renderProject(p,i)).join('');
const localHost=$('#business-briefs');
const localLimit=3;
const localProjects=CONFIG.businessBriefs;
const extraCount=Math.max(0,localProjects.length-localLimit);
localHost.innerHTML=localProjects.slice(0,localLimit).map((p,i)=>renderProject(p,i,true)).join('');
if(extraCount){
  localHost.insertAdjacentHTML('beforeend', `
    <button class="more-projects-card" type="button" aria-expanded="false" aria-controls="additional-local-projects">
      <span class="more-projects-count">${extraCount}+</span>
      <span class="more-projects-copy"><strong>More local projects</strong><small>Explore ${extraCount} additional projects</small></span>
      <span class="more-projects-icon" aria-hidden="true">${ico('down')}</span>
    </button>
    <div id="additional-local-projects" class="local-project-extra" hidden>
      ${localProjects.slice(localLimit).map((p,i)=>renderProject(p,i+localLimit,true)).join('')}
      <button class="less-projects-button" type="button">Show fewer projects ${ico('up')}</button>
    </div>`);
  const more=$('.more-projects-card',localHost);
  const extra=$('#additional-local-projects',localHost);
  const heading=$('.more-projects-copy strong',more);
  const caption=$('.more-projects-copy small',more);
  function setLocalExpanded(open,returnFocus=false){
    more.setAttribute('aria-expanded',String(open));
    extra.hidden=!open;
    more.hidden=open;
    heading.textContent=open?'Additional local projects':'More local projects';
    caption.textContent=open?'Scroll to the end to show fewer':'Explore '+extraCount+' additional projects';
    if(open)$('.less-projects-button',extra).focus({preventScroll:true});
    if(returnFocus)more.focus();
  }
  more.addEventListener('click',()=>setLocalExpanded(more.getAttribute('aria-expanded')!=='true'));
  $('.less-projects-button',extra).addEventListener('click',()=>setLocalExpanded(false,true));
}
/* Case study opens under whichever card asked for it */
const caseStudy=$('#case-study'), caseButtons=$$('.case-toggle');
let openCase=null;
function setCase(button){
  openCase=button;
  caseButtons.forEach(b=>{
    b.setAttribute('aria-expanded',String(b===button));
    b.textContent=b===button?'Hide case study':'View case study';
  });
  caseStudy.hidden=!button;
  if(!button)return;
  fillCase(CONFIG.projects[button.dataset.case]);
  button.closest('.project-case').after(caseStudy);
  $$(':scope > *',caseStudy).forEach(el=>el.classList.add('in'));
  caseStudy.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});
}
fillCase(CONFIG.projects[0]);
caseButtons.forEach(b=>b.addEventListener('click',()=>setCase(openCase===b?null:b)));
$$('a[href="#case-study"]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();setCase(caseButtons[0]);}));
document.addEventListener('click',event=>{
  const button=event.target.closest('.project-soon');
  if(!button)return;
  const text=$('span',button), label=button.dataset.label || text.textContent;
  button.dataset.label=label;
  text.textContent=label+': coming soon';
  clearTimeout(button.resetTimer);
  button.resetTimer=setTimeout(()=>text.textContent=label,2000);
});
document.addEventListener('submit',event=>{
  const form=event.target.closest('.feedback-form');
  if(!form)return;
  event.preventDefault();
  const b=CONFIG[form.dataset.kind][Number(form.dataset.projectIndex)];
  const message=form.elements.feedback.value.trim();
  if(!b || !message)return;
  const name=b.software||b.title;
  const subject='Software Feedback: '+name;
  const body='Project: '+name+'\n\nFeedback:\n'+message;
  window.location.href='mailto:'+CONFIG.contact.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
});

/* About, education */
$('#stack-flow').innerHTML = ['Plan','Choose','Build','Review','Deliver'].map((s,i)=>`<div class="stack-flow-step"><span>0${i+1}</span><b>${s}</b>${i<4?'<i aria-hidden="true">→</i>':''}</div>`).join('');
$('#stack-groups').innerHTML = CONFIG.skills.map((g,i)=>`<article class="stack-group"><div class="stack-group-head">${ico({'Frontend':'code','Backend':'server','Databases':'db','AI tools and APIs':'spark','Tools and deployment':'cloud'}[g.group])}<div><span>${String(i+1).padStart(2,'0')}</span><h3>${esc(g.group)}</h3></div></div><div class="stack-items">${g.items.map(name=>{const t=CONFIG.tech.find(x=>x.name===name||x.name.replace(' and ',' & ')===name);return `<span class="stack-item">${t?`<img class="${t.inv?'inv':''}" src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${t.icon}.svg" alt="" loading="lazy">`:ico('layers')}${esc(name)}</span>`}).join('')}</div></article>`).join('');

/* Selectable SDLC and sequential Waterfall process diagrams */
const sdlcStages = [
  ['Planning','I identify the people, goals, constraints, and risks before choosing a direction.','Outcome: a clear problem statement and project scope.'],
  ['Requirements','I turn user needs into prioritized features and acceptance criteria so the work has a measurable goal.','Outcome: a focused feature list and success criteria.'],
  ['Design','I map user journeys, sketch interfaces, and plan the data and system structure before coding.','Outcome: interface sketches and a technical plan.'],
  ['Development','I build features in small, reviewable pieces, connecting the interface, server, and data where needed.','Outcome: working features tracked in version control.'],
  ['Testing','I check expected behavior, edge cases, accessibility, and integration against the acceptance criteria.','Outcome: verified features and documented fixes.'],
  ['Deployment & maintenance','I prepare the release, check it in its target environment, and use feedback to prioritize improvements.','Outcome: a deployed release and a plan for follow-up work.']
];
const sdlcHost=$('#sdlc-flow'), cyclePath=$('#cycle-path'), cycleMarker=$('#cycle-marker');
const sdlcDetail=$('#sdlc-detail'), stepLabels=['Planning','Requirements','Design','Development','Testing','Release'];
let sdlcIndex=0,waterIndex=0,processVisible=false;
let phaseElapsed=0,cycleGeometry=null;
const dwellMs=3800, travelMs=1400;
const motionEnabled=!reduced,autoPlay={sdlc:motionEnabled,waterfall:motionEnabled},motionTimers={sdlc:null,waterfall:null};
sdlcHost.innerHTML=sdlcStages.map((s,i)=>
  '<button class="cycle-tile" type="button" aria-pressed="false" aria-label="Select '+esc(s[0])+'">'+ico(['search','pen','layers','code','check','cycle'][i])+'<span>'+esc(stepLabels[i])+'</span></button>'
).join('');
function buildCycleGeometry(){
  const size=cyclePath.clientWidth;
  if(!size)return;
  const buttons=[...sdlcHost.querySelectorAll('button')];
  const points=buttons.map((button,i)=>{
    const angle=(-90+i*60)*Math.PI/180, radius=Math.min(size*(.405-.055*i/(buttons.length-1)),size/2-button.offsetWidth/2-4);
    const x=size/2+Math.cos(angle)*radius, y=size/2+Math.sin(angle)*radius;
    button.style.left=x+'px';button.style.top=y+'px';
    return {angle,radius,half:button.offsetWidth/2};
  });
  cycleGeometry={size,points};
  positionCycleArrow();
}
function cyclePoint(index,t){
  const {size,points}=cycleGeometry, a=points[index], b=points[(index+1)%points.length];
  // Follow the inner edge of each square, curling inward between steps.
  const edge=p=>p.radius-p.half/Math.max(Math.abs(Math.cos(p.angle)),Math.abs(Math.sin(p.angle)))-10;
  const nextAngle=b.angle+(index===points.length-1?2*Math.PI:0);
  const angle=a.angle+(nextAngle-a.angle)*t;
  const radius=edge(a)+(edge(b)-edge(a))*t-12*Math.sin(Math.PI*t);
  return {x:size/2+Math.cos(angle)*radius,y:size/2+Math.sin(angle)*radius};
}
function positionCycleArrow(progress=0){
  if(!cycleGeometry)return;
  const t=reduced?0:Math.max(0,Math.min(1,progress));
  const point=cyclePoint(sdlcIndex,t);
  let angle=0;
  if(!reduced){
    const before=cyclePoint(sdlcIndex,Math.max(0,t-.002));
    const after=cyclePoint(sdlcIndex,Math.min(1,t+.002));
    angle=Math.atan2(after.y-before.y,after.x-before.x)*180/Math.PI-90;
  }
  cycleMarker.style.left=point.x+'px';cycleMarker.style.top=point.y+'px';
  cycleMarker.style.transform='translate(-50%,-50%) rotate('+angle+'deg)';
  cycleMarker.style.opacity='1';
}
function showSdlc(i,announce=false){
  sdlcIndex=Math.max(0,Math.min(sdlcStages.length-1,i));
  sdlcHost.querySelectorAll('button').forEach((button,j)=>{
    const current=j===sdlcIndex;
    button.classList.toggle('is-current',current);
    button.setAttribute('aria-pressed',String(current));
    if(current)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
  });
  const [title,body,outcome]=sdlcStages[sdlcIndex];
  $('#cycle-progress').textContent=(sdlcIndex+1)+' of '+sdlcStages.length;
  sdlcDetail.setAttribute('aria-live',announce?'polite':'off');
  sdlcDetail.innerHTML='<p class="cycle-count">Step '+(sdlcIndex+1)+' of '+sdlcStages.length+'</p><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p><p class="cycle-outcome">'+esc(outcome)+'</p>';
  positionCycleArrow();
}
sdlcHost.querySelectorAll('button').forEach((button,i)=>{
  button.addEventListener('click',()=>{
    autoPlay.sdlc=false;phaseElapsed=0;
    refreshProcessTimers();showSdlc(i,true);updateMotionControl('sdlc');
  });
  button.addEventListener('keydown',event=>{
    const count=sdlcStages.length;
    const next=event.key==='ArrowDown'||event.key==='ArrowRight'?(i+1)%count:event.key==='ArrowUp'||event.key==='ArrowLeft'?(i-1+count)%count:event.key==='Home'?0:event.key==='End'?count-1:null;
    if(next===null)return;
    event.preventDefault();const target=sdlcHost.querySelectorAll('button')[next];target.focus();target.click();
  });
});
sdlcHost.addEventListener('focusin',event=>{
  if(autoPlay.sdlc&&event.target.matches(':focus-visible')){autoPlay.sdlc=false;refreshProcessTimers();updateMotionControl('sdlc')}
});
showSdlc(0);
new ResizeObserver(buildCycleGeometry).observe(cyclePath);
buildCycleGeometry();
const waterStages=[
  ['Requirements','Agree on users, business goals, scope, and acceptance criteria before design starts.','Approved scope and requirements'],
  ['Design','Plan the interface, data, architecture, and technical choices from the approved requirements.','Approved technical design'],
  ['Implementation','Build and integrate the software to match the approved design.','Working features and unit tests'],
  ['Verification','Test complete workflows against requirements, fix defects, and confirm acceptance.','Test and acceptance report'],
  ['Operation & Maintenance','Deploy the approved release, resolve defects, and review change requests.','Live release and support plan']
];
const waterHost=$('#waterfall-flow');
function showWaterfall(i){waterIndex=(i+waterStages.length)%waterStages.length;waterHost.querySelectorAll('.water-step-wrap').forEach((wrap,j)=>{wrap.classList.toggle('is-current',j===waterIndex);const b=$('button',wrap);b.setAttribute('aria-pressed',String(j===waterIndex))})}
waterHost.innerHTML=waterStages.map((s,i)=>`<div class="water-step-wrap" style="--phase-index:${i}"><button type="button" class="water-step" aria-pressed="false" aria-label="${esc(s[0])}. ${esc(s[1])} Review output: ${esc(s[2])}"><span class="phase-buddy" aria-hidden="true"><i></i><i></i></span><i>${ico(['search','layers','code','check','cloud'][i])}</i><span>0${i+1}</span><b>${esc(s[0])}</b><small>${esc(s[2])}</small></button>${i<waterStages.length-1?'<span class="water-arrow" aria-hidden="true">↓</span>':''}</div>`).join('');
waterHost.querySelectorAll('.water-step-wrap').forEach((wrap,i)=>{
  const stage=waterStages[i],button=wrap.querySelector('button'),output=button.querySelector('small');
  const description=document.createElement('p');description.className='water-step-description';description.textContent=stage[1];
  const label=document.createElement('b');label.textContent='Review output';
  output.replaceChildren(label,document.createTextNode(' '+stage[2]));
  button.insertBefore(description,output);
});
waterHost.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>showWaterfall(i)));showWaterfall(0);
const processTabs=$$('.process-switch button'), processViews=$$('.process-view');
function activeProcess(){return $('#waterfall-tab').getAttribute('aria-selected')==='true'?'waterfall':'sdlc'}
function stopProcessTimers(){cancelAnimationFrame(motionTimers.sdlc);clearInterval(motionTimers.waterfall);motionTimers.sdlc=null;motionTimers.waterfall=null}
function updateMotionControl(kind){const b=$(`#${kind}-motion`),state=$(`#${kind}-state`),playing=autoPlay[kind];b.setAttribute('aria-pressed',String(playing));b.setAttribute('aria-label',`${playing?'Pause':'Play'} the ${kind==='sdlc'?'development cycle':'Waterfall phases'}`);b.innerHTML=`<span class="motion-icon" aria-hidden="true">${playing?'Ⅱ':'▶'}</span><span>${playing?'Pause':'Play'}</span>`;state.textContent=kind==='sdlc'?'Development Cycle':'Waterfall phases'}
function startProcessTimer(kind){
  if(!processVisible||document.hidden||!autoPlay[kind]||activeProcess()!==kind)return;
  if(kind==='sdlc'){
    let lastTime=null;
    const tick=now=>{
      if(lastTime!==null)phaseElapsed+=now-lastTime;
      lastTime=now;
      if(phaseElapsed>=dwellMs+travelMs){
        phaseElapsed=0;showSdlc((sdlcIndex+1)%sdlcStages.length);
      }
      const t=Math.max(0,Math.min(1,(phaseElapsed-dwellMs)/travelMs));
      positionCycleArrow(t*t*(3-2*t));
      motionTimers.sdlc=requestAnimationFrame(tick);
    };
    motionTimers.sdlc=requestAnimationFrame(tick);
    return;
  }
  motionTimers.waterfall=setInterval(()=>{if(waterIndex>=waterStages.length-1){autoPlay.waterfall=false;updateMotionControl('waterfall');refreshProcessTimers();return}showWaterfall(waterIndex+1)},3600);
}
function refreshProcessTimers(){stopProcessTimers();startProcessTimer(activeProcess())}
['sdlc','waterfall'].forEach(kind=>{updateMotionControl(kind);$(`#${kind}-motion`).addEventListener('click',()=>{autoPlay[kind]=!autoPlay[kind];if(kind==='waterfall'&&autoPlay[kind]&&waterIndex>=waterStages.length-1)showWaterfall(0);updateMotionControl(kind);refreshProcessTimers()})});
processTabs.forEach(tab=>tab.addEventListener('click',()=>{processTabs.forEach(t=>t.setAttribute('aria-selected',String(t===tab)));processViews.forEach(v=>v.hidden=v.id!==tab.getAttribute('aria-controls'));refreshProcessTimers()}));
new IntersectionObserver(es=>{processVisible=es.some(e=>e.isIntersecting);refreshProcessTimers()},{threshold:.18}).observe($('#process'));
document.addEventListener('visibilitychange',refreshProcessTimers);
$('#hobby-grid').innerHTML = CONFIG.hobbies.map((h, i) => `<li style="--hobby-delay:${i*110}ms"><span class="hob">${ico(['code','game','music','book','badminton','cam'][i % 6])}</span><div><h4>${esc(h.title)}</h4><p>${esc(h.text)}</p></div></li>`).join('');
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
  if (e.isIntersecting) $$('.side-nav a[href^="#"]').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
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
$$('.case-study > *, .numlist li, .block > h2, .card, .narrow > p, .tools, .hobbies li, .timeline li, .chips, .band-in').forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--i', el.matches('.numlist li, .card, .hobbies li, .timeline li') ? [...el.parentNode.children].indexOf(el) % 4 : 0); });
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

/* Bracket cursor with contextual hover labels on fine pointers */
if (matchMedia('(pointer: fine)').matches && !reduced) {
  root.classList.add('has-cursor');
  const ring = document.createElement('div');
  const mark = document.createElement('span');
  const lab = document.createElement('span');
  ring.className = 'cur-ring';
  mark.className = 'cur-mark';
  lab.className = 'cur-label';
  mark.textContent = '</>';
  ring.append(mark, lab);
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring);
  let mx = 0, my = 0, rx = 0, ry = 0;
  const labelFor = t => {
    if (t.closest('[data-cursor]')) return t.closest('[data-cursor]').dataset.cursor;
    if (t.closest('#diploma-btn')) return 'Zoom';
    if (t.closest('#theme-picker')) return 'Appearance';
    if (t.closest('#top-btn')) return 'Top';
    if (t.closest('.card')) return 'View';
    if (t.closest('.icons a')) return t.closest('a').getAttribute('aria-label');
    if (t.closest('[download]')) return 'Download';
    if (t.closest('button[type=submit]')) return 'Send';
    if (t.closest('.side-nav a')) return 'Go';
    if (t.closest('a[href^="#"]')) return 'Go';
    if (t.closest('a')) return 'Open';
    if (t.closest('button,label')) return 'Click';
    return '';
  };
  addEventListener('pointermove', e => {
    mx = e.clientX;
    my = e.clientY;
    root.classList.add('cur-on');
  }, { passive: true });
  (function loop() {
    rx += (mx - rx) * .2;
    ry += (my - ry) * .2;
    ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
    requestAnimationFrame(loop);
  })();
  document.addEventListener('pointerover', e => {
    const t = e.target;
    const isText = !!t.closest('input,textarea');
    ring.classList.toggle('text', isText);
    const label = isText ? '' : labelFor(t);
    ring.classList.toggle('label', !!label);
    if (label) {
      lab.textContent = label;
      ring.style.setProperty('--w', (lab.scrollWidth + mark.scrollWidth + 40) + 'px');
    }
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

/* Hero: the portrait falls into the introduction with a single left-to-right flip */
(()=>{
  const hx=$('.hx'); if(!hx) return;
  const card=$('.hx-card',hx), from=$('.hx-slot-a',hx), to=$('.hx-slot-b',hx);
  const roomy=matchMedia('(min-width:1000px) and (min-height:640px) and (orientation:landscape)');
  const clamp=v=>Math.min(1,Math.max(0,v));
  const ease=t=>(1-Math.cos(Math.PI*t))/2;
  let pinned=false, top=0, queued=false, now=0, width=0, spin=0, stamp=0;
  let tiltX=0, tiltY=0, aimX=0, aimY=0;
  // stacked copies behind the cut-out give it thickness; the last one is the back
  const front=$('.hx-front',card);
  for(let i=1;i<=8;i++){
    const layer=front.cloneNode();
    layer.alt=''; layer.removeAttribute('fetchpriority');
    layer.className=i<8?'hx-depth':'hx-rear';
    layer.style.transform=`translateZ(${-i*2}px)`+(i<8?'':' rotateY(180deg)');
    card.append(layer);
  }
  const target=()=>clamp((top-hx.getBoundingClientRect().top)/(to.offsetTop-from.offsetTop));
  function draw(time){
    queued=false;
    const step=stamp&&time?Math.min(time-stamp,50):16;
    stamp=time||0;
    if(reduced) now=target()>.5?1:0;
    else { const goal=target(); now+=(goal-now)*.22; if(Math.abs(goal-now)<.001) now=goal; else queue(); }
    // the flip has its own timing, so it always finishes and never rests edge-on
    const side=now>.35?1:0;
    if(reduced) spin=side;
    else if(spin!==side){ spin=side?Math.min(1,spin+step/800):Math.max(0,spin-step/800); queue(); }
    if(!queued) stamp=0;
    const turn=reduced?0:180*ease(spin);
    tiltX+=(aimX-tiltX)*.1; tiltY+=(aimY-tiltY)*.1;
    if(Math.abs(aimX-tiltX)+Math.abs(aimY-tiltY)>.05) queue();
    // the portrait comes a little toward the viewer halfway through the fall
    const lift=reduced?0:70*Math.sin(Math.PI*now);
    // once the portrait has turned, mirror the depth layers so they stay behind the same outline
    const flipped=spin>.5;
    if(card.dataset.flipped!==String(flipped)){
      card.dataset.flipped=flipped;
      $$('.hx-depth',card).forEach((el,i)=>el.style.transform=`translateZ(${-(i+1)*2}px)`+(flipped?' scaleX(-1)':''));
    }
    const pose=`rotateX(${tiltX}deg) rotateY(${turn+tiltY}deg)`;
    // both slots are the same size and centred, so the only travel is straight down
    const x=from.offsetLeft-(pinned?from.offsetWidth/2:0);
    const y=from.offsetTop+(to.offsetTop-from.offsetTop)*now;
    card.style.width=from.offsetWidth+'px';
    card.style.transform=`translate3d(${x}px,${y}px,${lift}px) ${pose}`;
  }
  function queue(){ if(!queued){queued=true;requestAnimationFrame(draw);} }
  function setup(){
    const header=$('.header');
    top=header&&['sticky','fixed'].includes(getComputedStyle(header).position)?header.offsetHeight:0;
    hx.style.setProperty('--hx-top',top+'px');
    pinned=roomy.matches;
    hx.classList.toggle('hx-pin',pinned);
    card.removeAttribute('style');
    to.style.marginTop='';
    // on phones and tablets, start the landing spot just below the first screen
    if(!pinned) to.style.marginTop=Math.max(0,innerHeight-top-to.offsetTop)+'px';
    width=innerWidth;
    now=target();
    spin=now>.35?1:0;
    draw();
  }
  addEventListener('scroll',queue,{passive:true});
  addEventListener('pointermove',e=>{
    if(reduced||e.pointerType==='touch') return;
    aimY=(e.clientX/innerWidth-.5)*22; aimX=(.5-e.clientY/innerHeight)*10; queue();
  },{passive:true});

  /* 1s and 0s: barely there until the pointer passes over them */
  const base=$('.hx-bits',hx), glow=$('.hx-glow',hx), stageEl=$('.hx-stage',hx);
  const STEP=20, R=150;
  const bit=(c,r)=>((c*73856093)^(r*19349663))>>>3&1;
  const pen=(cv)=>{ const g=cv.getContext('2d'); g.font='500 11px ui-monospace,Consolas,monospace'; g.textAlign='center';
    g.fillStyle=getComputedStyle(root).getPropertyValue('--fg').trim(); return g; };
  function paint(){
    const w=stageEl.clientWidth, h=stageEl.clientHeight;
    [base,glow].forEach(cv=>{cv.width=w;cv.height=h;});
    const g=pen(base); g.globalAlpha=.055;
    for(let r=0;r*STEP<h;r++) for(let c=0;c*STEP<w;c++) g.fillText(bit(c,r),c*STEP+10,r*STEP+14);
  }
  let spot=null, fade;
  function light(){
    const g=glow.getContext('2d'); g.clearRect(0,0,glow.width,glow.height);
    if(!spot) return;
    pen(glow);
    for(let r=Math.floor((spot.y-R)/STEP);r<=(spot.y+R)/STEP;r++)
      for(let c=Math.floor((spot.x-R)/STEP);c<=(spot.x+R)/STEP;c++){
        const d=Math.hypot(c*STEP+10-spot.x,r*STEP+10-spot.y);
        if(d<R){ g.globalAlpha=.75*(1-d/R); g.fillText(bit(c,r),c*STEP+10,r*STEP+14); }
      }
  }
  const point=e=>{ const b=stageEl.getBoundingClientRect(); spot={x:e.clientX-b.left,y:e.clientY-b.top}; light();
    clearTimeout(fade); if(e.pointerType==='touch') fade=setTimeout(()=>{spot=null;light();},1200); };
  hx.addEventListener('pointermove',point,{passive:true});
  hx.addEventListener('pointerdown',point,{passive:true});
  hx.addEventListener('pointerleave',e=>{ if(e.pointerType!=='touch'){spot=null;light();} });
  new ResizeObserver(()=>{paint();light();}).observe(stageEl);
  new MutationObserver(()=>{paint();light();}).observe(root,{attributes:true,attributeFilter:['data-theme','data-accent','style']});
  // phone address bars change the height while scrolling, so only rebuild when it matters
  addEventListener('resize',()=>{ if(innerWidth!==width||pinned) setup(); else queue(); });
  setup();
})();

/* Portrait: true colour while the pointer is on the person, grey again when it leaves */
(()=>{
  const card=$('.hx-card'); if(!card) return;
  const img=$('.hx-front',card);
  // a small copy of the cut-out tells us whether the pointer is on the person or the empty space around them
  const map=document.createElement('canvas'); map.width=90; map.height=100;
  const g=map.getContext('2d',{willReadFrequently:true});
  let last=null;
  const onPerson=p=>{
    const b=card.getBoundingClientRect();
    const x=(p.x-b.left)/b.width, y=(p.y-b.top)/b.height;
    if(x<0||x>1||y<0||y>1) return false;
    try{
      g.clearRect(0,0,90,100); g.drawImage(img,0,0,90,100);
      return g.getImageData(Math.min(89,x*90|0),Math.min(99,y*100|0),1,1).data[3]>40;
    }catch(e){ return true; } // opened straight from disk: fall back to the photo's box
  };
  const update=()=>card.classList.toggle('in-color',!!last&&onPerson(last));
  addEventListener('pointermove',e=>{ if(e.pointerType==='touch') return; last={x:e.clientX,y:e.clientY}; update(); },{passive:true});
  // touch screens have no hover: a tap shows the colour, a tap elsewhere or a scroll clears it
  addEventListener('pointerdown',e=>{ if(e.pointerType!=='touch') return; card.classList.toggle('in-color',onPerson({x:e.clientX,y:e.clientY})); },{passive:true});
  addEventListener('scroll',()=>{ if(last) setTimeout(update,80); else card.classList.remove('in-color'); },{passive:true});
  document.documentElement.addEventListener('pointerleave',e=>{ if(e.pointerType==='touch') return; last=null; update(); });
})();
