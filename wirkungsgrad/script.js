// Sprechtext für die 8 Inhaltsfolien (Fließtext, passend zum Folieninhalt).
// Wird als Sprechernotiz in die .pptx geschrieben und für das Sprechskript-PDF verwendet.
module.exports = [
  {
    nr: 1, title: "Wirkungsgrad – Titel", speaker: "Ben", dauer: "ca. 0:40 min",
    text: [
      "Hallo, ich bin Ben und das ist Jano. Wir halten heute unsere Präsentation über den Wirkungsgrad.",
      "Ihr kennt das bestimmt, wenn man sein Handy lädt, wird das Ladegerät irgendwann warm. Oder wenn ein Auto länger gefahren ist, ist die Motorhaube ziemlich heiß. Eigentlich will man da ja gar keine Wärme haben. Wir schauen uns heute an, woran das liegt und wie viel von der Energie bei Geräten wirklich so genutzt wird, wie wir das wollen.",
      "Ich mache am Anfang die Grundlagen und danach macht Jano weiter mit Beispielen aus dem Alltag.",
    ],
  },
  {
    nr: 2, title: "Was bedeutet Wirkungsgrad?", speaker: "Ben", dauer: "ca. 1:10 min",
    text: [
      "Also, was ist der Wirkungsgrad überhaupt? Wir nehmen mal einen Ventilator als Beispiel. Der bekommt aus der Steckdose elektrische Energie. Das ist hier links der blaue Teil in der Grafik, das sind 100 Prozent, also die ganze Energie, die reingeht.",
      "Der größte Teil davon wird so umgewandelt, wie wir das wollen, der Ventilator dreht sich und macht Wind. Das nennt man Nutzenergie, das ist der türkise Pfeil nach rechts. Ein Teil geht aber nach unten weg, das ist der orangene Pfeil. Das ist zum Beispiel Wärme im Motor oder das Brummen, was man hört. Das nennt man Verlustenergie.",
      "So eine Grafik nennt man Energieflussdiagramm. Je dicker der Pfeil ist, desto mehr Energie geht in die Richtung. Man sieht also gleich, je mehr Energie beim Nutzen ankommt, desto besser ist das Gerät.",
      "Und das ist dann auch der Wirkungsgrad, wie es unten rechts steht. Er ist ein Maß dafür, wie effizient Energie umgewandelt wird. Also wie viel von der Energie, die man reinsteckt, am Ende wirklich genutzt wird.",
    ],
  },
  {
    nr: 3, title: "Die Formel", speaker: "Ben", dauer: "ca. 1:15 min",
    text: [
      "Um den Wirkungsgrad auszurechnen, gibt es diese Formel hier. Das Zeichen vorne ist der griechische Buchstabe Eta, der sieht ein bisschen aus wie ein n. Der steht für den Wirkungsgrad.",
      "Man rechnet die Nutzenergie geteilt durch die zugeführte Energie und dann mal 100 Prozent, damit man das Ergebnis in Prozent hat. Die Nutzenergie ist die Energie, die man wirklich für das benutzt, was man will, und die zugeführte Energie ist die ganze Energie, die man reingesteckt hat. Man muss darauf achten, dass beide Werte die gleiche Einheit haben, zum Beispiel Joule. Dann kürzt sich die Einheit weg und der Wirkungsgrad hat keine Einheit. Er ist immer irgendwo zwischen 0 und 100 Prozent.",
      "Rechts haben wir ein Beispiel. Eine Maschine bekommt 1000 Joule und gibt 800 Joule als Nutzenergie ab. Dann rechnet man 800 Joule durch 1000 Joule mal 100 Prozent. 800 durch 1000 ist 0,8 und 0,8 mal 100 Prozent sind 80 Prozent. Die Maschine hat also einen Wirkungsgrad von 80 Prozent.",
      "Aber wo sind dann die anderen 200 Joule hin? Das kommt auf der nächsten Folie.",
    ],
  },
  {
    nr: 4, title: "Warum gibt es Energieverluste?", speaker: "Ben", dauer: "ca. 1:20 min",
    text: [
      "Bei echten Maschinen ist der Wirkungsgrad eigentlich immer unter 100 Prozent. Hier seht ihr das an einem Elektromotor. Links geht elektrische Energie rein und rechts dreht sich die Welle, das ist die Bewegungsenergie, die wir haben wollen. Der Motor wird aber auch warm, das sind die Linien oben, und er macht Geräusche, das sind die Bögen unten.",
      "Rechts stehen die Gründe dafür. Der erste ist Reibung. Wenn sich Teile bewegen, reiben die aneinander und werden warm, zum Beispiel da, wo die Welle gelagert ist. Dann gibt es noch den elektrischen Widerstand. Wenn Strom durch Kabel und Spulen fließt, werden die warm, das merkt man ja auch manchmal beim Ladekabel. Und dann noch der Schall, also die Geräusche vom Motor, die nehmen auch Energie mit.",
      "Wichtig ist aber, dass die Energie nicht einfach weg ist. Das ist der Energieerhaltungssatz. Energie kann nicht verschwinden und auch nicht aus dem Nichts entstehen, sie wird nur in eine andere Form umgewandelt. Unten sieht man das mit unserem Beispiel. 1000 Joule gehen rein, 800 Joule sind Nutzenergie und 200 Joule werden zu Wärme und Schall. Das sind zusammen wieder 1000 Joule.",
      "Man sagt nur Verlust, weil man mit der Wärme und dem Schall halt nichts mehr anfangen kann. Jetzt macht Jano weiter.",
    ],
  },
  {
    nr: 5, title: "Wirkungsgrad im Alltag", speaker: "Jano", dauer: "ca. 1:20 min",
    text: [
      "Ja, danke. Wir haben hier mal vier Sachen aus dem Alltag verglichen. Die Zahlen sind aber nur ungefähre Werte, das steht auch unten drunter, weil es immer auf das genaue Gerät ankommt und wie man es benutzt.",
      "Oben ist die normale Glühbirne. Die hat nur ungefähr 5 Prozent Wirkungsgrad. Das heißt, rund 95 Prozent der Energie werden zu Wärme und nicht zu Licht, das steht auch rechts oben. Deswegen wird eine Glühbirne auch so heiß, dass man sich daran verbrennen kann.",
      "Dann kommt der Verbrennungsmotor, also zum Beispiel ein Benzinmotor im Auto. Der hat beim normalen Fahren nur ungefähr 20 bis 30 Prozent. Der Rest wird vor allem zu Wärme im Motor und im Auspuff.",
      "Die LED-Lampe hat ungefähr 30 bis 40 Prozent. Das hört sich jetzt nicht so viel an, aber mit der gleichen Energie macht sie ungefähr siebenmal so viel Licht wie eine Glühbirne. Und am besten ist der Elektromotor, der hat ungefähr 80 bis über 90 Prozent. Das ist drei- bis viermal so viel wie beim Benzinmotor.",
      "Man sieht also, dass es echt einen großen Unterschied macht, welches Gerät man benutzt.",
    ],
  },
  {
    nr: 6, title: "Rechenbeispiel", speaker: "Jano", dauer: "ca. 1:20 min",
    text: [
      "Jetzt rechnen wir mal selbst ein Beispiel. Die Aufgabe steht oben. Ein Elektromotor nimmt 500 Joule Energie auf und davon werden 400 Joule in mechanische Energie umgewandelt. Wir sollen den Wirkungsgrad ausrechnen.",
      "Als Erstes schreibt man auf, was gegeben ist. Die zugeführte Energie ist 500 Joule und die Nutzenergie ist 400 Joule. Gesucht ist der Wirkungsgrad, also Eta. Dann schreibt man die Formel hin, die Ben eben gezeigt hat, also Eta gleich Nutzenergie durch zugeführte Energie mal 100 Prozent.",
      "Jetzt setzt man die Werte ein, also 400 Joule durch 500 Joule mal 100 Prozent. Die Joule kürzen sich weg, weil sie oben und unten stehen. 400 durch 500 ist 0,8 und mal 100 Prozent sind das 80 Prozent. Der Motor hat also einen Wirkungsgrad von 80 Prozent. Die anderen 100 Joule sind hauptsächlich zu Wärme geworden.",
      "Noch ein Tipp, wenn bei euch mal mehr als 100 Prozent rauskommt, dann habt ihr wahrscheinlich die Zahlen vertauscht. Mehr als 100 Prozent geht nämlich nicht.",
    ],
  },
  {
    nr: 7, title: "Warum ist ein hoher Wirkungsgrad wichtig?", speaker: "Jano", dauer: "ca. 1:15 min",
    text: [
      "Warum ist ein hoher Wirkungsgrad jetzt eigentlich wichtig? Links haben wir vier Gründe aufgeschrieben. Wenn ein Gerät einen hohen Wirkungsgrad hat, braucht es für das Gleiche weniger Energie. Dadurch muss man dann auch weniger für Strom oder Sprit bezahlen. Außerdem werden Ressourcen gespart, weil man weniger Rohstoffe und Kraftwerke braucht. Und es ist oft besser für die Umwelt, weil zum Beispiel bei der Stromerzeugung weniger CO₂ entsteht.",
      "Rechts haben wir dazu ein Beispiel. Eine Glühbirne und eine LED sollen beide gleich viel Licht machen, sagen wir 5 Joule. Die Glühbirne mit ihren 5 Prozent braucht dafür ungefähr 100 Joule. Die LED mit ungefähr 35 Prozent braucht nur ungefähr 14 Joule. Das rechnet man mit der umgestellten Formel aus, also 5 Joule durch 0,35. Die LED braucht also nur ungefähr ein Siebtel von der Energie für das gleiche Licht.",
      "Das gilt auch bei Autos. Laut dem Bundesumweltministerium ist ein Elektroauto insgesamt ungefähr dreimal so effizient wie ein Auto mit Verbrennungsmotor, auch wenn man die Verluste beim Laden mitrechnet.",
    ],
  },
  {
    nr: 8, title: "Zusammenfassung und Abschluss", speaker: "Jano", dauer: "ca. 1:00 min",
    text: [
      "Dann fassen wir nochmal kurz zusammen. Der Wirkungsgrad sagt aus, wie effizient Energie umgewandelt wird. Man rechnet ihn aus mit Nutzenergie durch zugeführte Energie mal 100 Prozent. Bei 100 Prozent würde die ganze Energie als Nutzenergie ankommen, das schafft aber in echt keine Maschine, weil zum Beispiel durch Reibung immer etwas zu Wärme wird. Die Energie geht dabei aber nicht verloren, sie wird nur umgewandelt. Und ein hoher Wirkungsgrad hilft dabei, Energie besser zu nutzen und damit auch Geld und Ressourcen zu sparen.",
      "Rechts seht ihr das nochmal mit unserem Beispiel von vorhin. Von den 1000 Joule sind 800 Joule Nutzenergie, das ist der türkise Teil vom Ring, und 200 Joule sind Verlustenergie, das ist der orangene Teil. Das ergibt dann einen Wirkungsgrad von 80 Prozent.",
      "So, und jetzt wollen wir mal testen, ob ihr aufgepasst habt. Ben hat dafür noch ein kleines Quiz.",
    ],
  },
  {
    nr: 9, title: "Quiz", speaker: "Ben", dauer: "ca. 1:30 min",
    text: [
      "Bevor wir ganz fertig sind, haben wir noch ein kleines Quiz für euch. Es sind vier Fragen und immer drei Antworten, und ihr könnt einfach reinrufen oder euch melden.",
      "Erste Frage, wofür steht das Zeichen η? Ist das die Energie, der Wirkungsgrad oder die Leistung? ... Genau, das ist der Wirkungsgrad, also Antwort B.",
      "Zweite Frage, eine Lampe bekommt 200 Joule und gibt 20 Joule als Licht ab. Wie groß ist der Wirkungsgrad? ... Richtig ist A, 10 Prozent. Man rechnet 20 durch 200, das ist 0,1, und mal 100 Prozent sind das 10 Prozent.",
      "Dritte Frage, was passiert mit der Verlustenergie? ... Das ist B, sie wird zum Beispiel in Wärme und Schall umgewandelt. Sie verschwindet ja nicht, wegen dem Energieerhaltungssatz.",
      "Und die letzte Frage, welches Gerät hat den höchsten Wirkungsgrad? ... Das ist C, der Elektromotor, mit ungefähr 80 bis über 90 Prozent.",
      "Super, dann habt ihr ja gut aufgepasst. Unsere Quellen findet ihr auf der letzten Folie. Danke fürs Zuhören! Habt ihr noch Fragen?",
    ],
  },
];
