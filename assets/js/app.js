(function () {
  'use strict';

  /* ---------- Language ---------- */
  var LANGS = ['en', 'fr', 'de', 'pt'];
  var TITLES = { en: 'Sérgio Dias Costa · Chemistry portfolio', fr: 'Sérgio Dias Costa · Portfolio de chimie', de: 'Sérgio Dias Costa · Chemie-Portfolio', pt: 'Sérgio Dias Costa · Portfólio de química' };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function pickLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS.indexOf(q) > -1) return q;
    var s = store('lang'); if (s && LANGS.indexOf(s) > -1) return s;
    var nav = (navigator.languages || [navigator.language || 'en']);
    for (var i = 0; i < nav.length; i++) { var c = String(nav[i]).slice(0, 2).toLowerCase(); if (LANGS.indexOf(c) > -1) return c; }
    return 'en';
  }
  var lang = pickLang();
  function u(key) { return (UI[lang] && UI[lang][key]) || UI.en[key] || key; }
  function t(obj) { if (obj == null) return ''; if (typeof obj === 'string') return obj; return obj[lang] != null ? obj[lang] : obj.en; }
  function nb(s) { s = String(s); return lang === 'fr' ? s.replace(/ ([?!;:»%])/g, '\u202f$1').replace(/« /g, '«\u202f') : s; }
  function esc(s) { return nb(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function cvHref() { return lang === 'fr' ? SITE.cv.fr : SITE.cv.en; }

  /* ---------- Icons ---------- */
  var IC = {
    beaker: '<path d="M9 3h6M10 3v6.5L4.8 18.6A1.6 1.6 0 006.2 21h11.6a1.6 1.6 0 001.4-2.4L14 9.5V3"/><path d="M7.5 14h9"/>',
    electrode: '<path d="M12 2v7"/><rect x="9" y="9" width="6" height="11" rx="2"/><path d="M5 6l2 2M19 6l-2 2M4 12h2M18 12h2"/><circle cx="12" cy="20" r=".6"/>',
    water: '<path d="M12 3c3.5 4.4 6 7.7 6 10.6A6 6 0 016 13.6C6 10.7 8.5 7.4 12 3z"/><path d="M9.5 14.5a2.6 2.6 0 002.5 2.4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="M12 7.2l3.6 2.6-1.4 4.2H9.8L8.4 9.8z"/><path d="M12 3v4.2M20.5 9.5l-4.9.3M17.6 19.2l-3.4-5.2M6.4 19.2l3.4-5.2M3.5 9.5l4.9.3"/>',
    whisk: '<path d="M12 21v-6"/><path d="M12 15c-3.5 0-6-4-6-7.5S8.7 3 12 3s6 1 6 4.5S15.5 15 12 15z"/><path d="M12 15c-1.6-2.6-2.3-6.2-2-12M12 15c1.6-2.6 2.3-6.2 2-12"/>',
    pad: '<path d="M7 8h10a4.5 4.5 0 014.4 5.4l-.7 3.4a2.4 2.4 0 01-4.2 1l-1.8-2.3H9.3l-1.8 2.3a2.4 2.4 0 01-4.2-1l-.7-3.4A4.5 4.5 0 017 8z"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="16" cy="11.6" r=".6"/><circle cx="17.6" cy="13.4" r=".6"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    team: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.6 3-5.6 6-5.6s5.4 2 6 5.6"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.6c2.6.2 4 2 4.5 4.6"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16 10"/>',
    doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 13h6M10 17h6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
    phone: '<path d="M6.6 3.5h2.6l1.4 4.2-2 1.4a11.5 11.5 0 006.3 6.3l1.4-2 4.2 1.4v2.6a2.1 2.1 0 01-2.3 2.1A16.6 16.6 0 014.5 5.8 2.1 2.1 0 016.6 3.5z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0119 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    down: '<path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14"/>',
    out: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    hourglass: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 01-8 0z"/><path d="M8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4"/><path d="M12 13v4M8.5 20h7M10 17h4v3h-4z"/>',
    chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    dumbbell: '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
    car: '<path d="M4 15.5l1.6-4.6A2 2 0 017.5 9.5h9a2 2 0 011.9 1.4l1.6 4.6"/><rect x="3" y="15" width="18" height="4" rx="1.5"/><circle cx="7.5" cy="19" r="1.6"/><circle cx="16.5" cy="19" r="1.6"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    plane: '<path d="M3 13l18-7-7 18-2.5-7.5z"/><path d="M11.5 16.5L21 6"/>'
  };
  function icon(name, cls) { return '<svg class="' + (cls || 'i') + '" viewBox="0 0 24 24">' + (IC[name] || '') + '</svg>'; }
  var LI = '<svg class="i i--fill" viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9.75h4v11H3zM9.75 9.75h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-3.98v-4.84c0-1.16-.02-2.64-1.61-2.64-1.6 0-1.85 1.25-1.85 2.55v4.93H9.75z"/></svg>';
  var FLAGS = {
    lu: '<svg viewBox="0 0 60 60"><rect width="60" height="20" fill="#EF3340"/><rect y="20" width="60" height="20" fill="#fff"/><rect y="40" width="60" height="20" fill="#00A3E0"/></svg>',
    pt: '<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#FF0000"/><rect width="24" height="60" fill="#006600"/><circle cx="24" cy="30" r="9" fill="#FFCC00"/><circle cx="24" cy="30" r="6.2" fill="#FF0000"/><rect x="20.6" y="25.6" width="6.8" height="8.4" rx="1.2" fill="#fff"/><circle cx="24" cy="29.8" r="1.6" fill="#003399"/></svg>',
    de: '<svg viewBox="0 0 60 60"><rect width="60" height="20" fill="#000"/><rect y="20" width="60" height="20" fill="#DD0000"/><rect y="40" width="60" height="20" fill="#FFCE00"/></svg>',
    gb: '<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#012169"/><path d="M0 0L60 60M60 0L0 60" stroke="#fff" stroke-width="12"/><path d="M0 0L60 60M60 0L0 60" stroke="#C8102E" stroke-width="5"/><path d="M30 0V60M0 30H60" stroke="#fff" stroke-width="18"/><path d="M30 0V60M0 30H60" stroke="#C8102E" stroke-width="10"/></svg>',
    fr: '<svg viewBox="0 0 60 60"><rect width="20" height="60" fill="#002654"/><rect x="20" width="20" height="60" fill="#fff"/><rect x="40" width="20" height="60" fill="#CE1126"/></svg>',
    be: '<svg viewBox="0 0 60 60"><rect width="20" height="60" fill="#000"/><rect x="20" width="20" height="60" fill="#FDDA24"/><rect x="40" width="20" height="60" fill="#EF3340"/></svg>',
    ch: '<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#DA291C"/><path d="M25 14h10v11h11v10H35v11H25V35H14V25h11z" fill="#fff"/></svg>',
    es: '<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#AA151B"/><rect y="15" width="60" height="30" fill="#F1BF00"/></svg>'
  };
  var CAT = { lab: 'f_lab', model: 'f_model', talk: 'f_talk' };
  var LV = { 1: 'lv1', 2: 'lv2', 3: 'lv3' };
  function dots(level, max) { var s = '<span class="lv" aria-hidden="true">'; for (var i = 1; i <= (max || 3); i++) s += '<i class="' + (i <= level ? 'on' : '') + '"></i>'; return s + '</span>'; }
  function projById(id) { for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].id === id) return PROJECTS[i]; return null; }
  function projectsUsing(techId) { return PROJECTS.filter(function (p) { return (p.tech || []).indexOf(techId) > -1; }); }

  /* ---------- Static text ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = TITLES[lang];
    $$('[data-i18n]').forEach(function (el) {
      var v = nb(u(el.getAttribute('data-i18n')));
      if (el.hasAttribute('data-html')) el.innerHTML = v; else el.textContent = v;
    });
    $$('[data-cv]').forEach(function (a) { a.setAttribute('href', cvHref()); });
    $$('.flag').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var up = $('#updated'); if (up) up.textContent = '· ' + t(SITE.updated);
    var sc = $('.sheet__close'); if (sc) sc.setAttribute('aria-label', u('close'));
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', u(el.getAttribute('data-i18n-aria'))); });
  }

  function card(p, tag, eager) {
    var media = p.img
      ? '<div class="card__media' + (p.fit === 'contain' ? ' is-contain' : '') + '"><img src="' + p.img + '" alt=""' + (eager ? '' : ' loading="lazy"') + '></div>'
      : '<div class="card__media"><div class="iconart">' + icon(p.icon || 'beaker', '') + '</div></div>';
    return '<' + (tag || 'a') + ' class="card" href="#/projects/' + p.id + '" data-id="' + p.id + '">' + media +
      '<div class="card__body"><span class="card__meta">' + esc(u(CAT[p.cat])) + ' · ' + esc(t(p.date)) + '</span>' +
      '<h3 class="card__title">' + esc(t(p.title)) + '</h3><p class="card__text">' + esc(t(p.short)) + '</p></div></' + (tag || 'a') + '>';
  }

  function renderHome() {
    // skills tile chips
    var ids = ['hplc', 'uvvis', 'ir', 'dft', 'squid', 'tlc', 'gc', 'echem', 'python', 'titration'];
    $('#tileChips').innerHTML = ids.map(function (id) { var x = TECH[id]; return '<span class="' + (x.level === 3 ? 'l3' : '') + '">' + esc(t(x.name)) + '</span>'; }).join('');
    // languages tile
    $('#tileLangs').innerHTML = LANGS_DATA().map(function (l) { return '<li><span>' + esc(t(l.name)) + '</span><em>' + esc(t(l.tile || l.label)) + '</em><i style="--w:' + Math.round(l.level / 6 * 100) + '%"></i></li>'; }).join('');
    // hobbies
    $('#origins').innerHTML = [['pt', 'o_born'], ['lu', 'o_raised'], ['fr', 'o_study']].map(function (o) { return '<li>' + FLAGS[o[0]] + esc(u(o[1])) + '</li>'; }).join('');
    $('#tileTravel').innerHTML = TRAVEL.map(function (c) { return FLAGS[c.flag]; }).join('');
    $('#tileHobbies').innerHTML = HOBBIES.filter(function (h) { return h.tile; }).map(function (h) { return '<span>' + icon(h.icon, '') + esc(t(h.short || h.name)) + '</span>'; }).join('');
    // highlights rail
    $('#rail').innerHTML = PROJECTS.filter(function (p) { return p.featured; }).map(function (p) { return card(p, 'a', true); }).join('');
  }
  function LANGS_DATA() { return window.LANGS; }

  /* ---------- Sheet ---------- */
  var sheet = $('#sheet'), panel = $('.sheet__panel', sheet), content = $('#sheetContent'), titleEl = $('#sheetTitle'), backBtn = $('#sheetBack');
  var lastFocus = null, isOpen = false;
  function openSheet(title, html, opts) {
    opts = opts || {};
    titleEl.textContent = title;
    backBtn.hidden = !opts.back;
    content.innerHTML = '<div class="view">' + html + '</div>';
    if (!opts.keepScroll) content.scrollTop = 0;
    if (!isOpen) {
      lastFocus = document.activeElement;
      sheet.hidden = false; document.body.classList.add('locked');
      requestAnimationFrame(function () { requestAnimationFrame(function () { sheet.classList.add('is-open'); }); });
      setTimeout(function () { panel.focus({ preventScroll: true }); }, 60);
      isOpen = true;
    }
  }
  function closeSheet() {
    if (!isOpen) return;
    sheet.classList.remove('is-open'); isOpen = false;
    setTimeout(function () { if (!isOpen) { sheet.hidden = true; document.body.classList.remove('locked'); content.innerHTML = ''; } }, 380);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function goHome() {
    if (location.hash && location.hash !== '#' && location.hash.indexOf('#/') === 0) {
      try { history.pushState('', document.title, location.pathname + location.search); } catch (e) { location.hash = '#'; }
    }
    closeSheet();
  }
  $$('[data-close]', sheet).forEach(function (el) { el.addEventListener('click', goHome); });
  backBtn.addEventListener('click', function () { location.hash = '#/projects'; });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!$('#lightbox').hidden) closeLightbox(); else if (isOpen) goHome(); }
    if (e.key === 'Tab') {
      var box = !$('#lightbox').hidden ? $('#lightbox') : (isOpen ? panel : null);
      if (!box) return;
      var f = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', box).filter(function (el) { return el.offsetParent !== null && !el.hidden; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !box.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !box.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Views ---------- */
  function viewProjects(filterTech, cat) {
    cat = cat || 'all';
    var cats = ['all', 'lab', 'model', 'talk'];
    var bar = '<div class="seg" role="group">' + cats.map(function (c) { return '<button data-cat="' + c + '" aria-pressed="' + (c === cat && !filterTech) + '">' + esc(u(c === 'all' ? 'f_all' : CAT[c])) + '</button>'; }).join('') + '</div>';
    var notice = filterTech ? '<div class="notice">' + esc(u('filtered_by')) + ' <b>' + esc(t(TECH[filterTech].name)) + '</b><button data-clear>' + esc(u('clear')) + '</button></div>' : '';
    var list = PROJECTS.filter(function (p) {
      if (filterTech) return (p.tech || []).indexOf(filterTech) > -1;
      return cat === 'all' || p.cat === cat;
    });
    var html = '<div class="stack"><h2 class="h-xl">' + esc(u('p_title')) + '</h2><p class="lead">' + esc(u('p_intro')) + '</p></div>' +
      '<div class="filterbar mt-m">' + bar + notice + '</div>' +
      '<div class="pgrid mt-m">' + list.map(function (p) { return card(p); }).join('') + '</div>' +
      '<p class="mt-m" style="font-size:13px;color:var(--faint)">' + esc(u('photo_note')) + '</p>';
    openSheet(u('p_title'), html, { keepScroll: false });
    $$('[data-cat]', content).forEach(function (b) { b.addEventListener('click', function () { viewProjects(null, b.getAttribute('data-cat')); }); });
    var c = $('[data-clear]', content); if (c) c.addEventListener('click', function () { location.hash = '#/projects'; });
  }

  function viewProject(id) {
    var p = projById(id); if (!p) return viewProjects();
    var i = PROJECTS.indexOf(p), prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(i + 1) % PROJECTS.length];
    var gal = p.gallery || (p.img ? [{ src: p.img, cap: null }] : []);
    var galHtml = gal.length ? '<div class="gallery mt-m' + (gal.length === 1 ? ' is-single' : '') + '">' + gal.map(function (g, k) {
      var contain = /\.png$/.test(g.src) || /spin-/.test(g.src);
      return '<figure><button class="' + (contain ? 'is-contain' : '') + '" data-lb="' + k + '" aria-label="' + esc(t(g.cap) || t(p.title)) + '"><img src="' + g.src + '" alt="' + esc(t(g.cap) || t(p.title)) + '" loading="lazy"></button>' + (g.cap ? '<figcaption>' + esc(t(g.cap)) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>' : '';
    var did = (p.did && (p.did[lang] || p.did.en)) || [];
    var techChips = (p.tech || []).map(function (tid) { var x = TECH[tid]; return '<a class="chip" href="#/skills/practice/' + tid + '">' + esc(t(x.name)) + dots(x.level) + '</a>'; }).join('');
    var report = p.report
      ? '<a class="report" href="' + p.report + '" target="_blank" rel="noopener">' + icon('doc', '') + '<div><b>' + esc(u('report')) + '</b><span>' + (p.reportLang === 'fr' ? esc(u('report_fr')) : '') + '</span></div></a>'
      : '<div class="report report--plain">' + icon('doc', '') + '<div>' + esc(u('no_report')) + '</div></div>';
    var html =
      '<div class="pd__head"><span class="kicker">' + esc(u(CAT[p.cat])) + '</span><h2 class="h-xl">' + esc(t(p.title)) + '</h2><p class="lead">' + esc(t(p.short)) + '</p>' +
      '<div class="pd__meta"><span><b>' + esc(u('course')) + '</b>' + esc(t(p.course)) + '</span><span><b>' + esc(u('date')) + '</b>' + esc(t(p.date)) + '</span><span><b>' + esc(u('team')) + '</b>' + esc(t(p.team)) + '</span></div></div>' +
      galHtml +
      '<div class="pd__grid mt-l"><div class="stack" style="gap:28px;align-content:start">' +
        '<div class="pd__block"><h3>' + esc(u('goal')) + '</h3><p>' + esc(t(p.goal)) + '</p></div>' +
        '<div class="pd__block"><h3>' + esc(u('did')) + '</h3><ul class="ticks">' + did.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul></div>' +
      '</div><div class="stack" style="gap:16px;align-content:start">' +
        '<div class="callout pd__block"><h3>' + esc(u('results')) + '</h3><p>' + esc(t(p.results)) + '</p></div>' +
        (p.learned ? '<div class="callout callout--warm pd__block"><h3>' + esc(u('learned')) + '</h3><p>' + esc(t(p.learned)) + '</p></div>' : '') +
        '<div class="pd__block"><h3>' + esc(u('techniques')) + '</h3><div class="chips">' + techChips + '</div></div>' +
        report +
      '</div></div>' +
      '<div class="pd__nav mt-l"><button data-go="' + prev.id + '">← <b>' + esc(t(prev.title)) + '</b></button><button class="next" data-go="' + next.id + '"><b>' + esc(t(next.title)) + '</b> →</button></div>';
    openSheet(u('p_title'), html, { back: true });
    $$('[data-go]', content).forEach(function (b) { b.addEventListener('click', function () { location.hash = '#/projects/' + b.getAttribute('data-go'); }); });
    $$('[data-lb]', content).forEach(function (b) { b.addEventListener('click', function () { var g = gal[+b.getAttribute('data-lb')]; openLightbox(g.src.replace('-800.', '-1600.').replace('-700.', '-1200.'), t(g.cap)); }); });
  }

  function viewSkills(tab, techId) {
    tab = tab || 'practice';
    var tabs = [['practice', 's_practice'], ['theory', 's_theory'], ['tools', 's_tools'], ['languages', 's_lang'], ['qualities', 's_qual']];
    var seg = '<div class="seg" role="group">' + tabs.map(function (x) { return '<a href="#/skills/' + x[0] + '" class="' + (x[0] === tab ? 'is-on' : '') + '"' + (x[0] === tab ? ' aria-current="true"' : '') + '>' + esc(u(x[1])) + '</a>'; }).join('') + '</div>';
    var body = '';
    if (tab === 'practice') {
      var legend = '<div class="legend"><span class="h-sm">' + esc(u('lv_title')) + '</span>' + [1, 2, 3].map(function (l) { return '<div>' + dots(l) + '<b>' + esc(u(LV[l])) + '</b><span>' + esc(u(LV[l] + 'd')) + '</span></div>'; }).join('') + '</div>';
      var detail = '';
      if (techId && TECH[techId]) {
        var x = TECH[techId], used = projectsUsing(techId);
        detail = '<div class="techdetail mt-m" id="techdetail"><span class="lvpill">' + dots(x.level) + esc(u(LV[x.level])) + '</span><h3>' + esc(t(x.name)) + '</h3><p>' + esc(t(x.d)) + '</p>' +
          (used.length ? '<div class="h-sm mt-s">' + esc(u('used_in')) + '</div><div class="chips">' + used.map(function (p) { return '<a class="chip" href="#/projects/' + p.id + '">' + esc(t(p.title)) + '</a>'; }).join('') + '</div>' +
            '<div><a class="btn btn--primary btn--sm mt-s" href="#/projects/filter/' + techId + '">' + esc(u('see_projects')) + ' →</a></div>' : '') + '</div>';
      } else {
        detail = '<p class="mt-m" style="color:var(--muted)">' + esc(u('click_tech')) + '</p>';
      }
      var groups = TECH_GROUPS.map(function (g) {
        var items = Object.keys(TECH).filter(function (k) { return TECH[k].g === g.id; });
        return '<div class="techgroup"><h3>' + esc(t(g.name)) + '</h3><div class="chips">' + items.map(function (k) { return '<a class="chip' + (k === techId ? ' is-on' : '') + '" href="#/skills/practice/' + k + '">' + esc(t(TECH[k].name)) + dots(TECH[k].level) + '</a>'; }).join('') + '</div></div>';
      }).join('');
      body = '<div class="mt-m">' + legend + '</div>' + detail + '<div class="techgrid mt-m">' + groups + '</div>';
    } else if (tab === 'theory') {
      var legendT = '<div class="legend"><span class="h-sm">' + esc(u('lv_title')) + '</span>' + [1, 2, 3].map(function (l) { return '<div>' + dots(l) + '<b>' + esc(u(LV[l])) + '</b></div>'; }).join('') + '</div>';
      var sw = '<div class="sw mt-m"><div class="is-strong"><b>' + esc(u('th_box')) + '</b>' + esc(u('th_strong')) + '</div><div class="is-weak"><b>&nbsp;</b>' + esc(u('th_weak')) + '</div></div>';
      body = '<div class="mt-m">' + legendT + '</div>' + sw + '<div class="cards2 mt-m">' + THEORY.map(function (th) {
        var list = th.courses[lang] || th.courses.en;
        return '<div class="box"><span class="lvpill">' + dots(th.level) + esc(u(LV[th.level])) + '</span><h3>' + esc(t(th.name)) + '</h3><div class="chips">' + list.map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('') + '</div><p>' + esc(t(th.can)) + '</p></div>';
      }).join('') + '</div>';
    } else if (tab === 'tools') {
      body = '<h3 class="h-md mt-m">' + esc(u('software')) + '</h3><div class="cards2 mt-s">' + TOOLS.software.map(function (s) { return '<div class="box"><h3>' + esc(s.name) + '</h3><p>' + esc(t(s.d)) + '</p></div>'; }).join('') + '</div>' +
        '<h3 class="h-md mt-l">' + esc(u('instruments')) + '</h3><ul class="list-plain mt-s">' + (TOOLS.instruments[lang] || TOOLS.instruments.en).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<h3 class="h-md mt-l">' + esc(u('certificates')) + '</h3><ul class="list-plain mt-s">' + (TOOLS.certificates[lang] || TOOLS.certificates.en).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
    } else if (tab === 'languages') {
      body = '<div class="mt-m">' + window.LANGS.map(function (l) {
        return '<div class="langrow"><span class="fl">' + FLAGS[l.flag] + '</span><h3>' + esc(t(l.name)) + '<span class="dots">' + Array.apply(null, Array(6)).map(function (_, k) { return '<i class="' + (k < l.level ? 'on' : '') + '"></i>'; }).join('') + '</span></h3><span class="lvl">' + esc(t(l.label)) + '</span><p>' + esc(t(l.d)) + '</p></div>';
      }).join('') + '</div><p class="mt-m" style="color:var(--faint);font-size:14px">' + esc(u('cefr')) + '</p>';
    } else if (tab === 'qualities') {
      body = '<div class="cards2 mt-m">' + QUALITIES.map(function (q) { return '<div class="box"><span class="box__icon">' + icon(q.icon, '') + '</span><h3>' + esc(t(q.name)) + '</h3><p>' + esc(t(q.d)) + '</p></div>'; }).join('') + '</div>';
    }
    var html = '<div class="stack"><h2 class="h-xl">' + esc(u('s_title')) + '</h2><p class="lead">' + esc(u('s_intro')) + '</p></div><div class="mt-m">' + seg + '</div>' + body;
    var keep = isOpen && titleEl.textContent === u('s_title');
    openSheet(u('s_title'), html, { keepScroll: keep });
    if (techId) { var td = $('#techdetail'); if (td && keep) td.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  }

  function tlItem(e, isEdu) {
    var links = '';
    if (e.link) links += '<a class="chip" href="' + e.link + '" target="_blank" rel="noopener">' + esc(u('programme')) + ' ↗</a>';
    if (e.report) links += '<a class="chip" href="' + e.report + '" target="_blank" rel="noopener">' + icon('doc', 'i') + esc(u('report')) + ' · ' + esc(u('report_fr')) + '</a>';
    var ev = '';
    if (e.evaluation) {
      ev = '<div class="evalcard"><h4>' + esc(u('eval_title')) + '</h4><table>' + EVALUATION.rows.map(function (r) { return '<tr><td>' + esc(t(r)) + '</td><td>' + esc(t(EVALUATION.grade)) + '</td></tr>'; }).join('') + '</table><q>' + esc(EVALUATION.comment) + '</q><small>' + esc(t(EVALUATION.note)) + '</small></div>';
    }
    var sk = e.skills ? '<div class="tl__skills"><span class="h-sm">' + esc(u('skills_gained')) + '</span><div class="chips">' + (e.skills[lang] || e.skills.en).map(function (x) { return '<span class="chip">' + esc(x) + '</span>'; }).join('') + '</div></div>' : '';
    return '<div class="tl' + (e.now ? ' is-now' : '') + '"><span class="tl__years">' + esc(t(e.years)) + '</span><h3>' + esc(t(e.title)) + '</h3><div class="tl__where">' + esc(t(e.where)) + '</div><p>' + esc(t(e.d)) + '</p>' + sk + (links ? '<div class="tl__links">' + links + '</div>' : '') + ev + '</div>';
  }
  function viewJourney(tab) {
    tab = tab || 'education';
    var tabs = [['education', 'j_edu'], ['experience', 'j_exp'], ['beyond', 'j_beyond']];
    var seg = '<div class="seg" role="group">' + tabs.map(function (x) { return '<a href="#/journey/' + x[0] + '" class="' + (x[0] === tab ? 'is-on' : '') + '"' + (x[0] === tab ? ' aria-current="true"' : '') + '>' + esc(u(x[1])) + '</a>'; }).join('') + '</div>';
    var data = tab === 'education' ? EDUCATION : tab === 'experience' ? EXPERIENCE : BEYOND;
    var html = '<div class="stack"><h2 class="h-xl">' + esc(u('j_title')) + '</h2></div><div class="mt-m">' + seg + '</div><div class="timeline mt-l">' + data.map(function (e) { return tlItem(e, tab === 'education'); }).join('') + '</div>';
    openSheet(u('j_title'), html, { keepScroll: false });
  }

  function viewAbout() {
    var story = (ABOUT.story[lang] || ABOUT.story.en).map(function (s) { return '<p>' + esc(s) + '</p>'; }).join('');
    var mist = (ABOUT.mistakes[lang] || ABOUT.mistakes.en).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    var quals = QUALITIES.map(function (q) { return '<a class="chip" href="#/skills/qualities">' + esc(t(q.name)) + '</a>'; }).join('');
    var html = '<div class="about"><aside class="about__side"><img src="assets/img/portrait.jpg" alt="Sérgio Dias Costa"><div class="stack" style="gap:8px"><strong style="font-size:19px">Sérgio Dias Costa</strong><span style="color:var(--muted);font-size:15px">M1 · ' + esc(u('hero_meta')) + '</span>' +
      '<ul class="origins" style="justify-content:flex-start;margin-top:6px">' + [['pt', 'o_born'], ['lu', 'o_raised'], ['fr', 'o_study']].map(function (o) { return '<li>' + FLAGS[o[0]] + esc(u(o[1])) + '</li>'; }).join('') + '</ul>' +
      '<div class="chips mt-s"><a class="chip" href="' + cvHref() + '" download>' + icon('down', 'i') + esc(u('cv_title')) + '</a><a class="chip" href="#/documents">' + icon('doc', 'i') + esc(u('nav_docs')) + '</a><a class="chip" href="#/contact">' + icon('mail', 'i') + esc(u('nav_contact')) + '</a></div></div></aside>' +
      '<div class="stack" style="gap:36px"><div><h2 class="h-xl">' + esc(u('a_title')) + '</h2></div>' +
      '<section><div class="h-sm">' + esc(u('a_story_h')) + '</div><div class="story mt-s">' + story + '</div></section>' +
      '<section class="callout"><div class="pd__block"><h3>' + esc(u('a_look_h')) + '</h3><p>' + esc(t(ABOUT.look)) + '</p></div></section>' +
      '<section><div class="h-sm">' + esc(u('a_strength_h')) + '</div><div class="chips mt-s">' + quals + '</div></section>' +
      '<section><div class="h-sm">' + esc(u('a_after_h')) + '</div><p class="mt-s" style="font-size:17px">' + esc(u('plan_intro')) + '</p><div class="plan mt-s">' +
        [ABOUT.plan.teach, ABOUT.plan.rd].map(function (x, k) { return '<div class="box"><span class="box__icon">' + icon(k ? 'spark' : 'chat', '') + '</span><h3>' + esc(t(x.h)) + '</h3><p>' + esc(t(x.p)) + '</p></div>'; }).join('') + '</div></section>' +
      '<section class="callout callout--warm"><div class="pd__block"><h3>' + esc(u('a_mist_h')) + '</h3><ul class="ticks">' + mist + '</ul></div></section>' +
      '<section><div class="h-sm">' + esc(u('a_why_h')) + '</div><p class="mt-s" style="font-size:17px">' + esc(t(ABOUT.why)) + '</p></section>' +
      '</div></div>';
    openSheet(u('a_title'), html);
  }

  function viewHobbies() {
    var html = '<div class="stack"><h2 class="h-xl">' + esc(u('h_title')) + '</h2><p class="lead">' + esc(u('h_intro')) + '</p></div><div class="hobbygrid mt-m">' + HOBBIES.map(function (h) { return '<div class="hob"><span class="box__icon">' + icon(h.icon, '') + '</span><h3>' + esc(t(h.name)) + '</h3><p>' + esc(t(h.d)) + '</p></div>'; }).join('') + '</div>';
    html += '<div class="mt-m"><a class="btn btn--ghost btn--sm" href="#/travel">' + icon('plane', 'i') + esc(u('tr_title')) + ' →</a></div>';
    openSheet(u('h_title'), html);
  }

  function viewTravel() {
    var html = '<div class="stack"><h2 class="h-xl">' + esc(u('tr_title')) + '</h2><p class="lead">' + esc(u('tr_intro')) + '</p></div><div class="tgrid mt-m">' + TRAVEL.map(function (c, k) {
      var places = (c.places || []).map(function (pl) { return '<span class="chip">' + esc(t(pl.n)) + (pl.d ? ' <small>· ' + esc(t(pl.d)) + '</small>' : '') + '</span>'; }).join('');
      return '<div class="country' + (k < 1 ? ' country--home' : '') + '"><div class="country__head"><span class="fl">' + FLAGS[c.flag] + '</span><h3>' + esc(t(c.name)) + '</h3></div><p>' + esc(t(c.note)) + '</p>' + (places ? '<div class="chips">' + places + '</div>' : '') + '</div>';
    }).join('') + '</div>';
    openSheet(u('tr_title'), html);
  }

  function viewContact() {
    var html = '<div class="stack"><h2 class="h-xl">' + esc(u('c_title')) + '</h2><p class="lead">' + esc(u('c_intro')) + '</p></div>' +
      '<div class="contactgrid mt-m">' +
        '<div class="cbox"><span class="h-sm">' + icon('mail', 'i') + esc(u('c_email')) + '</span><a href="mailto:' + SITE.email + '">' + SITE.email + '</a><button class="copybtn" data-copy="' + SITE.email + '">' + esc(u('copy')) + '</button></div>' +
        '<div class="cbox"><span class="h-sm">' + icon('phone', 'i') + esc(u('c_phone')) + '</span><a href="tel:' + SITE.phoneHref + '">' + SITE.phone + '</a><button class="copybtn" data-copy="' + SITE.phone + '">' + esc(u('copy')) + '</button></div>' +
        '<div class="cbox"><span class="h-sm">' + LI + esc(u('c_linkedin')) + '</span><a href="' + SITE.linkedin + '" target="_blank" rel="noopener">' + SITE.linkedinShort + '</a></div>' +
        '<div class="cbox"><span class="h-sm">' + icon('pin', 'i') + esc(u('c_based')) + '</span><span class="val">' + esc(u('c_based_v')) + '</span></div>' +
      '</div>' +
      '<div class="chips mt-m"><a class="btn btn--primary btn--sm" href="' + SITE.cv.en + '" download>' + icon('down', 'i') + esc(u('cv_en')) + '</a><a class="btn btn--ghost btn--sm" href="' + SITE.cv.fr + '" download>' + icon('down', 'i') + esc(u('cv_fr')) + '</a><a class="btn btn--ghost btn--sm" href="#/documents">' + icon('doc', 'i') + esc(u('nav_docs')) + ' →</a></div>';
    openSheet(u('c_title'), html);
    $$('[data-copy]', content).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-copy');
        var done = function () { b.textContent = u('copied') + ' ✓'; b.classList.add('is-done'); setTimeout(function () { b.textContent = u('copy'); b.classList.remove('is-done'); }, 1800); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, done); else done();
      });
    });
  }

  function docCard(href, title, meta, extra, dl) {
    return '<div class="doc"><a class="doc__main" href="' + href + '"' + (dl ? ' download' : ' target="_blank" rel="noopener"') + '>' + icon(dl ? 'down' : 'doc', '') + '<div><b>' + esc(title) + '</b>' + (meta ? '<span>' + esc(meta) + '</span>' : '') + '</div></a>' + (extra || '') + '</div>';
  }
  function viewDocs() {
    var L = { en: 'English', fr: 'Français', de: 'Deutsch', pt: 'Português' };
    var cvs = docCard(SITE.cv.en, u('cv_en'), 'PDF · English', '', true) + docCard(SITE.cv.fr, u('cv_fr'), 'PDF · Français', '', true);
    var pf = DOCS.portfolio ? docCard(DOCS.portfolio[lang] || DOCS.portfolio.en, u('d_pdf_t'), 'PDF · ' + L[DOCS.portfolio[lang] ? lang : 'en'], '<div class="doc__langs">' + Object.keys(DOCS.portfolio).map(function (k) { return '<a href="' + DOCS.portfolio[k] + '" download' + (k === lang ? ' class="is-on"' : '') + '>' + k.toUpperCase() + '</a>'; }).join('') + '</div>', true) : '';
    var reps = DOCS.reports.map(function (r) {
      var p = r.project ? projById(r.project) : null;
      var title = p ? t(p.title) : t(r.title);
      var meta = 'PDF · ' + u(r.kind === 'group' ? 'd_group' : 'd_indiv') + ' · ' + u('report_fr');
      var extra = p ? '<a class="doc__link" href="#/projects/' + p.id + '">' + esc(u('d_see')) + ' →</a>' : '<a class="doc__link" href="#/journey/experience">' + esc(u('j_title')) + ' →</a>';
      return docCard(r.href, title, meta, extra);
    }).join('');
    var evals = '<div class="doc"><a class="doc__main" href="#/journey/experience">' + icon('check', '') + '<div><b>' + esc(u('d_eval_t')) + '</b><span>' + esc(u('d_eval_p')) + '</span></div></a></div>';
    var dips = DOCS.diplomas.length ? '<h3 class="h-md mt-l">' + esc(u('d_dipl')) + '</h3><div class="docgrid mt-s">' + DOCS.diplomas.map(function (d) { return docCard(d.href, t(d.title), d.year ? String(d.year) : ''); }).join('') + '</div>' : '';
    var html = '<div class="stack"><h2 class="h-xl">' + esc(u('d_title')) + '</h2><p class="lead">' + esc(u('d_intro')) + '</p></div>' +
      '<h3 class="h-md mt-l">' + esc(u('d_cv')) + '</h3><div class="docgrid mt-s">' + cvs + pf + '</div>' +
      '<h3 class="h-md mt-l">' + esc(u('d_reports')) + '</h3><div class="docgrid mt-s">' + reps + '</div>' +
      dips +
      '<h3 class="h-md mt-l">' + esc(u('d_eval')) + '</h3><div class="docgrid mt-s">' + evals + '</div>';
    openSheet(u('d_title'), html);
  }

  /* ---------- Router ---------- */
  function route() {
    if (location.hash.indexOf('#/') !== 0) { if (isOpen) closeSheet(); return; }
    var parts = location.hash.slice(2).split('/').filter(Boolean);
    switch (parts[0]) {
      case 'projects':
        if (parts[1] === 'filter' && TECH[parts[2]]) viewProjects(parts[2]);
        else if (parts[1]) viewProject(parts[1]);
        else viewProjects();
        break;
      case 'skills': viewSkills(parts[1], parts[2]); break;
      case 'journey': viewJourney(parts[1]); break;
      case 'about': viewAbout(); break;
      case 'hobbies': viewHobbies(); break;
      case 'travel': viewTravel(); break;
      case 'contact': viewContact(); break;
      case 'documents': viewDocs(); break;
      default: if (isOpen) closeSheet();
    }
  }
  window.addEventListener('hashchange', route);

  /* ---------- Lightbox ---------- */
  var lb = $('#lightbox');
  var lbReturn = null;
  function openLightbox(src, cap) { lbReturn = document.activeElement; $('img', lb).src = src; $('img', lb).alt = cap || ''; $('figcaption', lb).textContent = cap || ''; lb.hidden = false; $('.lightbox__close', lb).focus(); }
  function closeLightbox() { lb.hidden = true; $('img', lb).src = ''; if (lbReturn && lbReturn.focus) lbReturn.focus({ preventScroll: true }); }
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.lightbox__close')) closeLightbox(); });

  /* ---------- Language buttons (top bar + inside panels) ---------- */
  var sl = $('#sheetLangs'), hl = $('.topbar .langs');
  if (sl && hl) sl.innerHTML = hl.innerHTML.replace(/id="c(gb|fr|de|pt)"/g, 'id="s$1"').replace(/url\(#c(gb|fr|de|pt)\)/g, 'url(#s$1)');
  $$('.flag').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = b.getAttribute('data-lang'); if (l === lang) return;
      lang = l; store('lang', l);
      try { var url = new URL(location.href); if (url.searchParams.has('lang')) { url.searchParams.set('lang', l); history.replaceState(null, '', url); } } catch (e) {}
      document.body.classList.remove('lang-swap'); void document.body.offsetWidth; document.body.classList.add('lang-swap');
      applyStatic(); renderHome();
      if (isOpen) route();
    });
  });

  /* ---------- Rail arrows ---------- */
  var rail = $('#rail');
  $$('[data-rail]').forEach(function (b) {
    b.addEventListener('click', function () {
      var c = rail.querySelector('.card'); var step = c ? c.getBoundingClientRect().width + 18 : 320;
      rail.scrollBy({ left: step * +b.getAttribute('data-rail'), behavior: 'smooth' });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  function reveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(function (e, i) { e.style.transitionDelay = (e.closest('.bento') ? (i % 4) * 60 : 0) + 'ms'; io.observe(e); });
  }

  /* ---------- Floating contact button after the hero ---------- */
  function onScroll() { document.body.classList.toggle('scrolled', window.scrollY > 520); }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Start ---------- */
  applyStatic();
  renderHome();
  reveal();
  onScroll();
  route();
})();
