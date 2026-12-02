"""Ergänzt die von pptxgenjs erzeugte .pptx um
- dezente Folienübergänge (Überblenden) auf allen Folien,
- Klick-Animationen (Einblenden) auf ausgewählten Folien,
- deutsche Spracheinstellung für die Rechtschreibprüfung.
"""
import re
import sys
import zipfile

SRC = sys.argv[1]

# Folie -> Liste von Klick-Schritten; jeder Schritt = Namens-Präfixe der Formen, die gemeinsam einblenden.
ANIM = {
    3: [["Beispiel Aufgabe"], ["Schritt 1", "Schritt 2"], ["Trennlinie", "Beispiel Ergebnis"]],
    6: [[f"Schritt {i} "] for i in range(1, 7)],
    8: [["Energie Orb", "Abschlussfrage"]],
    9: [[f"Quiz {i} Loesung"] for i in range(1, 5)],
}

TRANSITION = '<p:transition spd="med"><p:fade/></p:transition>'


def timing(groups):
    cid = [2]

    def nid():
        cid[0] += 1
        return cid[0]

    clicks = []
    for spids in groups:
        effects = []
        for k, spid in enumerate(spids):
            a, b, c = nid(), nid(), nid()
            node = "clickEffect" if k == 0 else "withEffect"
            effects.append(
                f'<p:par><p:cTn id="{a}" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" nodeType="{node}">'
                f'<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
                f'<p:set><p:cBhvr><p:cTn id="{b}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
                f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
                f'<p:to><p:strVal val="visible"/></p:to></p:set>'
                f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{c}" dur="500"/>'
                f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:animEffect>'
                f'</p:childTnLst></p:cTn></p:par>'
            )
        outer, inner = nid(), nid()
        clicks.append(
            f'<p:par><p:cTn id="{outer}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst>'
            f'<p:par><p:cTn id="{inner}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            + "".join(effects)
            + "</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>"
        )
    return (
        '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
        '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
        + "".join(clicks)
        + '</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
        '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
        "</p:childTnLst></p:cTn></p:par></p:tnLst>" + "</p:timing>"
    )


def process_slide(n, xml):
    xml = xml.replace('lang="en-US"', 'lang="de-DE"')
    extra = TRANSITION
    if n in ANIM:
        shapes = re.findall(r'<p:cNvPr id="(\d+)" name="([^"]*)"', xml)
        groups = []
        for prefixes in ANIM[n]:
            ids = [i for i, name in shapes if any(name.startswith(p) for p in prefixes)]
            assert ids, (n, prefixes)
            groups.append(ids)
        extra += timing(groups)
    return xml.replace("</p:clrMapOvr>", "</p:clrMapOvr>" + extra, 1)


tmp = SRC + ".tmp"
with zipfile.ZipFile(SRC) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)
        m = re.fullmatch(r"ppt/slides/slide(\d+)\.xml", item.filename)
        if m:
            data = process_slide(int(m.group(1)), data.decode("utf-8")).encode("utf-8")
        elif item.filename.startswith(("ppt/slideLayouts/", "ppt/slideMasters/", "ppt/notesSlides/")):
            data = data.decode("utf-8").replace('lang="en-US"', 'lang="de-DE"').encode("utf-8")
        zout.writestr(item, data)
import os

os.replace(tmp, SRC)
print("postprocessed", SRC)
