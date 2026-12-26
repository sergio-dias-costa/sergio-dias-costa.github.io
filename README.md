# Sérgio Dias Costa · Chemistry portfolio

Live site: https://sergio-dias-costa.github.io

Personal portfolio (EN · FR · DE · PT) of Sérgio Dias Costa, M1 student in Physical Chemistry & Materials at the University of Strasbourg.

- `index.html` – page structure
- `assets/js/content.js` – all texts in four languages (projects, skills, journey, hobbies, travel, documents)
- `assets/js/app.js` – panels, language switch, navigation
- `assets/css/style.css` – design
- `assets/img`, `assets/docs` – photos, reports, CVs and the PDF versions of the portfolio
- `print.html` + `assets/js/print.js` + `assets/css/print.css` – printable version, built from the same texts
- `404.html` – page shown for a wrong link

## Updating

- **Texts:** edit `assets/js/content.js`. Every text has `en`, `fr`, `de` and `pt`.
- **A diploma or transcript:** put the PDF in `assets/docs/` (black out student number, date of birth and address first), then add a line to `DOCS.diplomas` at the end of `content.js`:
  `{ href: 'assets/docs/diploma-licence.pdf', year: 2026, title: { en: 'Bachelor’s diploma', fr: 'Diplôme de licence', de: 'Bachelorzeugnis', pt: 'Diploma de licenciatura' } }`
  A “Diplomas and transcripts” section then appears in Documents.
- **PDF versions:** after changing texts, open `https://sergio-dias-costa.github.io/print.html?lang=fr` (or `en`, `de`, `pt`), choose Print → Save as PDF (A4, background graphics on, headers and footers off, default margins; Chrome or Edge give the best result), and replace `assets/docs/Portfolio-Sergio-Dias-Costa-FR.pdf` (or EN, DE, PT).
- **Date at the bottom:** `SITE.updated` at the top of `content.js`.
- **After an update:** change the `?v=…` tag on the CSS/JS links in `index.html` (and `print.html`) so browsers load the new files at once.
