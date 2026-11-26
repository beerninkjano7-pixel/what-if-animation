# Wirkungsgrad – Physik-Präsentation (Ben & Jano, Klasse 10)

Fertige Dateien in `dist/`:

- `Wirkungsgrad_Praesentation.pptx`: 9 Folien (8 Inhalt + Quellen), 16:9, bearbeitbar, mit Sprechernotizen, Überblend-Übergängen und Klick-Animationen (Folie 3, 6, 8)
- `Wirkungsgrad_Praesentation.pdf`: PDF-Version der Folien
- `Wirkungsgrad_Sprechskript.pdf`: Sprechtext pro Folie mit Aufteilung Ben (1–4) und Jano (5–8)

Neu bauen: `npm install`, dann `PPTX_SKILL_DIR=<pfad zum pptx-skill> ./make.sh`
(braucht Node, Python 3, LibreOffice und Playwright).

- `build.js`: Folien (pptxgenjs)
- `assets.js`: Grafiken (SVG → PNG)
- `script.js`: Sprechtext
- `postprocess.py`: Übergänge, Animationen, deutsche Sprache
- `script_pdf.js`: Skript-PDF
