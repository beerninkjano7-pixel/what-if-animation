// Erzeugt dist/Wirkungsgrad_Sprechskript.pdf (A4) aus script.js mit Playwright.
const path = require("path");
const { chromium } = require("playwright");
const SCRIPT = require("./script");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const words = (sc) => sc.text.join(" ").split(/\s+/).length;
const total = SCRIPT.reduce((a, sc) => a + words(sc), 0);
const per = (who) => SCRIPT.filter((s) => s.speaker === who).reduce((a, sc) => a + words(sc), 0);
const mins = (w) => `${Math.round(w / 130)}–${Math.round(w / 115)} min`;

const rows = SCRIPT.map((sc) => `<tr><td>${sc.nr}</td><td>${esc(sc.title)}</td><td><span class="badge ${sc.speaker}">${sc.speaker}</span></td><td>${sc.dauer}</td></tr>`).join("");
const sections = SCRIPT.map((sc) => `
  <section>
    <div class="head">
      <div class="nr">Folie ${sc.nr}</div>
      <h2>${esc(sc.title)}</h2>
      <div class="meta"><span class="badge ${sc.speaker}">${sc.speaker}</span><span class="dur">${sc.dauer}</span></div>
    </div>
    ${sc.text.map((p) => `<p>${esc(p)}</p>`).join("")}
  </section>`).join("");

const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>Wirkungsgrad – Sprechskript</title>
<style>
  @page { size: A4; margin: 18mm 18mm 18mm 18mm; }
  * { box-sizing: border-box; }
  body { font-family: Carlito, Calibri, Arial, sans-serif; color: #10172A; font-size: 11.5pt; line-height: 1.5; margin: 0; }
  .cover { background: #070B16; color: #F2F6FF; border-radius: 10px; padding: 26px 30px; margin-bottom: 20px; }
  .kicker { color: #00D4C8; font-weight: 700; letter-spacing: 3px; font-size: 9.5pt; }
  .cover h1 { font-size: 30pt; margin: 6px 0 2px; }
  .cover .sub { color: #8FA0C2; font-size: 13pt; }
  .cover .stats { margin-top: 14px; display: flex; gap: 26px; font-size: 10.5pt; color: #C8D3EA; }
  .cover .stats b { color: #00D4C8; font-size: 15pt; display: block; }
  table { width: 100%; border-collapse: collapse; margin: 6px 0 18px; font-size: 10.5pt; }
  th { text-align: left; color: #5B6B8C; font-weight: 700; border-bottom: 2px solid #D7DEEC; padding: 5px 6px; }
  td { border-bottom: 1px solid #E6EBF4; padding: 5px 6px; }
  .badge { display: inline-block; padding: 1px 10px; border-radius: 99px; font-weight: 700; font-size: 9.5pt; color: #fff; }
  .badge.Ben { background: #2E7BFF; }
  .badge.Jano { background: #00A89E; }
  h3 { font-size: 12pt; margin: 4px 0; }
  .tips { background: #F2F6FC; border-radius: 8px; padding: 10px 14px; font-size: 10.5pt; }
  .tips ul { margin: 4px 0 0 18px; padding: 0; }
  section { break-inside: avoid; margin: 0 0 16px; padding: 14px 16px; border: 1px solid #E1E7F2; border-radius: 10px; }
  .head { display: grid; grid-template-columns: auto 1fr auto; align-items: baseline; gap: 10px; margin-bottom: 4px; }
  .nr { color: #00A89E; font-weight: 700; font-size: 9.5pt; letter-spacing: 2px; text-transform: uppercase; }
  h2 { font-size: 15pt; margin: 0; }
  .meta { display: flex; gap: 8px; align-items: center; }
  .dur { color: #5B6B8C; font-size: 10pt; }
  p { margin: 6px 0 0; }
  .pb { break-before: page; }
</style></head><body>
  <div class="cover">
    <div class="kicker">PHYSIK · KLASSE 10 · SPRECHSKRIPT</div>
    <h1>Wirkungsgrad</h1>
    <div class="sub">Wie effizient nutzen wir Energie? – Ben &amp; Jano</div>
    <div class="stats">
      <div><b>8 + Quiz</b>Inhaltsfolien (+ Quellenfolie)</div>
      <div><b>ca. 11 min</b>Gesamtsprechzeit</div>
      <div><b>Ben</b>Folien 1–4 + Quiz</div>
      <div><b>Jano</b>Folien 5–8</div>
    </div>
  </div>
  <h3>Ablauf</h3>
  <table><thead><tr><th>Folie</th><th>Thema</th><th>Sprecher</th><th>Dauer</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="tips"><b>Hinweise zum Vortrag</b>
    <ul>
      <li>Der Text ist eine Sprechvorlage, kein Ablesetext – sinngemäß und frei vortragen.</li>
      <li>Auf Folie 3 und 6 erscheinen die Rechenschritte per Klick nacheinander; erst klicken, dann erklären. Beim Quiz (Folie 9) erscheint die richtige Antwort erst beim Klick, also zuerst die Klasse raten lassen.</li>
      <li>Die Prozentwerte auf Folie 5 sind Richtwerte – das beim Vortrag ruhig betonen.</li>
      <li>Umfang: Ben ca. ${per("Ben")} Wörter, Jano ca. ${per("Jano")} Wörter, zusammen ${total} Wörter (ruhiges Sprechtempo: ${mins(total)}).</li>
    </ul>
  </div>
  <div class="pb"></div>
  ${sections}
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "load" });
  const out = path.join(__dirname, "dist", "Wirkungsgrad_Sprechskript.pdf");
  await page.pdf({ path: out, format: "A4", printBackground: true, displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: '<div style="font-size:8pt;color:#8FA0C2;width:100%;text-align:center;font-family:Arial">Wirkungsgrad · Sprechskript · Seite <span class="pageNumber"></span> / <span class="totalPages"></span></div>',
    margin: { top: "16mm", bottom: "18mm", left: "16mm", right: "16mm" } });
  await browser.close();
  console.log("wrote", out, "words:", total);
})();
