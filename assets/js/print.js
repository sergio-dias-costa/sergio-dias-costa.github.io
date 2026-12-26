/* Printable portfolio: builds one long A4 document from content.js. */
(function () {
  'use strict';
  var LANGS_OK = ['en', 'fr', 'de', 'pt'];
  var q = new URLSearchParams(location.search).get('lang');
  var lang = LANGS_OK.indexOf(q) > -1 ? q : 'en';
  var BASE = 'https://sergio-dias-costa.github.io/';
  function u(k) { return (UI[lang] && UI[lang][k]) || UI.en[k] || k; }
  function t(o) { if (o == null) return ''; if (typeof o === 'string') return o; return o[lang] != null ? o[lang] : o.en; }
  function esc(s) { s = String(s); if (lang === 'fr') s = s.replace(/ ([?!;:»%])/g, '\u202f$1').replace(/« /g, '«\u202f'); return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function abs(p) { return /^https?:/.test(p) ? p : BASE + p; }
  function dots(l, max) { var s = '<span class="lv">'; for (var i = 1; i <= (max || 3); i++) s += '<i class="' + (i <= l ? 'on' : '') + '"></i>'; return s + '</span>'; }
  function list(o) { return (o && (o[lang] || o.en)) || []; }

  var P = {
    en: { kicker: 'Portfolio', role: 'Master’s student in Physical Chemistry & Materials · Université de Strasbourg', online: 'Interactive version', contents: 'Contents', based: 'Based in', practice: 'Practical skills', theory: 'Theory', levels: 'Levels', page: 'Page', report: 'Report (PDF)', bar: 'Printable version of the portfolio', print: 'Print / Save as PDF', made: 'This PDF is generated from the website. The interactive version, with all photos and reports, is online.' },
    fr: { kicker: 'Portfolio', role: 'Étudiant en master Chimie physique et matériaux · Université de Strasbourg', online: 'Version interactive', contents: 'Sommaire', based: 'Basé à', practice: 'Compétences pratiques', theory: 'Théorie', levels: 'Niveaux', page: 'Page', report: 'Rapport (PDF)', bar: 'Version imprimable du portfolio', print: 'Imprimer / Enregistrer en PDF', made: 'Ce PDF est généré à partir du site. La version interactive, avec toutes les photos et les rapports, est en ligne.' },
    de: { kicker: 'Portfolio', role: 'Masterstudent in Physikalischer Chemie & Materialien · Université de Strasbourg', online: 'Interaktive Version', contents: 'Inhalt', based: 'Wohnort', practice: 'Praktische Kompetenzen', theory: 'Theorie', levels: 'Niveaus', page: 'Seite', report: 'Bericht (PDF)', bar: 'Druckversion des Portfolios', print: 'Drucken / Als PDF speichern', made: 'Dieses PDF wird aus der Website erzeugt. Die interaktive Version mit allen Fotos und Berichten ist online.' },
    pt: { kicker: 'Portfólio', role: 'Estudante de mestrado em Química-Física e Materiais · Université de Strasbourg', online: 'Versão interativa', contents: 'Índice', based: 'Onde estou', practice: 'Competências práticas', theory: 'Teoria', levels: 'Níveis', page: 'Página', report: 'Relatório (PDF)', bar: 'Versão para impressão do portfólio', print: 'Imprimir / Guardar em PDF', made: 'Este PDF é gerado a partir do site. A versão interativa, com todas as fotografias e relatórios, está online.' }
  }[lang];

  document.documentElement.lang = lang;
  document.title = 'Sérgio Dias Costa · ' + P.kicker;
  document.getElementById('sbText').textContent = P.bar;
  document.getElementById('sbPrint').textContent = P.print;

  var site = BASE.replace(/^https:\/\//, '').replace(/\/$/, '');
  var sections = [
    ['about', u('a_title')], ['projects', u('p_title')], ['skills', u('s_title')],
    ['journey', u('j_title')], ['life', u('h_title') + ' · ' + u('tr_title')], ['docs', u('d_title')]
  ];

  /* ---------- Cover ---------- */
  var origins = [['o_born'], ['o_raised'], ['o_study']].map(function (o) { return '<li>' + esc(u(o[0])) + '</li>'; }).join('');
  var cover =
    '<section class="cover">' +
      '<div class="cover__top"><span class="mark"><svg viewBox="0 0 32 32"><polygon points="16,3 27.3,9.5 27.3,22.5 16,29 4.7,22.5 4.7,9.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle cx="16" cy="16" r="4.2" fill="currentColor"/></svg></span>' + esc(P.kicker) + '</div>' +
      '<div class="cover__grid"><div>' +
        '<h1>Sérgio<br>Dias Costa</h1>' +
        '<p class="cover__role">' + esc(P.role) + '</p>' +
        '<p class="status"><span></span>' + esc(u('status')) + '</p>' +
        '<p class="cover__lead">' + esc(u('hero_sub')) + '</p>' +
        '<ul class="origins">' + origins + '</ul>' +
      '</div><img class="cover__photo" src="assets/img/portrait.jpg" alt=""></div>' +
      '<div class="cover__bottom">' +
        '<dl class="contact">' +
          '<div><dt>' + esc(u('c_email')) + '</dt><dd><a href="mailto:' + SITE.email + '">' + SITE.email + '</a></dd></div>' +
          '<div><dt>' + esc(u('c_phone')) + '</dt><dd><a href="tel:' + SITE.phoneHref + '">' + SITE.phone + '</a></dd></div>' +
          '<div><dt>LinkedIn</dt><dd><a href="' + SITE.linkedin + '">' + SITE.linkedinShort + '</a></dd></div>' +
          '<div><dt>' + esc(P.online) + '</dt><dd><a href="' + BASE + '?lang=' + lang + '">' + site + '</a></dd></div>' +
          '<div><dt>' + esc(P.based) + '</dt><dd>' + esc(u('c_based_v')) + '</dd></div>' +
        '</dl>' +
        '<div class="toc"><h4>' + esc(P.contents) + '</h4><ol>' + sections.map(function (s) { return '<li><a href="#' + s[0] + '">' + esc(s[1]) + '</a></li>'; }).join('') + '</ol></div>' +
      '</div>' +
    '</section>';

  /* ---------- About ---------- */
  var about =
    '<section class="sec" id="about"><h2>' + esc(u('a_title')) + '</h2>' +
      '<div class="two"><div><h3 class="eyebrow">' + esc(u('a_story_h')) + '</h3>' + list(ABOUT.story).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<div><div class="callout"><h3 class="eyebrow">' + esc(u('a_look_h')) + '</h3><p>' + esc(t(ABOUT.look)) + '</p></div>' +
      '<h3 class="eyebrow mt">' + esc(u('a_strength_h')) + '</h3><div class="chips">' + QUALITIES.map(function (x) { return '<span>' + esc(t(x.name)) + '</span>'; }).join('') + '</div></div></div>' +
      '<h3 class="eyebrow mt">' + esc(u('a_after_h')) + '</h3><p>' + esc(u('plan_intro')) + '</p>' +
      '<div class="two">' + [ABOUT.plan.teach, ABOUT.plan.rd].map(function (x) { return '<div class="box"><h4>' + esc(t(x.h)) + '</h4><p>' + esc(t(x.p)) + '</p></div>'; }).join('') + '</div>' +
      '<div class="two mt"><div class="callout callout--warm"><h3 class="eyebrow">' + esc(u('a_mist_h')) + '</h3><ul class="ticks">' + list(ABOUT.mistakes).map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ul></div>' +
      '<div><h3 class="eyebrow">' + esc(u('a_why_h')) + '</h3><p>' + esc(t(ABOUT.why)) + '</p></div></div>' +
    '</section>';

  /* ---------- Projects ---------- */
  var projects = '<section class="sec" id="projects"><h2>' + esc(u('p_title')) + '</h2><p class="lead">' + esc(u('p_intro')) + '</p>' +
    PROJECTS.map(function (p) {
      var img = p.img ? '<img class="proj__img' + (p.fit === 'contain' ? ' is-contain' : '') + '" src="' + p.img + '" alt="">' : '';
      var tech = (p.tech || []).map(function (id) { var x = TECH[id]; return '<span>' + esc(t(x.name)) + dots(x.level) + '</span>'; }).join('');
      var rep = p.report ? '<a class="replink" href="' + abs(p.report) + '">' + esc(P.report) + (p.reportLang === 'fr' ? ' · ' + esc(u('report_fr')) : '') + ' ↗</a>' : '';
      return '<article class="proj">' +
        '<header class="proj__head"><div><span class="eyebrow">' + esc(u({ lab: 'f_lab', model: 'f_model', talk: 'f_talk' }[p.cat])) + '</span><h3>' + esc(t(p.title)) + '</h3><p class="proj__short">' + esc(t(p.short)) + '</p>' +
          '<p class="meta"><b>' + esc(u('course')) + '</b> ' + esc(t(p.course)) + ' &nbsp;·&nbsp; <b>' + esc(u('date')) + '</b> ' + esc(t(p.date)) + ' &nbsp;·&nbsp; <b>' + esc(u('team')) + '</b> ' + esc(t(p.team)) + '</p></div>' + img + '</header>' +
        '<div class="two two--proj"><div>' +
          '<h4>' + esc(u('goal')) + '</h4><p>' + esc(t(p.goal)) + '</p>' +
          '<h4>' + esc(u('did')) + '</h4><ul class="ticks">' + list(p.did).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>' +
        '</div><div>' +
          '<div class="callout"><h4>' + esc(u('results')) + '</h4><p>' + esc(t(p.results)) + '</p></div>' +
          (p.learned ? '<div class="callout callout--warm"><h4>' + esc(u('learned')) + '</h4><p>' + esc(t(p.learned)) + '</p></div>' : '') +
          '<h4>' + esc(u('techniques')) + '</h4><div class="chips chips--lv">' + tech + '</div>' + rep +
        '</div></div></article>';
    }).join('') + '</section>';

  /* ---------- Skills ---------- */
  var legend = '<div class="legend"><b>' + esc(P.levels) + '</b>' + [1, 2, 3].map(function (l) { return '<span>' + dots(l) + '<b>' + esc(u('lv' + l)) + '</b> ' + esc(u('lv' + l + 'd')) + '</span>'; }).join('') + '</div>';
  var groups = TECH_GROUPS.map(function (g) {
    var items = Object.keys(TECH).filter(function (k) { return TECH[k].g === g.id; });
    return '<div class="tgroup"><h4>' + esc(t(g.name)) + '</h4><ul>' + items.map(function (k) { var x = TECH[k]; return '<li><span>' + esc(t(x.name)) + '</span>' + dots(x.level) + '</li>'; }).join('') + '</ul></div>';
  }).join('');
  var theory = THEORY.map(function (th) {
    return '<div class="box box--th"><div class="box__row"><h4>' + esc(t(th.name)) + '</h4>' + dots(th.level) + '</div><p class="small">' + list(th.courses).map(esc).join(' · ') + '</p><p>' + esc(t(th.can)) + '</p></div>';
  }).join('');
  var langs = window.LANGS.map(function (l) { return '<tr><td><b>' + esc(t(l.name)) + '</b></td><td class="nowrap">' + esc(t(l.label)) + '</td><td>' + esc(t(l.d)) + '</td></tr>'; }).join('');
  var skills = '<section class="sec" id="skills"><h2>' + esc(u('s_title')) + '</h2><p class="lead">' + esc(u('s_intro')) + '</p>' +
    '<h3 class="h3">' + esc(P.practice) + '</h3>' + legend + '<div class="tgrid">' + groups + '</div>' +
    '<div class="pb"></div><h3 class="h3">' + esc(P.theory) + '</h3>' +
    '<div class="sw"><p><b>' + esc(u('th_box')) + '</b></p><p>' + esc(u('th_strong')) + '</p><p>' + esc(u('th_weak')) + '</p></div>' +
    '<div class="grid2">' + theory + '</div>' +
    '<h3 class="h3">' + esc(u('s_tools')) + '</h3><div class="grid2">' + TOOLS.software.map(function (s) { return '<div class="box"><h4>' + esc(s.name) + '</h4><p>' + esc(t(s.d)) + '</p></div>'; }).join('') + '</div>' +
    '<div class="two mt"><div><h4>' + esc(u('instruments')) + '</h4><ul class="plain">' + list(TOOLS.instruments).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' +
    '<div><h4>' + esc(u('certificates')) + '</h4><ul class="plain">' + list(TOOLS.certificates).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>' +
    '<h3 class="h3">' + esc(u('s_lang')) + '</h3><table class="tbl">' + langs + '</table><p class="small">' + esc(u('cefr')) + '</p>' +
    '<h3 class="h3">' + esc(u('s_qual')) + '</h3><div class="grid3">' + QUALITIES.map(function (x) { return '<div class="box"><h4>' + esc(t(x.name)) + '</h4><p>' + esc(t(x.d)) + '</p></div>'; }).join('') + '</div>' +
    '</section>';

  /* ---------- Journey ---------- */
  function tl(e) {
    var sk = e.skills ? '<div class="chips chips--sm"><em>' + esc(u('skills_gained')) + ':</em>' + list(e.skills).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' : '';
    var ev = e.evaluation ? '<table class="tbl tbl--eval"><caption>' + esc(u('eval_title')) + '</caption>' + EVALUATION.rows.map(function (r) { return '<tr><td>' + esc(t(r)) + '</td><td class="good">' + esc(t(EVALUATION.grade)) + '</td></tr>'; }).join('') + '</table><p class="small">' + esc(EVALUATION.comment) + ' · ' + esc(t(EVALUATION.note)) + '</p>' : '';
    var links = (e.link ? '<a class="replink" href="' + e.link + '">' + esc(u('programme')) + ' ↗</a>' : '') + (e.report ? '<a class="replink" href="' + abs(e.report) + '">' + esc(P.report) + ' · ' + esc(u('report_fr')) + ' ↗</a>' : '');
    return '<div class="tl"><div class="tl__when">' + esc(t(e.years)) + '</div><div><h4>' + esc(t(e.title)) + '</h4><div class="tl__where">' + esc(t(e.where)) + '</div><p>' + esc(t(e.d)) + '</p>' + sk + links + ev + '</div></div>';
  }
  var journey = '<section class="sec" id="journey"><h2>' + esc(u('j_title')) + '</h2>' +
    '<h3 class="h3">' + esc(u('j_edu')) + '</h3>' + EDUCATION.map(tl).join('') +
    '<h3 class="h3">' + esc(u('j_exp')) + '</h3>' + EXPERIENCE.map(tl).join('') +
    '<h3 class="h3">' + esc(u('j_beyond')) + '</h3>' + BEYOND.map(tl).join('') + '</section>';

  /* ---------- Hobbies & travel ---------- */
  var life = '<section class="sec" id="life"><h2>' + esc(u('h_title')) + '</h2><p class="lead">' + esc(u('h_intro')) + '</p>' +
    '<div class="grid2">' + HOBBIES.map(function (h) { return '<div class="box"><h4>' + esc(t(h.name)) + '</h4><p>' + esc(t(h.d)) + '</p></div>'; }).join('') + '</div>' +
    '<h3 class="h3">' + esc(u('tr_title')) + '</h3><p>' + esc(u('tr_intro')) + '</p>' +
    '<div class="grid2">' + TRAVEL.map(function (c) { var pl = (c.places || []).map(function (x) { return esc(t(x.n)) + (x.d ? ' (' + esc(t(x.d)) + ')' : ''); }).join(' · '); return '<div class="box"><h4>' + esc(t(c.name)) + '</h4><p>' + esc(t(c.note)) + '</p>' + (pl ? '<p class="small">' + pl + '</p>' : '') + '</div>'; }).join('') + '</div></section>';

  /* ---------- Documents ---------- */
  var docs = [[u('cv_en'), SITE.cv.en], [u('cv_fr'), SITE.cv.fr]].concat(DOCS.reports.map(function (r) {
    var p = null; for (var i = 0; i < PROJECTS.length; i++) if (PROJECTS[i].id === r.project) p = PROJECTS[i];
    return [(p ? t(p.title) : t(r.title)) + ' · ' + u(r.kind === 'group' ? 'd_group' : 'd_indiv'), r.href];
  })).concat(DOCS.diplomas.map(function (d) { return [t(d.title), d.href]; }));
  var docsHtml = '<section class="sec sec--docs" id="docs"><h2>' + esc(u('d_title')) + '</h2><ul class="doclist">' +
    docs.map(function (d) { return '<li><b>' + esc(d[0]) + '</b><a href="' + abs(d[1]) + '">' + esc(abs(d[1]).replace('https://', '')) + '</a></li>'; }).join('') +
    '</ul><p class="small mt">' + esc(P.made) + ' <a href="' + BASE + '?lang=' + lang + '">' + site + '</a> · ' + esc(t(SITE.updated)) + '</p></section>';

  document.getElementById('doc').innerHTML = cover + about + projects + skills + journey + life + docsHtml;
  document.body.classList.add('ready');
})();
