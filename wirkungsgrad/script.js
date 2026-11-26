// Sprechtext für die 8 Inhaltsfolien. Wird als Sprechernotiz in die .pptx
// geschrieben und für das Sprechskript-PDF verwendet.
module.exports = [
  {
    nr: 1, title: "Wirkungsgrad – Titel", speaker: "Ben", dauer: "ca. 0:45 min",
    text: [
      "Hallo zusammen! Ich bin Ben, und das ist Jano. Heute erzählen wir euch etwas über den Wirkungsgrad.",
      "Stellt euch vor, ihr ladet euer Handy und merkt, dass das Ladegerät warm wird. Oder ihr fasst nach einer langen Fahrt die Motorhaube eines Autos an – die ist richtig heiß. Dabei wollten wir doch gar keine Wärme, sondern ein volles Handy oder ein fahrendes Auto.",
      "Wo geht diese Energie also hin? Und wie gut nutzen unsere Geräte die Energie, die wir ihnen geben? Genau darum geht es heute. Ich fange mit den Grundlagen an, danach übernimmt Jano mit Beispielen aus dem Alltag.",
    ],
  },
  {
    nr: 2, title: "Was bedeutet Wirkungsgrad?", speaker: "Ben", dauer: "ca. 1:15 min",
    text: [
      "Was bedeutet Wirkungsgrad überhaupt? Jedes Gerät bekommt Energie zugeführt – ein Ventilator zum Beispiel elektrische Energie aus der Steckdose.",
      "Ein Teil davon wird genau so umgewandelt, wie wir es wollen: Der Ventilator dreht sich und bewegt Luft. Das nennen wir Nutzenergie. Der andere Teil wird in Energieformen umgewandelt, die wir gar nicht brauchen – vor allem Wärme und ein bisschen Schall. Das ist die Verlustenergie.",
      "Auf der Grafik seht ihr ein Energieflussdiagramm. Links kommt die gesamte Energie hinein, das sind 100 Prozent. Der breite Strom nach rechts ist die Nutzenergie, der schmale Strom nach unten die Verlustenergie. Je breiter der Nutzstrom im Vergleich zum Eingang ist, desto besser arbeitet das Gerät.",
      "Der Wirkungsgrad ist also ein Maß dafür, wie effizient eine Energieumwandlung ist – einfach gesagt: wie viel von der Energie, die hineingeht, wirklich für das genutzt wird, was wir wollen.",
    ],
  },
  {
    nr: 3, title: "Die Formel", speaker: "Ben", dauer: "ca. 1:20 min",
    text: [
      "Damit man Wirkungsgrade vergleichen kann, gibt es eine Formel. Das Formelzeichen ist der griechische Buchstabe Eta – er sieht aus wie ein kleines n mit einem langen Bein.",
      "Man rechnet: Nutzenergie geteilt durch zugeführte Energie. Multipliziert man das Ergebnis mit 100 Prozent, erhält man den Wirkungsgrad in Prozent. Wichtig: Beide Energien müssen in derselben Einheit stehen, zum Beispiel in Joule. Dann kürzt sich die Einheit weg – der Wirkungsgrad selbst hat keine Einheit.",
      "Ein Beispiel: Eine Maschine bekommt 1000 Joule und gibt davon 800 Joule als Nutzenergie ab. 800 Joule geteilt durch 1000 Joule ergibt 0,8. Mal 100 Prozent sind das 80 Prozent. Die Maschine nutzt also vier Fünftel der Energie für ihren eigentlichen Zweck.",
      "Und was ist mit den übrigen 200 Joule? Die schauen wir uns jetzt genauer an.",
    ],
  },
  {
    nr: 4, title: "Warum gibt es Energieverluste?", speaker: "Ben", dauer: "ca. 1:25 min",
    text: [
      "Warum liegt der Wirkungsgrad bei echten Maschinen eigentlich immer unter 100 Prozent? Dafür gibt es mehrere Gründe.",
      "Erstens Reibung: Überall, wo sich Teile bewegen, zum Beispiel in den Lagern eines Motors, reiben Flächen aneinander und werden warm. Zweitens elektrische Widerstände: Wenn Strom durch Kabel und Spulen fließt, erwärmen sich die Leiter – das kennt ihr vom warmen Ladekabel. Und drittens geben Motoren Schall ab, also Geräusche, und auch die transportieren Energie.",
      "Ganz wichtig ist aber: Diese Energie ist nicht weg. Es gilt der Energieerhaltungssatz – Energie kann weder erzeugt noch vernichtet werden, sie wird nur umgewandelt. In unserem Beispiel heißt das: 1000 Joule hinein, 800 Joule Nutzenergie und 200 Joule als Wärme und Schall. Zusammen sind das wieder genau 1000 Joule.",
      "Wir sagen nur deshalb „Verlust“, weil wir diese Energie nicht mehr sinnvoll nutzen können. Jetzt gebe ich an Jano ab, der euch zeigt, wie das bei Geräten aus eurem Alltag aussieht.",
    ],
  },
  {
    nr: 5, title: "Wirkungsgrad im Alltag", speaker: "Jano", dauer: "ca. 1:30 min",
    text: [
      "Danke, Ben. Hier seht ihr vier Geräte, die ihr alle kennt, und ungefähr, wie hoch ihr Wirkungsgrad ist. Wichtig: Das sind Richtwerte. Der genaue Wert hängt vom einzelnen Gerät ab und davon, wie es gerade betrieben wird.",
      "Ganz oben steht die klassische Glühlampe. Sie wandelt nur ungefähr 5 Prozent der elektrischen Energie in Licht um. Der ganze Rest wird zu Wärme – deshalb wird eine Glühbirne so heiß, dass man sich daran verbrennen kann. Eine LED ist deutlich besser: Sie schafft ungefähr 30 bis 40 Prozent.",
      "Beim Auto ist der Unterschied noch spannender. Ein Benzinmotor kommt im normalen Fahrbetrieb nur auf etwa 20 bis 30 Prozent. Der Großteil der Energie aus dem Kraftstoff landet als Wärme im Motor und im Auspuff. Ein Elektromotor wandelt dagegen etwa 80 bis über 90 Prozent der Energie in Bewegung um.",
      "Daran sieht man: Der Wirkungsgrad entscheidet ganz konkret darüber, wie viel Energie wir für dieselbe Aufgabe brauchen.",
    ],
  },
  {
    nr: 6, title: "Rechenbeispiel", speaker: "Jano", dauer: "ca. 1:30 min",
    text: [
      "Jetzt rechnen wir selbst. Die Aufgabe: Ein Elektromotor nimmt 500 Joule Energie auf. Davon werden 400 Joule in mechanische Energie umgewandelt. Wie groß ist der Wirkungsgrad? Wir gehen Schritt für Schritt vor – so, wie ihr es auch in einer Klassenarbeit machen solltet.",
      "Zuerst schreiben wir auf, was gegeben ist: Die zugeführte Energie beträgt 500 Joule, die Nutzenergie 400 Joule. Gesucht ist der Wirkungsgrad Eta. Dann notieren wir die Formel: Eta gleich Nutzenergie durch zugeführte Energie mal 100 Prozent.",
      "Jetzt setzen wir ein: 400 Joule durch 500 Joule mal 100 Prozent. Die Einheit Joule kürzt sich weg. 400 durch 500 ergibt 0,8, und 0,8 mal 100 Prozent sind 80 Prozent. Der Motor hat also einen Wirkungsgrad von 80 Prozent. Die restlichen 100 Joule wurden vor allem in Wärme umgewandelt.",
      "Ein Tipp zur Kontrolle: Der Wirkungsgrad liegt immer zwischen 0 und 100 Prozent. Kommt bei euch mehr als 100 Prozent heraus, habt ihr wahrscheinlich die Werte vertauscht.",
    ],
  },
  {
    nr: 7, title: "Warum ist ein hoher Wirkungsgrad wichtig?", speaker: "Jano", dauer: "ca. 1:25 min",
    text: [
      "Aber warum ist ein hoher Wirkungsgrad überhaupt so wichtig? Der wichtigste Punkt: Ein Gerät mit hohem Wirkungsgrad braucht für dieselbe Nutzleistung weniger Energie.",
      "Rechts seht ihr ein Beispiel. Wir wollen dieselbe Menge Licht, sagen wir 5 Joule. Eine Glühlampe mit etwa 5 Prozent Wirkungsgrad braucht dafür rund 100 Joule. Eine LED mit etwa 35 Prozent braucht nur ungefähr 14 Joule – also nur rund ein Siebtel.",
      "Weniger Energie bedeutet direkt niedrigere Stromkosten. Außerdem werden Ressourcen geschont, weil für dieselbe Aufgabe weniger Kohle, Gas oder auch Strom aus Wind und Sonne nötig ist. Und wenn für die gleiche Nutzenergie weniger Energie bereitgestellt werden muss, entstehen häufig auch weniger Umweltbelastungen, zum Beispiel weniger CO₂ bei der Stromerzeugung.",
      "Ein Beispiel aus der Technik: Laut Bundesumweltministerium nutzt ein Elektroauto die Energie insgesamt etwa dreimal so effizient wie ein Auto mit Verbrennungsmotor – und dabei sind die Verluste beim Laden schon mitgerechnet.",
    ],
  },
  {
    nr: 8, title: "Zusammenfassung und Abschluss", speaker: "Jano", dauer: "ca. 1:00 min",
    text: [
      "Fassen wir zusammen. Der Wirkungsgrad beschreibt, wie effizient eine Energieumwandlung ist. Berechnet wird er mit Nutzenergie geteilt durch zugeführte Energie mal 100 Prozent.",
      "Ein Wirkungsgrad von 100 Prozent würde bedeuten, dass die gesamte zugeführte Energie als Nutzenergie vorliegt. Bei echten Maschinen kommt das praktisch nicht vor, weil immer ein Teil zum Beispiel durch Reibung in Wärme umgewandelt wird. Verloren geht dabei aber keine Energie – sie liegt nur in einer Form vor, die wir nicht nutzen können. Und hohe Wirkungsgrade helfen uns, Energie, Geld und Ressourcen zu sparen.",
      "Zum Schluss geben wir euch eine Frage mit: Wie effizient nutzen wir eigentlich unsere Energie? Denkt beim nächsten warmen Ladegerät vielleicht mal daran. Vielen Dank fürs Zuhören – habt ihr noch Fragen?",
    ],
  },
];
