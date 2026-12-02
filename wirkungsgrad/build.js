// Baut Wirkungsgrad_Praesentation.pptx (16:9, 9 Folien) mit pptxgenjs.
const path = require("path");
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa");
const { buildAssets } = require("./assets");
const SCRIPT = require("./script");

const SKILL = process.env.PPTX_SKILL_DIR;
const { applyTheme } = require(path.join(SKILL, "scripts/apply_theme.js"));

const OUT = path.join(__dirname, "dist", "Wirkungsgrad_Praesentation.pptx");

// Dark deck: text1 (dk1) is the light text colour, background1 (lt1) the near-black.
const HEX = {
  text: "F2F6FF", bg: "070B16", muted: "8FA0C2", card: "0F1729",
  blue: "2E7BFF", turq: "00D4C8", amber: "FF8F3F", line: "22304F", card2: "15203A", white: "FFFFFF",
};
const THEME = {
  name: "Wirkungsgrad",
  headFontFace: "Calibri",
  bodyFontFace: "Calibri",
  colors: {
    dk1: HEX.text, lt1: HEX.bg, dk2: HEX.muted, lt2: HEX.card,
    accent1: HEX.blue, accent2: HEX.turq, accent3: HEX.amber, accent4: HEX.line, accent5: HEX.card2, accent6: HEX.white,
    hlink: HEX.turq, folHlink: HEX.blue,
  },
};

async function icon(Comp, color, size = 256) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color: "#" + color, size }));
  const buf = await sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

(async () => {
  const A = await buildAssets();
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
  pres.title = "Wirkungsgrad – Wie effizient nutzen wir Energie?";
  pres.author = "Ben und Jano";
  pres.subject = "Physik, Klasse 10";
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;
  const W = 13.333, M = 0.6;

  // ---------- Layouts ----------
  pres.defineSlideMaster({
    title: "TITEL",
    background: { color: HEX.bg },
    objects: [{ image: { data: A.title, x: 0, y: 0, w: W, h: 7.5 } }],
  });
  const footer = [
    { text: { text: "Wirkungsgrad  ·  Ben & Jano  ·  Physik", options: { x: M, y: 6.95, w: 6, h: 0.3, fontSize: 10, color: C.text2, margin: 0 } } },
  ];
  pres.defineSlideMaster({
    title: "INHALT",
    background: { color: HEX.bg },
    margin: [0.5, 0.6, 0.6, 0.6],
    objects: [
      ...footer,
      { placeholder: { options: { name: "kicker", type: "body", x: M, y: 0.42, w: 9, h: 0.32, fontSize: 13, bold: true, color: C.accent2, charSpacing: 3, margin: 0 }, text: "" } },
      { placeholder: { options: { name: "title", type: "title", x: M, y: 0.74, w: W - 2 * M, h: 0.8, fontSize: 38, bold: true, color: C.text1, margin: 0, valign: "top", align: "left" }, text: "" } },
    ],
    slideNumber: { x: W - M - 0.6, y: 6.95, w: 0.6, h: 0.3, fontSize: 10, color: HEX.muted, align: "right" },
  });

  const content = (sectionTitle, kicker, title) => {
    const s = pres.addSlide({ masterName: "INHALT", sectionTitle });
    s.addText(kicker.toUpperCase(), { placeholder: "kicker" });
    s.addText(title, { placeholder: "title" });
    return s;
  };
  const card = (s, name, x, y, w, h, fill = C.background2) =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: name, x, y, w, h, rectRadius: 0.14, fill: { color: fill }, line: { color: C.accent4, width: 0.75 } });
  const notes = (s, i) => {
    const sc = SCRIPT[i];
    s.addNotes(`Sprecher: ${sc.speaker} (${sc.dauer})\n\n` + sc.text.join("\n\n"));
  };

  // ---------- Folie 1: Titel ----------
  pres.addSection({ title: "Einstieg" });
  {
    const s = pres.addSlide({ masterName: "TITEL", sectionTitle: "Einstieg" });
    s.addText("PHYSIK  ·  KLASSE 10", { objectName: "Fach", isTextBox: true, x: M + 0.1, y: 1.9, w: 6, h: 0.4, fontSize: 14, bold: true, color: C.accent2, charSpacing: 4, margin: 0 });
    s.addText("Wirkungsgrad", { objectName: "Titel", isTextBox: true, x: M + 0.1, y: 2.35, w: 7.5, h: 1.5, fontSize: 80, bold: true, color: C.text1, margin: 0, valign: "middle" });
    s.addText("Wie effizient nutzen wir Energie?", { objectName: "Untertitel", isTextBox: true, x: M + 0.1, y: 3.85, w: 7.5, h: 0.6, fontSize: 28, color: C.text2, margin: 0 });
    s.addText([
      { text: "Ben", options: { bold: true, color: C.text1 } },
      { text: "  &  ", options: { color: C.accent2 } },
      { text: "Jano", options: { bold: true, color: C.text1 } },
    ], { objectName: "Namen", isTextBox: true, x: M + 0.1, y: 5.3, w: 5, h: 0.5, fontSize: 22, margin: 0 });
    notes(s, 0);
  }

  // ---------- Folie 2: Was bedeutet Wirkungsgrad? ----------
  pres.addSection({ title: "Grundlagen" });
  {
    const s = content("Grundlagen", "01 · Grundlagen", "Was bedeutet Wirkungsgrad?");
    const ix = M, iy = 1.95, sc = 8 / 1800; // image 8 x 4 in
    s.addImage({ data: A.sankey, x: ix, y: iy, w: 8, h: 4, altText: "Energieflussdiagramm: 100 % zugeführte Energie teilen sich in Nutzenergie und Verlustenergie" , objectName: "Energiefluss" });
    const px = (v) => ix + v * sc, py = (v) => iy + v * sc;
    s.addText([
      { text: "Zugeführte Energie", options: { fontSize: 15, bold: true, breakLine: true } },
      { text: "100 %", options: { fontSize: 30, bold: true } },
    ], { objectName: "Label Zufuhr", isTextBox: true, x: px(10), y: py(220), w: px(510) - px(10), h: 1.25, color: C.background1, align: "center", valign: "middle", margin: 0 });
    s.addText([
      { text: "Nutzenergie", options: { fontSize: 18, bold: true, breakLine: true } },
      { text: "z. B. 80 %", options: { fontSize: 30, bold: true } },
    ], { objectName: "Label Nutzen", isTextBox: true, x: px(700), y: py(170), w: px(1600) - px(700), h: 1.4, color: C.background1, align: "center", valign: "middle", margin: 0 });
    s.addText([
      { text: "Verlustenergie", options: { fontSize: 16, bold: true, color: C.accent3, breakLine: true } },
      { text: "Wärme, Schall · z. B. 20 %", options: { fontSize: 14, color: C.text2 } },
    ], { objectName: "Label Verlust", isTextBox: true, x: px(1170), y: py(560), w: 3.0, h: 0.75, valign: "top", margin: 0 });

    const bx = 9.05, bw = W - M - bx;
    const items = [
      ["Zugeführt", "die gesamte Energie, die ein Gerät aufnimmt", C.accent1],
      ["Nutzen", "der Teil, der in die gewünschte Energieform umgewandelt wird", C.accent2],
      ["Verlust", "der Rest – meist Wärme, oft auch Schall", C.accent3],
    ];
    items.forEach(([h, t, col], i) => {
      const y = 2.0 + i * 1.12;
      s.addShape(pres.shapes.OVAL, { objectName: `Punkt ${h}`, x: bx, y: y + 0.08, w: 0.22, h: 0.22, fill: { color: col }, line: { type: "none" } });
      s.addText([
        { text: h, options: { bold: true, fontSize: 18, color: C.text1, breakLine: true } },
        { text: t, options: { fontSize: 15, color: C.text2 } },
      ], { objectName: `Text ${h}`, isTextBox: true, x: bx + 0.4, y, w: bw - 0.4, h: 0.95, valign: "top", margin: 0 });
    });
    card(s, "Merksatz Karte", bx, 5.4, bw, 1.15, C.accent5);
    s.addText([
      { text: "Wirkungsgrad = ", options: { bold: true, color: C.accent2 } },
      { text: "Maß für die Effizienz einer Energieumwandlung", options: { color: C.text1 } },
    ], { objectName: "Merksatz", isTextBox: true, x: bx + 0.25, y: 5.4, w: bw - 0.5, h: 1.15, fontSize: 16, valign: "middle", margin: 0 });
    notes(s, 1);
  }

  // ---------- Folie 3: Die Formel ----------
  {
    const s = content("Grundlagen", "02 · Formel", "Die Formel");
    // Formula: η = Nutzenergie / zugeführte Energie · 100 %
    const fy = 2.05;
    s.addText("η", { objectName: "Formel Eta", isTextBox: true, x: M, y: fy, w: 0.9, h: 1.7, fontSize: 88, bold: true, color: C.accent2, margin: 0, valign: "middle", fontFace: "Cambria" });
    s.addText("=", { objectName: "Formel Gleich", isTextBox: true, x: M + 0.9, y: fy, w: 0.6, h: 1.7, fontSize: 48, color: C.text1, margin: 0, valign: "middle", align: "center" });
    s.addText("Nutzenergie", { objectName: "Formel Zaehler", isTextBox: true, x: M + 1.55, y: fy + 0.08, w: 3.4, h: 0.72, fontSize: 30, bold: true, color: C.text1, margin: 0, align: "center", valign: "bottom" });
    s.addShape(pres.shapes.LINE, { objectName: "Bruchstrich", x: M + 1.6, y: fy + 0.86, w: 3.3, h: 0, line: { color: C.text1, width: 2.5 } });
    s.addText("zugeführte Energie", { objectName: "Formel Nenner", isTextBox: true, x: M + 1.55, y: fy + 0.92, w: 3.4, h: 0.72, fontSize: 30, bold: true, color: C.text1, margin: 0, align: "center", valign: "top" });
    s.addText("· 100 %", { objectName: "Formel Prozent", isTextBox: true, x: M + 5.12, y: fy, w: 1.7, h: 1.7, fontSize: 32, bold: true, color: C.text1, margin: 0, valign: "middle" });

    const leg = [
      ["η (Eta)", "Wirkungsgrad – ohne Einheit, zwischen 0 und 100 %"],
      ["Nutzenergie", "Energie, die tatsächlich für den gewünschten Zweck verwendet wird"],
      ["Zugeführte Energie", "gesamte eingesetzte Energie"],
    ];
    leg.forEach(([h, t], i) => {
      const y = 4.2 + i * 0.78;
      s.addText(h, { objectName: `Legende ${i + 1} Begriff`, isTextBox: true, x: M, y, w: 2.3, h: 0.62, fontSize: 17, bold: true, color: C.accent2, margin: 0, valign: "top" });
      s.addText(t, { objectName: `Legende ${i + 1} Text`, isTextBox: true, x: M + 2.35, y, w: 4.6, h: 0.62, fontSize: 15, color: C.text2, margin: 0, valign: "top" });
    });

    // Example card
    const cx = 7.95, cw = W - M - cx, cy = 1.95, ch = 4.65;
    card(s, "Beispiel Karte", cx, cy, cw, ch);
    s.addText("BEISPIEL", { objectName: "Beispiel Kicker", isTextBox: true, x: cx + 0.35, y: cy + 0.3, w: 3, h: 0.3, fontSize: 12, bold: true, color: C.accent2, charSpacing: 3, margin: 0 });
    s.addText("Eine Maschine erhält 1000 J und gibt 800 J als Nutzenergie ab.", { objectName: "Beispiel Aufgabe", isTextBox: true, x: cx + 0.35, y: cy + 0.65, w: cw - 0.7, h: 0.8, fontSize: 16, color: C.text1, margin: 0, valign: "top" });
    const steps = [["①", "η = 800 J / 1000 J · 100 %"], ["②", "η = 0,8 · 100 %"]];
    steps.forEach(([n, t], i) => {
      const y = cy + 1.65 + i * 0.62;
      s.addText(n, { objectName: `Schritt ${i + 1} Nr`, isTextBox: true, x: cx + 0.35, y, w: 0.4, h: 0.5, fontSize: 18, color: C.accent1, margin: 0, valign: "middle" });
      s.addText(t, { objectName: `Schritt ${i + 1}`, isTextBox: true, x: cx + 0.8, y, w: cw - 1.15, h: 0.5, fontSize: 20, color: C.text1, margin: 0, valign: "middle" });
    });
    s.addShape(pres.shapes.LINE, { objectName: "Trennlinie", x: cx + 0.35, y: cy + 3.0, w: cw - 0.7, h: 0, line: { color: C.accent4, width: 1 } });
    s.addText([
      { text: "η = ", options: { fontSize: 30, color: C.text2 } },
      { text: "80 %", options: { fontSize: 54, bold: true, color: C.accent2 } },
    ], { objectName: "Beispiel Ergebnis", isTextBox: true, x: cx + 0.35, y: cy + 3.1, w: cw - 0.7, h: 1.2, margin: 0, valign: "middle" });
    notes(s, 2);
  }

  // ---------- Folie 4: Energieverluste ----------
  {
    const s = content("Grundlagen", "03 · Energieverluste", "Warum gibt es Energieverluste?");
    const ix = M, iy = 1.75, iw = 6.6, ih = iw * 900 / 1600, sc = iw / 1600;
    s.addImage({ data: A.motor, x: ix, y: iy, w: iw, h: ih, altText: "Elektromotor: elektrische Energie hinein, Bewegungsenergie heraus, Wärme und Schall als Verlust", objectName: "Motor Grafik" });
    const px = (v) => ix + v * sc, py = (v) => iy + v * sc;
    s.addText("Elektrische Energie", { objectName: "Motor Label Zufuhr", isTextBox: true, x: px(20), y: py(560), w: 1.9, h: 0.55, fontSize: 14, bold: true, color: C.accent1, margin: 0, valign: "top" });
    s.addText("Bewegung (Nutzen)", { objectName: "Motor Label Nutzen", isTextBox: true, x: px(1120), y: py(660), w: 1.95, h: 0.55, fontSize: 14, bold: true, color: C.accent2, margin: 0, valign: "top", align: "center" });
    s.addText("Wärme", { objectName: "Motor Label Waerme", isTextBox: true, x: px(1010), y: py(40), w: 1.2, h: 0.35, fontSize: 14, bold: true, color: C.accent3, margin: 0 });
    s.addText("Schall", { objectName: "Motor Label Schall", isTextBox: true, x: px(1070), y: py(760), w: 1.0, h: 0.35, fontSize: 14, bold: true, color: C.accent3, margin: 0 });

    // Energy conservation callout
    const ey = 5.65;
    card(s, "Energieerhaltung Karte", M, ey, iw, 1.05, C.accent5);
    s.addText([
      { text: "Energie verschwindet nicht – sie wird umgewandelt.", options: { bold: true, color: C.text1, fontSize: 16, breakLine: true } },
      { text: "1000 J zugeführt  =  800 J Nutzen  +  200 J Wärme & Schall", options: { color: C.accent2, fontSize: 16 } },
    ], { objectName: "Energieerhaltung", isTextBox: true, x: M + 0.25, y: ey, w: iw - 0.5, h: 1.05, valign: "middle", margin: 0 });

    const causes = [
      [fa.FaCompressArrowsAlt, "Reibung", "Bewegte Teile reiben aneinander – es entsteht Wärme."],
      [fa.FaBolt, "Elektrischer Widerstand", "Strom erwärmt Kabel und Spulen."],
      [fa.FaVolumeUp, "Schall", "Motoren brummen – auch Schall trägt Energie fort."],
    ];
    const rx = 7.75, rw = W - M - rx;
    for (let i = 0; i < causes.length; i++) {
      const [Ic, h, t] = causes[i];
      const y = 1.75 + i * 1.33;
      card(s, `Ursache ${i + 1} Karte`, rx, y, rw, 1.13);
      s.addShape(pres.shapes.OVAL, { objectName: `Ursache ${i + 1} Kreis`, x: rx + 0.25, y: y + 0.27, w: 0.6, h: 0.6, fill: { color: C.accent3, transparency: 82 }, line: { color: C.accent3, width: 1 } });
      s.addImage({ data: await icon(Ic, HEX.amber), x: rx + 0.4, y: y + 0.42, w: 0.3, h: 0.3, altText: h, objectName: `Ursache ${i + 1} Icon` });
      s.addText([
        { text: h, options: { bold: true, fontSize: 17, color: C.text1, breakLine: true } },
        { text: t, options: { fontSize: 14, color: C.text2 } },
      ], { objectName: `Ursache ${i + 1} Text`, isTextBox: true, x: rx + 1.05, y, w: rw - 1.25, h: 1.13, valign: "middle", margin: 0 });
    }
    s.addText([
      { text: "Energieerhaltungssatz: ", options: { bold: true, color: C.accent2 } },
      { text: "E", options: { color: C.text1 } }, { text: "zu", options: { subscript: true, color: C.text1 } },
      { text: " = E", options: { color: C.text1 } }, { text: "nutz", options: { subscript: true, color: C.text1 } },
      { text: " + E", options: { color: C.text1 } }, { text: "Verlust", options: { subscript: true, color: C.text1 } },
    ], { objectName: "Energieerhaltungssatz", isTextBox: true, x: rx, y: 5.75, w: rw, h: 0.9, fontSize: 18, valign: "middle", margin: 0 });
    notes(s, 3);
  }

  // ---------- Folie 5: Alltag ----------
  pres.addSection({ title: "Anwendung" });
  {
    const s = content("Anwendung", "04 · Alltag", "Wirkungsgrad im Alltag");
    s.addChart(pres.charts.BAR, [{ name: "Wirkungsgrad (ca.)", labels: ["Glühlampe", "Verbrennungsmotor (Pkw)", "LED-Lampe", "Elektromotor"], values: [5, 25, 35, 90] }], {
      objectName: "Diagramm Wirkungsgrade",
      x: M, y: 1.8, w: 7.2, h: 4.3, barDir: "bar", barGapWidthPct: 55,
      chartColors: [HEX.amber, HEX.amber, HEX.blue, HEX.turq], varyColors: true,
      catAxisOrientation: "maxMin", valAxisHidden: true, valAxisMinVal: 0, valAxisMaxVal: 100,
      valGridLine: { style: "none" }, catGridLine: { style: "none" },
      catAxisLabelColor: HEX.text, catAxisLabelFontSize: 15, catAxisLabelFontFace: "+mn-lt", catAxisLineShow: false,
      showValue: true, dataLabelPosition: "outEnd", dataLabelColor: HEX.text, dataLabelFontSize: 16, dataLabelFontBold: true, dataLabelFontFace: "+mn-lt",
      dataLabelFormatCode: '"ca. "0" %"', showLegend: false, showTitle: false,
      plotArea: { fill: { color: HEX.bg } },
    });
    s.addText("Richtwerte – tatsächliche Werte hängen vom Gerät und Betriebszustand ab. Typische Spannen: LED ca. 30–40 %, Benzinmotor ca. 20–30 %, Elektromotor ca. 80–95 %.", {
      objectName: "Hinweis Richtwerte", isTextBox: true, x: M, y: 6.15, w: 7.2, h: 0.6, fontSize: 11, color: C.text2, margin: 0, valign: "top" });

    const rx = 8.2, rw = W - M - rx;
    const facts = [
      ["≈ 95 %", "der Energie einer Glühlampe werden zu Wärme statt Licht.", C.accent3],
      ["≈ 7×", "so viel Licht liefert eine LED bei gleicher Energie wie eine Glühlampe.", C.accent1],
      ["≈ 3–4×", "höherer Wirkungsgrad: Elektromotor statt Benzinmotor.", C.accent2],
    ];
    facts.forEach(([big, t, col], i) => {
      const y = 1.8 + i * 1.5;
      card(s, `Fakt ${i + 1} Karte`, rx, y, rw, 1.3);
      s.addText(big, { objectName: `Fakt ${i + 1} Zahl`, isTextBox: true, x: rx + 0.25, y, w: 1.6, h: 1.3, fontSize: 28, bold: true, color: col, margin: 0, valign: "middle" });
      s.addText(t, { objectName: `Fakt ${i + 1} Text`, isTextBox: true, x: rx + 1.95, y, w: rw - 2.2, h: 1.3, fontSize: 15, color: C.text1, margin: 0, valign: "middle" });
    });
    notes(s, 4);
  }

  // ---------- Folie 6: Rechenbeispiel ----------
  {
    const s = content("Anwendung", "05 · Rechenbeispiel", "Rechenbeispiel: Elektromotor");
    s.addText("Ein Elektromotor nimmt 500 J Energie auf. Davon werden 400 J in nutzbare mechanische Energie umgewandelt. Berechne den Wirkungsgrad.", {
      objectName: "Aufgabe", isTextBox: true, x: M, y: 1.62, w: W - 2 * M, h: 0.6, fontSize: 16, color: C.text2, margin: 0, valign: "top" });
    const sub = (a, b, extra = {}) => [{ text: a, options: extra }, { text: b, options: { ...extra, subscript: true } }];
    const steps = [
      ["Gegeben", [...sub("E", "zu"), { text: " = 500 J", options: { breakLine: true } }, ...sub("E", "nutz"), { text: " = 400 J" }]],
      ["Gesucht", [{ text: "Wirkungsgrad η" }]],
      ["Formel", [{ text: "η = " }, ...sub("E", "nutz"), { text: " / " }, ...sub("E", "zu"), { text: " · 100 %" }]],
      ["Einsetzen", [{ text: "η = 400 J / 500 J · 100 %" }]],
      ["Rechnen", [{ text: "η = 0,8 · 100 %", options: { breakLine: true } }, { text: "(J kürzt sich weg)", options: { fontSize: 14, color: C.text2 } }]],
      ["Ergebnis", [{ text: "η = 80 %", options: { fontSize: 40, bold: true } }]],
    ];
    const gx = M, gy = 2.4, gap = 0.3, cw = (W - 2 * M - 2 * gap) / 3, ch = (6.75 - gy - gap) / 2;
    steps.forEach(([h, runs], i) => {
      const x = gx + (i % 3) * (cw + gap), y = gy + Math.floor(i / 3) * (ch + gap);
      const last = i === steps.length - 1;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: `Schritt ${i + 1} Karte`, x, y, w: cw, h: ch, rectRadius: 0.14,
        fill: { color: last ? C.accent2 : C.background2 }, line: { color: last ? C.accent2 : C.accent4, width: 0.75 } });
      s.addShape(pres.shapes.OVAL, { objectName: `Schritt ${i + 1} Kreis`, x: x + 0.3, y: y + 0.28, w: 0.5, h: 0.5,
        fill: { color: last ? C.background1 : C.accent1 }, line: { type: "none" } });
      s.addText(String(i + 1), { objectName: `Schritt ${i + 1} Nummer`, isTextBox: true, x: x + 0.3, y: y + 0.28, w: 0.5, h: 0.5, fontSize: 16, bold: true,
        color: last ? C.accent2 : C.text1, align: "center", valign: "middle", margin: 0 });
      s.addText(h.toUpperCase(), { objectName: `Schritt ${i + 1} Titel`, isTextBox: true, x: x + 0.95, y: y + 0.28, w: cw - 1.2, h: 0.5, fontSize: 14, bold: true,
        color: last ? C.background1 : C.accent2, charSpacing: 2, valign: "middle", margin: 0 });
      s.addText(runs.map((r) => ({ text: r.text, options: { ...(r.options || {}) } })), { objectName: `Schritt ${i + 1} Inhalt`, isTextBox: true,
        x: x + 0.3, y: y + 0.95, w: cw - 0.6, h: ch - 1.15, fontSize: 21, color: last ? C.background1 : C.text1, valign: "middle", margin: 0 });
    });
    notes(s, 5);
  }

  // ---------- Folie 7: Warum wichtig ----------
  {
    const s = content("Anwendung", "06 · Bedeutung", "Warum ist ein hoher Wirkungsgrad wichtig?");
    const ben = [
      [fa.FaBolt, "Weniger Energiebedarf", "Für dieselbe Nutzleistung wird weniger Energie benötigt."],
      [fa.FaEuroSign, "Geringere Kosten", "Weniger Strom oder Kraftstoff heißt niedrigere Energiekosten."],
      [fa.FaRecycle, "Ressourcen schonen", "Rohstoffe und Kraftwerkskapazität werden effizienter genutzt."],
      [fa.FaLeaf, "Umwelt entlasten", "Weniger Verluste bei gleicher Nutzenergie – oft auch weniger CO₂."],
    ];
    const gx = M, gy = 1.85, gap = 0.3, cw = (7.4 - gap) / 2, ch = (6.7 - gy - gap) / 2;
    for (let i = 0; i < ben.length; i++) {
      const [Ic, h, t] = ben[i];
      const x = gx + (i % 2) * (cw + gap), y = gy + Math.floor(i / 2) * (ch + gap);
      card(s, `Vorteil ${i + 1} Karte`, x, y, cw, ch);
      s.addShape(pres.shapes.OVAL, { objectName: `Vorteil ${i + 1} Kreis`, x: x + 0.3, y: y + 0.3, w: 0.7, h: 0.7, fill: { color: C.accent2, transparency: 82 }, line: { color: C.accent2, width: 1 } });
      s.addImage({ data: await icon(Ic, HEX.turq), x: x + 0.475, y: y + 0.475, w: 0.35, h: 0.35, altText: h, objectName: `Vorteil ${i + 1} Icon` });
      s.addText([
        { text: h, options: { bold: true, fontSize: 18, color: C.text1, breakLine: true } },
        { text: t, options: { fontSize: 15, color: C.text2 } },
      ], { objectName: `Vorteil ${i + 1} Text`, isTextBox: true, x: x + 0.3, y: y + 1.15, w: cw - 0.6, h: ch - 1.35, valign: "top", margin: 0 });
    }

    // Example panel: same light, different input energy
    const px = 8.3, pw = W - M - px, py = 1.85, ph = 4.85;
    card(s, "Beispiel Licht Karte", px, py, pw, ph, C.accent5);
    s.addText("BEISPIEL: 5 J LICHT", { objectName: "Beispiel Licht Kicker", isTextBox: true, x: px + 0.3, y: py + 0.25, w: pw - 0.6, h: 0.3, fontSize: 12, bold: true, color: C.accent2, charSpacing: 3, margin: 0 });
    s.addText("Benötigte Energie für dieselbe Lichtmenge:", { objectName: "Beispiel Licht Frage", isTextBox: true, x: px + 0.3, y: py + 0.6, w: pw - 0.6, h: 0.5, fontSize: 15, color: C.text1, margin: 0, valign: "top" });
    const bars = [["Glühlampe (η ≈ 5 %)", "≈ 100 J", 1.0, C.accent3], ["LED (η ≈ 35 %)", "≈ 14 J", 0.14, C.accent2]];
    const barW = pw - 0.6;
    bars.forEach(([lab, val, f, col], i) => {
      const y = py + 1.3 + i * 1.2;
      s.addText(lab, { objectName: `Balken ${i + 1} Label`, isTextBox: true, x: px + 0.3, y, w: barW - 1.1, h: 0.35, fontSize: 14, color: C.text2, margin: 0 });
      s.addText(val, { objectName: `Balken ${i + 1} Wert`, isTextBox: true, x: px + 0.3 + barW - 1.1, y, w: 1.1, h: 0.35, fontSize: 16, bold: true, color: col, margin: 0, align: "right" });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: `Balken ${i + 1} Spur`, x: px + 0.3, y: y + 0.45, w: barW, h: 0.32, rectRadius: 0.08, fill: { color: C.accent4 }, line: { type: "none" } });
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: `Balken ${i + 1}`, x: px + 0.3, y: y + 0.45, w: Math.max(barW * f, 0.3), h: 0.32, rectRadius: 0.08, fill: { color: col }, line: { type: "none" } });
    });
    s.addText([
      { text: "Rechnung: ", options: { bold: true, color: C.text1 } },
      { text: "E", options: { color: C.text2 } }, { text: "zu", options: { subscript: true, color: C.text2 } },
      { text: " = E", options: { color: C.text2 } }, { text: "nutz", options: { subscript: true, color: C.text2 } },
      { text: " / η   →   5 J / 0,35 ≈ 14 J", options: { color: C.text2 } },
    ], { objectName: "Beispiel Licht Rechnung", isTextBox: true, x: px + 0.3, y: py + 3.75, w: pw - 0.6, h: 0.8, fontSize: 14, margin: 0, valign: "top" });
    notes(s, 6);
  }

  // ---------- Folie 8: Zusammenfassung ----------
  pres.addSection({ title: "Abschluss" });
  {
    const s = content("Abschluss", "07 · Zusammenfassung", "Das Wichtigste auf einen Blick");
    const sub = (a, b) => [{ text: a }, { text: b, options: { subscript: true } }];
    const pts = [
      [{ text: "Wirkungsgrad beschreibt die " }, { text: "Effizienz", options: { bold: true, color: C.accent2 } }, { text: " einer Energieumwandlung." }],
      [{ text: "η = " }, ...sub("E", "nutz"), { text: " / " }, ...sub("E", "zu"), { text: " · 100 %" }],
      [{ text: "η = 100 %: die gesamte zugeführte Energie liegt als Nutzenergie vor." }],
      [{ text: "Energie geht nicht verloren – sie wird " }, { text: "umgewandelt", options: { bold: true, color: C.accent2 } }, { text: "." }],
      [{ text: "Hohe Wirkungsgrade helfen, Energie effizienter zu nutzen." }],
    ];
    pts.forEach((runs, i) => {
      const y = 1.85 + i * 0.88;
      s.addShape(pres.shapes.OVAL, { objectName: `Punkt ${i + 1} Kreis`, x: M, y: y + 0.08, w: 0.5, h: 0.5, fill: { color: C.accent5 }, line: { color: C.accent1, width: 1.25 } });
      s.addText(String(i + 1), { objectName: `Punkt ${i + 1} Nummer`, isTextBox: true, x: M, y: y + 0.08, w: 0.5, h: 0.5, fontSize: 15, bold: true, color: C.text1, align: "center", valign: "middle", margin: 0 });
      s.addText(runs.map((r) => ({ text: r.text, options: { ...(r.options || {}) } })), { objectName: `Punkt ${i + 1} Text`, isTextBox: true, x: M + 0.75, y, w: 6.4, h: 0.66, fontSize: 18, color: C.text1, valign: "middle", margin: 0 });
    });
    // Merkbild: Ringdiagramm Nutzen vs. Verlust (Beispiel 1000 J, η = 80 %)
    const qx = 8.2, qw = W - M - qx, d = 3.3, dx = qx + (qw - d) / 2, dy = 1.7;
    s.addChart(pres.charts.DOUGHNUT, [{ name: "Energie", labels: ["Nutzenergie", "Verlustenergie"], values: [800, 200] }], {
      objectName: "Ringdiagramm Wirkungsgrad", x: dx, y: dy, w: d, h: d, holeSize: 72,
      chartColors: [HEX.turq, HEX.amber], dataBorder: { pt: 2, color: HEX.bg },
      showValue: false, showPercent: false, showLabel: false, showLegend: false, showTitle: false, firstSliceAng: 0,
    });
    s.addText([
      { text: "80 %", options: { fontSize: 40, bold: true, color: C.accent2, breakLine: true } },
      { text: "Wirkungsgrad", options: { fontSize: 14, color: C.text2 } },
    ], { objectName: "Ring Mitte", isTextBox: true, x: dx + 0.55, y: dy + 1.05, w: d - 1.1, h: 1.2, align: "center", valign: "middle", margin: 0 });
    const leg = [["Nutzenergie", "800 J", C.accent2], ["Verlustenergie", "200 J", C.accent3]];
    leg.forEach(([lab, val, col], i) => {
      const y = 5.2 + i * 0.42;
      s.addShape(pres.shapes.OVAL, { objectName: `Ring Legende ${i + 1} Punkt`, x: qx + 0.35, y: y + 0.09, w: 0.2, h: 0.2, fill: { color: col }, line: { type: "none" } });
      s.addText(lab, { objectName: `Ring Legende ${i + 1} Text`, isTextBox: true, x: qx + 0.7, y, w: 2.4, h: 0.38, fontSize: 15, color: C.text1, valign: "middle", margin: 0 });
      s.addText(val, { objectName: `Ring Legende ${i + 1} Wert`, isTextBox: true, x: qx + qw - 1.6, y, w: 1.25, h: 0.38, fontSize: 15, bold: true, color: col, align: "right", valign: "middle", margin: 0 });
    });
    s.addShape(pres.shapes.LINE, { objectName: "Ring Legende Linie", x: qx + 0.35, y: 6.1, w: qw - 0.7, h: 0, line: { color: C.accent4, width: 1 } });
    s.addText([
      { text: "Zugeführt", options: { color: C.text2 } },
    ], { objectName: "Ring Summe Text", isTextBox: true, x: qx + 0.7, y: 6.18, w: 2.4, h: 0.38, fontSize: 15, valign: "middle", margin: 0 });
    s.addText("1000 J", { objectName: "Ring Summe Wert", isTextBox: true, x: qx + qw - 1.6, y: 6.18, w: 1.25, h: 0.38, fontSize: 15, bold: true, color: C.text1, align: "right", valign: "middle", margin: 0 });
    notes(s, 7);
  }

  // ---------- Folie 9: Quiz ----------
  {
    const s = content("Abschluss", "Quiz", "Kleines Quiz: Was habt ihr behalten?");
    const quiz = [
      ["Wofür steht das Formelzeichen η?", ["Energie", "Wirkungsgrad", "Leistung"], 1],
      ["Eine Lampe erhält 200 J und gibt 20 J als Licht ab. Wie groß ist ihr Wirkungsgrad?", ["10 %", "20 %", "90 %"], 0],
      ["Was passiert mit der Verlustenergie?", ["Sie verschwindet einfach", "Sie wird z. B. in Wärme und Schall umgewandelt", "Sie fließt zurück ins Stromnetz"], 1],
      ["Welches Gerät hat den höchsten Wirkungsgrad?", ["Glühlampe", "Benzinmotor", "Elektromotor"], 2],
    ];
    const gap = 0.3, cw = (W - 2 * M - gap) / 2, ch = (6.75 - 1.75 - gap) / 2;
    quiz.forEach(([q, opts, right], i) => {
      const x = M + (i % 2) * (cw + gap), y = 1.75 + Math.floor(i / 2) * (ch + gap);
      card(s, `Quiz ${i + 1} Karte`, x, y, cw, ch);
      s.addText([
        { text: `${i + 1}  `, options: { color: C.accent2 } },
        { text: q, options: { color: C.text1 } },
      ], { objectName: `Quiz ${i + 1} Frage`, isTextBox: true, x: x + 0.3, y: y + 0.15, w: cw - 0.6, h: 0.68, fontSize: 16, bold: true, valign: "middle", margin: 0 });
      opts.forEach((o, k) => {
        const oy = y + 0.9 + k * 0.45, letter = "ABC"[k];
        const optText = (dark) => [
          { text: `${letter}   `, options: { bold: true, color: dark ? C.background1 : C.accent1 } },
          { text: o, options: { color: dark ? C.background1 : C.text1, bold: dark } },
        ];
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: `Quiz ${i + 1} Option ${letter}`, x: x + 0.3, y: oy, w: cw - 0.6, h: 0.37, rectRadius: 0.08, fill: { color: C.accent5 }, line: { color: C.accent4, width: 0.75 } });
        s.addText(optText(false), { objectName: `Quiz ${i + 1} Option ${letter} Text`, isTextBox: true, x: x + 0.45, y: oy, w: cw - 0.9, h: 0.37, fontSize: 14, valign: "middle", margin: 0 });
        if (k === right) {
          // Lösung: erscheint per Klick über der richtigen Antwort.
          s.addShape(pres.shapes.ROUNDED_RECTANGLE, { objectName: `Quiz ${i + 1} Loesung Feld`, x: x + 0.3, y: oy, w: cw - 0.6, h: 0.37, rectRadius: 0.08, fill: { color: C.accent2 }, line: { color: C.accent2, width: 0.75 } });
          s.addText([...optText(true), { text: "   ✓", options: { bold: true, color: C.background1 } }], { objectName: `Quiz ${i + 1} Loesung Text`, isTextBox: true, x: x + 0.45, y: oy, w: cw - 0.9, h: 0.37, fontSize: 14, valign: "middle", margin: 0 });
        }
      });
    });
    notes(s, 8);
  }

  // ---------- Folie 10: Quellen ----------
  {
    const s = content("Abschluss", "08 · Quellen", "Quellen");
    const src = [
      ["LEIFIphysik: Wirkungsgrad (Grundwissen)", "Definition, Formel, Automotor ca. 30 %", "https://www.leifiphysik.de/mechanik/arbeit-energie-und-leistung/grundwissen/wirkungsgrad"],
      ["LEIFIphysik: Umwandlung von elektrischer Energie in andere Energieformen", "Wirkungsgrad als Maß der Effizienz", "https://www.leifiphysik.de/elektrizitaetslehre/elektrische-energie/grundwissen/umwandlung-von-elektrischer-energie-andere-energieformen"],
      ["LEIFIphysik: Arbeit, Energie und Leistung", "Energieerhaltung und Energieentwertung", "https://www.leifiphysik.de/mechanik/arbeit-energie-und-leistung"],
      ["Duden Learnattack – Schülerlexikon Physik: Wirkungsgrad", "Wirkungsgrad ohne Einheit, Wertebereich 0–100 %", "https://www.lernhelfer.de/schuelerlexikon/physik/artikel/wirkungsgrad"],
      ["Umweltbundesamt: Häufige Fragen zum Thema Licht", "Glühlampe: nur ca. 5 % der Energie werden zu Licht", "https://www.umweltbundesamt.de/themen/klima-energie/energiesparen/licht/haeufige-fragen-thema-licht"],
      ["Bayerisches Landesamt für Umwelt: UmweltWissen – Energieeffiziente Beleuchtung", "Lichtausbeute LED im Vergleich zur Glühlampe", "https://www.lfu.bayern.de/buerger/doc/uw_122_energieeffiziente_beleuchtung.pdf"],
      ["pro-physik.de (Physik Journal): Fachartikel zu Leuchtdioden", "LED: rund ein Drittel der elektrischen Leistung wird zu Licht", "https://pro-physik.de/zeitschriften/download/14627"],
      ["Bundesumweltministerium: Effizienz und Kosten – Lohnt sich der Betrieb eines Elektroautos?", "Benzinmotor gut 20 %, Elektromotor ca. 80 %, E-Auto ca. 3× effizienter", "https://www.bundesumweltministerium.de/themen/verkehr/elektromobilitaet/effizienz-und-kosten"],
      ["Umweltbundesamt: TEXTE 32/2015 – Kraftstoffeinsparung bei Nutzfahrzeugen", "Elektromotoren: Wirkungsgrad über 90 %", "https://www.umweltbundesamt.de/system/files/medien/378/publikationen/texte_32_2015_kraftstoffeinsparung_bei_nutzfahrzeugen.pdf"],
    ];
    const colW = (W - 2 * M - 0.4) / 2;
    src.forEach(([t, use, url], i) => {
      const col = i < 5 ? 0 : 1, row = i < 5 ? i : i - 5;
      const x = M + col * (colW + 0.4), y = 1.72 + row * 1.0;
      s.addText([
        { text: t, options: { bold: true, fontSize: 13, color: C.text1, breakLine: true } },
        { text: use, options: { fontSize: 11, color: C.text2, breakLine: true } },
        { text: url, options: { fontSize: 10, color: C.accent2, hyperlink: { url } } },
      ], { objectName: `Quelle ${i + 1}`, isTextBox: true, x, y, w: colW, h: 0.9, valign: "top", margin: 0, paraSpaceAfter: 1 });
    });
    s.addText("Stand der Recherche: 26.11.2026. Prozentwerte im Vortrag sind gerundete Richtwerte aus diesen Quellen.", {
      objectName: "Quellen Hinweis", isTextBox: true, x: M + colW + 0.4, y: 1.72 + 4 * 1.0 + 0.1, w: colW, h: 0.7, fontSize: 11, italic: true, color: C.text2, margin: 0, valign: "top" });
  }

  require("fs").mkdirSync(path.dirname(OUT), { recursive: true });
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})().catch((e) => { console.error(e); process.exit(1); });
