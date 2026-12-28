// Quiz „Reel vorbei. Und dann?“: 6 Stationen mit je 6 Hebeln, dazu 2 Fragen zur Passung. Eine Frage pro Bildschirm, Auswertung im Browser.
// Antworten stehen immer von gut nach schlecht: 0 = sitzt (2 Punkte), 1 = halb (1 Punkt), 2 = fehlt (0 Punkte).
// Lösungen: von Pascal gewählt, Stand in Angebot/Roadmap-Stationen.md.
// Daten: anonyme Ereignisse (events) ab dem Start, Kontakt erst auf der Kontaktseite (leads). Der Vorname bleibt im Browser, bis jemand die Roadmap anfordert.

const CFG = document.body.dataset;
const SB = "https://ivqonxfwsbbyzfqwpgnx.supabase.co/rest/v1/";
const KEY = "sb_publishable_jpH6xStrLJcEPN-DVhTSXA_oiQUPgwU";

const L = (name, q, a, befund, tun) => ({ name, q, a, befund, tun });

const STATIONS = [
  { name: "Positionierung",
    idee: "Vom großen Markt zu einem Menschen mit einem Problem.",
    vorher: "Ich helfe Menschen, ihr Potenzial zu entfalten.",
    nachher: "Geh zu Jan, wenn du nach 40 wieder in deine Hosen von früher passen willst.",
    sitzt: "dir jemand schreibt: „Das bin genau ich.“",
    vorlage: ["Wunschkunden-Blatt", "Mein Kunde heißt:\nEr ist gerade hier:\nSein Problem in seinen Worten:\nEin Dienstag heute:\nEin Dienstag nach meinem Coaching:\nAlle in meinem Markt sagen:\nIch halte das für falsch, weil:\nIn ___ Wochen von ___ zu ___."],
    levers: [
      L("Wer", "Wem hilfst du?", ["Einer klaren Person in einer klaren Lage", "Einer Berufsgruppe oder Altersgruppe", "Eigentlich jedem, der sich verändern will"], "Solange alle gemeint sind, fühlt sich keiner gemeint.", ["Stell dir zwei echte Kunden nebeneinander: Wem hilfst du lieber? Mach das fünfmal.", "Schreib deine drei liebsten Kunden auf. Was haben sie gemeinsam?", "Frag dich, wer du selbst warst, bevor du dieses Problem gelöst hast."]),
      L("Problem", "Weißt du, mit welchem Satz Kunden zu dir kommen?", ["Ja, wörtlich", "Ungefähr", "Jeder kommt mit etwas anderem"], "Du beschreibst das Problem in deiner Fachsprache. Dein Kunde sucht es in seiner.", ["Sammle fünf Sätze wörtlich aus DMs, Gesprächen und Kommentaren.", "Ruf deine letzten fünf Kunden an und frag: Warum bist du damals gekommen?", "Lies die Kommentare unter Reels von Coaches in deiner Nische."]),
      L("Ergebnis", "Kannst du sagen, was dein Kunde nach der Zusammenarbeit hat?", ["Ja, in einem Satz und sichtbar", "So etwas wie mehr Klarheit oder Leichtigkeit", "Das ist bei jedem anders"], "„Mehr Klarheit“ kann sich keiner vorstellen, also will es keiner dringend haben.", ["Beschreib einen Dienstag vor dem Coaching und einen Dienstag danach.", "Such eine Zahl: Geld, Kilo, Stunden, Termine.", "Lass Kunden in ihren Worten sagen, was sich verändert hat.", "Füll aus: In ___ Wochen von ___ zu ___."]),
      L("Unterschied", "Könnte ein Konkurrent deine Bio eins zu eins übernehmen?", ["Nein", "Zum Teil", "Ja, ohne ein Wort zu ändern"], "Deine Bio ist austauschbar. Dann entscheidet der Preis oder die Reichweite.", ["Such deine Gegenthese: Was sagen alle in deinem Markt, und was hältst du daran für falsch?", "Bau einen festen Satz, den du in jedem Reel sagst.", "Entwickle ein Format, das man nur von dir kennt."]),
      L("Bekannt für", "Jemand empfiehlt dich weiter. Was sagt er?", ["„Geh zu dir, wenn du genau dieses Problem hast“", "„Die Person ist richtig gut“", "Ich weiß es nicht"], "„Der ist gut“ trägt keine Empfehlung weiter. Man muss wissen, wofür.", ["Besetz ein Wort: ein eigener Begriff für das Problem oder für deine Lösung.", "Trimm Namensfeld, Bio und angepinnte Reels auf dieselbe eine Sache."]),
      L("Wiederholung", "Wie viele deiner letzten 9 Reels behandeln dasselbe Problem?", ["7 bis 9", "4 bis 6", "0 bis 3"], "Du springst. Jedes Reel fängt bei null an, und es bleibt nichts von dir hängen.", ["Nimm ein Problem und erzähl es in drei festen Formaten.", "Gib jedem Reel der Woche eine Aufgabe: Reichweite, Vertrauen oder Anfrage."])
    ] },
  { name: "Angebot",
    idee: "Die Wertgleichung nach Alex Hormozi: Wert steigt mit Traumergebnis und Glaubwürdigkeit und sinkt mit Wartezeit und Aufwand.",
    vorher: "1:1 Coaching, 10 Sessions à 60 Minuten.",
    nachher: "Die 8-Wochen-Hose: in drei Etappen zurück in Größe 32, die erste merkst du in Woche 1.",
    sitzt: "Leute nach dem Start fragen und nicht mehr nach der Zahl der Calls.",
    vorlage: ["Angebots-Vorlage", "Name (nach dem Ergebnis):\nFür wen:\nDamit gibt er bei Freunden an:\nDas ist er endlich los:\nEtappe 1, in Woche 1:\nEtappe 2:\nEtappe 3:\nDas nehme ich ihm ab:\nStufe kostenlos / Einstieg / Hauptprogramm / danach:"],
    levers: [
      L("Traumergebnis", "Verspricht dein Angebot etwas, das man unbedingt haben will?", ["Ja, Leute fragen aktiv danach", "Es ist gut, aber nicht dringend", "Es verspricht vor allem meine Zeit"], "Dein Kunde sieht, was er bezahlt, aber nicht, was er bekommt.", ["Fang am Ende an: Womit würde dein Kunde nachher bei Freunden angeben?", "Mach es greifbar mit Zahl plus Zeitraum.", "Oder dreh es um: Was ist er endlich los?"]),
      L("Glaubwürdigkeit", "Glaubt ein Interessent, dass es bei ihm klappt?", ["Ja, das ist selten ein Thema", "Er zweifelt oft", "Ich habe nichts, womit ich es zeige"], "Das Ergebnis kann noch so gut sein: Wer nicht glaubt, dass er es schafft, kauft nicht.", ["Mach den Weg in drei bis fünf benannten Etappen sichtbar.", "Zeig Kunden, die vorher genau wie er waren.", "Dreh das Risiko mit einer Garantie um. Aber nur mit Bedingungen, die du halten kannst, und ohne Heil- oder Einkommensversprechen."]),
      L("Zeit", "Wann merkt dein Kunde zum ersten Mal, dass es funktioniert?", ["In der ersten Woche", "Nach einigen Wochen", "Nach Monaten oder ganz am Ende"], "Je länger er auf den ersten Beweis wartet, desto weniger ist ihm das Angebot heute wert.", ["Bau einen Sieg in Woche 1 ein.", "Leg Meilensteine fest: Was hat er bis wann in der Hand?", "Prüf, ob sechs intensive Wochen besser sind als sechs Monate."]),
      L("Aufwand", "Wie viel muss dein Kunde alleine schaffen?", ["Wenig, ich habe ihm alles vorbereitet", "Einiges", "Fast alles"], "Er kauft sich Arbeit. Das fühlt sich teurer an als der Preis.", ["Gib ihm Vorlagen, damit er nie vor einem leeren Blatt sitzt.", "Nimm ihm die lästigsten Schritte ab.", "Nimm wiederkehrende Erklärungen einmal als Video auf. Vorsicht: Ein Programm mit Videos kann unter das Fernunterrichtsschutzgesetz fallen, lass das vorher rechtlich prüfen.", "Gib ihm einen KI-Helfer, der die Aufgaben mit ihm macht."]),
      L("Name und Paket", "Wie heißt dein Angebot?", ["Der Name sagt, was am Ende steht", "Es hat einen Namen, der wenig sagt", "1:1 Coaching oder x Sessions"], "Es klingt wie bei allen, also wird es mit allen verglichen.", ["Benenne es nach dem Ergebnis.", "Stapel Bausteine: Jedes Hindernis deines Kunden bekommt einen eigenen benannten Teil.", "Nimm die Calls aus dem Titel. Sie sind nur das Liefermittel."]),
      L("Angebotsleiter", "Was passiert mit jemandem, der für dein Hauptprogramm noch nicht bereit ist?", ["Es gibt eine Stufe davor und eine danach", "Er bekommt etwas Kostenloses, mehr nicht", "Er ist weg"], "Du hast nur eine Tür. Wer heute nicht durchpasst, geht zu jemand anderem.", ["Bau drei Stufen: kostenlos, kleiner Einstieg, Hauptprogramm.", "Gib ihm nach dem Programm eine Fortsetzung, zum Beispiel monatliche Betreuung."])
    ] },
  { name: "Reels",
    idee: "Ein Reel holt Reichweite, eins baut Vertrauen, eins bringt die Anfrage. Pro Reel genau eine Aufforderung.",
    vorher: "Hey, heute gebe ich dir drei Tipps für mehr Energie im Alltag.",
    nachher: "„Ich trainiere viermal die Woche und der Bauch bleibt.“ Diesen Satz höre ich jede Woche. Am Ende zeige ich dir, woran es bei den meisten liegt.",
    sitzt: "Profilbesuche und Kommentare von Wunschkunden steigen, auch wenn die Aufrufe gleich bleiben.",
    vorlage: ["Reel-Gerüst", "1. Hook: ein Originalsatz meines Kunden\n2. Versprechen: Am Ende zeige ich dir ...\n3. Ein echter Fall oder Moment\n4. Die eine Erkenntnis\n5. Versprechen einlösen\n6. Genau eine Aufforderung:\n   Für Reichweite: Folgen\n   Für Vertrauen: Kommentier ___\n   Für Anfragen: Test in der Bio"],
    levers: [
      L("Hook", "Was passiert in den ersten 3 Sekunden deiner Reels?", ["Die meisten bleiben hängen", "Mal so, mal so", "Die meisten wischen weiter"], "Ist deine Positionierung klar und trotzdem wischen alle, liegt es am Einstieg.", ["Starte mit dem Problem, in den Worten deines Kunden.", "Starte mit einer bekannten Person oder Marke und dreh auf dein Thema.", "Starte mit deiner Gegenthese.", "Nimm eine Hook-Liste und teste ein Video mit drei Einstiegen."]),
      L("Watchtime", "Schauen die Leute deine Reels zu Ende?", ["Viele", "Etwa bis zur Mitte", "Kaum jemand, oder ich weiß es nicht"], "Sie haben keinen Grund zu bleiben, weil die Antwort schon da ist oder nie versprochen wurde.", ["Versprich am Anfang etwas, das du erst am Schluss einlöst.", "Pausen raus, Untertitel rein, Bilder passend zu dem, was du sagst.", "Erzähl an einem Beispiel, statt Theorie zu erklären."]),
      L("Themen", "Weißt du, worüber du nächste Woche drehst?", ["Ja, die Liste ist voll", "Grob", "Ich setze mich hin und überlege"], "Du brauchst vor jedem Dreh eine neue Idee. Deshalb kostet es Kraft und wird beliebig.", ["Mach aus jeder Frage, die dir ein Kunde je gestellt hat, ein Reel.", "Such Reels deiner Nische, die weit über dem Schnitt liefen, und übernimm den Aufbau.", "Erzähl dasselbe Thema dreimal: als Tipp, an einer bekannten Person, als eigene Geschichte.", "Lass dir von einer KI aus deinem Wunschkunden-Blatt 30 Themen machen."]),
      L("Vertrauen", "Halten dich Zuschauer für jemanden, den man bucht?", ["Ja, das höre ich", "Sie finden den Content gut, mehr nicht", "Eher nicht"], "Unterhaltung bringt Aufrufe. Gebucht wird, wem man die Lösung zutraut.", ["Zeig deine Arbeit: Lös vor der Kamera einen echten Fall.", "Erzähl deine Story: woher du kommst und was schiefging.", "Erzähl Kundenfälle: vorher, was ihr gemacht habt, nachher.", "Hab eine klare Meinung: Was würdest du nie machen, wen nimmst du nicht?"]),
      L("Aufforderung", "Was soll jemand nach deinem Reel tun?", ["Genau eine Sache, passend zum Video", "Mal dies, mal das, oft mehreres", "Ich sage nichts"], "Reel vorbei. Und dann? Ohne nächsten Schritt endet das Interesse mit dem Video.", ["Reel für Reichweite: Folgen.", "Reel für Vertrauen: Kommentar-Wort, und du schickst per DM etwas, das genau passt.", "Reel für Anfragen, alle ein bis zwei Wochen: offen über dein Angebot, mit Verweis auf den Link in der Bio.", "Am selben Tag in der Story: die direkte Einladung."]),
      L("Produktion", "Wie lange brauchst du für ein fertiges Reel?", ["Unter einer Stunde", "Ein bis drei Stunden", "Länger, deshalb poste ich unregelmäßig"], "Ein Ablauf, der so viel Zeit kostet, fällt aus, sobald du viele Kunden hast.", ["Dreh alle Reels der Woche an einem Tag.", "Gib Versprecher, Pausen und Untertitel an einen KI-Schnitt ab."])
    ] },
  { name: "Profil",
    idee: "Fünf Sekunden auf deinem Profil müssen reichen: Wer bist du, wobei hilfst du, was tue ich jetzt?",
    vorher: "Lisa ✨\nMama | Coach | Kaffeeliebhaberin | Lebe deinen Traum",
    nachher: "Lisa | Abnehmen ohne Diät\nDu isst wenig und nimmst nicht ab?\nIch zeige dir, woran es liegt.\n↓ 3-Minuten-Test",
    sitzt: "ein Fremder nach fünf Sekunden richtig sagt, wobei du hilfst.",
    vorlage: ["Bio-Vorlage", "Namensfeld: Vorname | Thema\nZeile 1: [Problem deines Kunden]?\nZeile 2: Ich [was du machst].\nZeile 3: ↓ [ein nächster Schritt]\n\nHighlights: Start hier · So läuft's · Ergebnisse · Fragen"],
    levers: [
      L("Name", "Was steht in deinem Namensfeld?", ["Mein Name und mein Thema", "Mein Name und „Coach“", "Nur mein Name, Emojis oder etwas Kreatives"], "Das Namensfeld ist durchsuchbar und wird zuerst gelesen. Du verschenkst es.", ["Schreib Name + Thema, zum Beispiel „Lisa | Abnehmen ohne Diät“.", "Räum den Nutzernamen auf: keine Zahlen, keine Zusätze.", "Hast du ein eigenes Wort für deine Sache, gehört es hierher."]),
      L("Profilbild", "Erkennt man dich auf deinem Profilbild?", ["Ja, Gesicht nah und klar", "So halb", "Nein, oder es ist ein Logo"], "Menschen buchen Menschen. In der Größe eines Daumennagels muss dein Gesicht funktionieren.", ["Kopf und Schultern, Blick in die Kamera.", "Stell dich vor deine Markenfarbe.", "Oder zeig dich in Aktion, beim Sprechen oder Coachen."]),
      L("Bio", "Was steht in deiner Bio?", ["Problem, Lösung und nächster Schritt", "Was ich mache", "Wer ich bin oder ein Motto"], "Deine Bio handelt von dir. Dein Kunde sucht darin sich selbst.", ["Zeile 1 sein Problem, Zeile 2 was du machst, Zeile 3 der nächste Schritt.", "Nimm einen Beweis rein: Kunden, Jahre oder ein Ergebnis, das stimmt.", "Bau sie aus der Vorlage unten."]),
      L("Highlights", "Was findet man in deinen Highlights?", ["Wer ich bin, wie es läuft, Ergebnisse, Fragen", "Ein paar geschäftliche, ohne Plan", "Nichts oder Privates"], "Wer dich prüfen will, geht in die Highlights und findet nichts, was ihn überzeugt.", ["Start hier: wer du bist und wem du hilfst.", "So läuft's: deine Methode in Etappen.", "Ergebnisse: Kundenstimmen, Chats, Vorher-Nachher.", "Fragen: Preis, Zeit und für wen es nichts ist."]),
      L("Angepinnt", "Was ist oben in deinem Profil angepinnt?", ["Meine Story und ein Kundenergebnis", "Meine Videos mit den meisten Aufrufen", "Nichts oder Zufälliges"], "Die drei besten Plätze deines Profils arbeiten nicht für dich.", ["Pinne deine Story an: wer du bist und warum du das machst.", "Pinne ein Kundenergebnis an: ein Fall mit Vorher und Nachher."]),
      L("Link", "Wohin führt dein Profil-Link?", ["Ein Link, passend zu meiner Lage", "In den Kalender oder auf meine Website", "Linksammlung oder gar kein Link"], "Entweder verlangt dein Link zu viel, oder er lässt den Besucher selbst suchen.", ["Kommen noch kaum Anfragen: ein Test oder etwas anderes, das sofort hilft.", "Ist dein Angebot erklärungsbedürftig und du redest gut: ein YouTube-Video, das es erklärt, und darunter der nächste Schritt.", "Verkauft sich dein Angebot schon und du hast Reichweite: ein Webinar.", "In jedem Fall: genau ein Link."])
    ] },
  { name: "Nächster Schritt",
    idee: "Klick → etwas, das hilft → Kontakt → Gespräch, aber nur für die, die passen.",
    vorher: "Link → Website → „Buche jetzt dein kostenloses Erstgespräch“",
    nachher: "Link → 3-Minuten-Test → Ergebnis → E-Mail → Video von dir → Kalender, falls es passt",
    sitzt: "in deinem Kalender fast nur noch Leute stehen, die kaufen könnten, und sie auch erscheinen.",
    vorlage: ["Seiten-Vorlage", "Ohne Scrollen:\n  [Problem]?\n  In [Zeit] weißt du [Ergebnis].\n  [Ein Button]\nDarunter:\n  2-Minuten-Video von dir: für wen das ist\n  Zwei Kundenstimmen\n  Derselbe Button"],
    levers: [
      L("Gratisangebot", "Was bekommt jemand, der interessiert ist, aber noch nicht buchen will?", ["Etwas, das sofort bei seinem Problem hilft", "Ein E-Book oder Guide, den wenige holen", "Nichts"], "Zwischen „interessant“ und „ich buche ein Gespräch“ liegt bei dir keine Stufe.", ["Bau einen Test mit persönlicher Roadmap, so wie diesen hier.", "Oder ein kurzes Video-Training: 15 Minuten, ein Problem, eine Lösung.", "Oder einen KI-Helfer, der sein Problem direkt mit ihm durcharbeitet."]),
      L("Kontaktdaten", "Wie viele lassen ihre Daten da?", ["Viele von denen, die klicken", "Einzelne", "Niemand, oder ich frage gar nicht"], "Du verlangst etwas, bevor er etwas bekommen hat, oder du fragst gar nicht.", ["Gib zuerst Wert, frag die E-Mail erst für die volle Auswertung.", "Liefer per DM aus: Kommentar-Wort, und es kommt als Nachricht.", "Leg für mehr Daten etwas drauf, zum Beispiel eine persönliche Analyse."]),
      L("Landingpage", "Was sieht man auf deiner Seite, ohne zu scrollen?", ["Sein Problem, was er bekommt, einen Button", "Vor allem mich und meine Geschichte", "Ich habe keine Seite oder sehr viel Text"], "Er muss suchen, ob er richtig ist. Die meisten suchen nicht.", ["Ohne Scrollen: Problem, Versprechen, ein Knopf.", "Setz ein Video nach oben, in dem du in zwei Minuten sagst, für wen das ist.", "Stell Beweise direkt unter den Knopf.", "Bau sie aus der Vorlage unten."]),
      L("Übergang", "Jemand hat sich eingetragen. Was passiert dann?", ["Er sieht ein Video oder hört direkt von mir", "Er bekommt eine automatische Mail", "Nichts"], "Im Moment des größten Interesses lässt du ihn allein.", ["Passt er und will sofort: Video auf der Danke-Seite, darunter der Kalender.", "Passt er und zögert: innerhalb von 24 Stunden persönlich melden, mit Bezug auf seine Antworten.", "Passt er noch nicht: ein paar hilfreiche Mails, ohne Kalender. Werbemails nur mit Einwilligung."]),
      L("Qualifizierung", "Wer landet in deinem Erstgespräch?", ["Fast nur Leute, die kaufen könnten", "Gemischt", "Viele, die nie kaufen könnten"], "Du filterst erst im Gespräch, also mit deiner teuersten Zeit.", ["Zeig den Termin-Knopf nur Leuten, deren Antworten passen.", "Nenn vorher einen Preis oder Preisrahmen.", "Klär zwei, drei Fragen per DM, bevor du den Link schickst."]),
      L("No-Shows", "Wie viele gebuchte Gespräche finden statt?", ["Fast alle", "Etwa drei von vier", "Weniger, oder ich habe noch keine"], "Zwischen Buchung und Termin kühlt er ab. Er kennt dich noch nicht.", ["Schick direkt nach der Buchung eine kurze Sprach- oder Videonachricht.", "Erinnere 24 Stunden und eine Stunde vorher.", "Gib ihm vorab ein Video oder eine kleine Aufgabe."])
    ] },
  { name: "Nachfassen",
    idee: "Anfragen gehen auch ohne ein Nein verloren: wenn keiner noch einmal schreibt.",
    vorher: "Hey! Ich helfe Coaches wie dir, mehr Kunden zu gewinnen. Hast du Lust auf ein Gespräch?",
    nachher: "Hey Tom, du hast unter dem Reel geschrieben, dass du abends nie zum Training kommst. Liegt das eher am Job oder an der Energie?",
    sitzt: "du jeden Morgen weißt, wem du heute schreibst, und es auch tust.",
    vorlage: ["Nachrichten-Vorlagen", "Erste DM:\n  Hey ___, du hast [Anlass]. [Eine echte Frage dazu]?\nNach 2 Tagen:\n  Mir ist zu deiner Sache noch [nützlicher Hinweis] eingefallen.\nNach 7 Tagen:\n  Ist das Thema bei dir gerade noch aktuell, ja oder nein?\nNach „Ich überlege“:\n  Woran genau würdest du die Entscheidung festmachen?\nNach einem Nein:\n  Alles gut. Kennst du jemanden, für den das gerade passt?"],
    levers: [
      L("Erste Nachricht", "Jemand Passendes folgt dir neu oder kommentiert. Was machst du?", ["Ich schreibe mit einer echten Frage", "Ich pitche oder schicke meinen Link", "Nichts"], "Entweder erfährt er nie, dass du ihn gesehen hast, oder er bekommt ein Angebot, bevor er dich kennt.", ["Stell eine kurze Frage zu dem, was er gemacht oder geschrieben hat, ohne Angebot.", "Gib zuerst etwas: einen Tipp zu seiner Situation.", "Schick 30 Sekunden Sprachnachricht mit seinem Namen.", "Nimm die Vorlagen unten als Start."]),
      L("Funkstille", "Er hat gelesen und antwortet nicht. Was passiert?", ["Ich fasse mit neuem Anlass nach", "Ich frage einmal „Hast du es gesehen?“", "Nichts"], "Keine Antwort heißt meistens „gerade nicht“, und du behandelst es wie ein Nein.", ["Fass zweimal nach: nach 2 und nach 7 Tagen, dann ist Ruhe.", "Schick etwas Nützliches, das genau zu ihm passt.", "Stell eine Ja-Nein-Frage, die man in zwei Sekunden beantwortet."]),
      L("Ohne Termin", "Jemand hat dein Gratisangebot geholt, aber nicht gebucht. Und dann?", ["Ich melde mich mit Bezug auf ihn", "Er bekommt allgemeine Mails", "Nichts"], "Er hat die Hand gehoben. Wärmer wird ein Kontakt selten.", ["Schreib mit Bezug auf seine Antworten: „Bei dir war das Profil offen, hast du schon etwas geändert?“", "Ruf kurz an, aber nur, wenn er es vorher erlaubt hat.", "Später, mit Budget und Einwilligung: Anzeigen nur an Leute, die schon auf deiner Seite waren."]),
      L("Ich überlege", "Am Ende des Gesprächs kommt „Ich überlege es mir“. Was tust du?", ["Wir setzen sofort einen Termin für die Entscheidung", "Ich sage „Melde dich einfach“", "Ich gebe Rabatt oder höre nie wieder etwas"], "Ohne Datum wird aus „Ich überlege“ ein stilles Nein.", ["Vereinbart noch im Gespräch Tag und Uhrzeit für die Entscheidung.", "Hol den Einwand heraus: Woran genau würdest du es festmachen?", "Zeig ihm einen Kunden, der genau dasselbe Bedenken hatte."]),
      L("Absage", "Was machst du mit einem Nein?", ["Grund notieren und nach einer Empfehlung fragen", "Ich bedanke mich", "Nichts"], "Ein Nein enthält dein nächstes Reel und oft deinen nächsten Kunden. Beides bleibt liegen.", ["Schreib jeden Grund in eine Liste. Daraus werden Reels und Änderungen am Angebot.", "Frag: Kennst du jemanden, für den das gerade passt?"]),
      L("System", "Woher weißt du, wem du heute schreiben musst?", ["Ein System sagt es mir", "Eine Liste, wenn ich daran denke", "Aus dem Kopf und meinen DMs"], "Es hängt an deinem Gedächtnis, also fällt es in vollen Wochen aus.", ["Leg jeden Tag 15 Minuten fest, in denen du nur nachfasst. Damit fängst du an.", "Lass dich morgens aufs Handy erinnern, wem du heute schreibst.", "Ab etwa 20 offenen Kontakten: eine Kundenliste (CRM), in der Test und Kalender von selbst landen."])
    ] }
];

const FIT = [
  { name: "Zum Schluss", q: "Wie oft wurde dein Angebot als Paket oder Programm schon gekauft?", a: ["Öfter als 20 Mal", "5 bis 20 Mal", "1 bis 4 Mal", "Noch nie"] },
  { name: "Zum Schluss", q: "Wenn der Weg klar ist: Wann willst du starten?", a: ["Sofort", "In 1 bis 3 Monaten", "Irgendwann", "Will mich nur informieren"] }
];

const Q = [
  ...STATIONS.flatMap((s, n) => s.levers.map((l) => ({ part: `Station ${n + 1} von 6 · ${s.name}`, q: l.q, a: l.a }))),
  ...FIT.map((f) => ({ part: f.name, q: f.q, a: f.a }))
];


// ---------- Zustand ----------
const S = { id: crypto.randomUUID(), name: "", i: 0, a: Q.map(() => null), shown: 0 };
const params = new URLSearchParams(location.search);
const tag = (params.get("q") || "direkt").slice(0, 80);
let firstTag = tag;
try { firstTag = localStorage.getItem("q_first") || tag; localStorage.setItem("q_first", firstTag); } catch (e) {}
const device = matchMedia("(max-width: 767px)").matches ? "mobil" : "desktop";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function send(table, row) {
  return fetch(SB + table, {
    method: "POST", keepalive: true,
    headers: { apikey: KEY, Authorization: "Bearer " + KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(row)
  });
}
const track = (type, question = null, value = null, ms = null) =>
  send("events", { session_id: S.id, type, question, value, tag, device, ms }).catch(() => {});

function show(id) {
  document.querySelectorAll(".screen").forEach((s) => (s.hidden = s.id !== id));
  window.scrollTo(0, 0);
  const h = document.getElementById(id).querySelector("h1, h2");
  if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
}

// ---------- Start ----------
$("#start-form").addEventListener("submit", (e) => {
  e.preventDefault();
  S.name = $("#name").value.trim().replace(/\s+/g, " ").slice(0, 60);
  if (!S.name) { $("#name").focus(); return; }
  track("start", null, { first: firstTag });
  renderQ(); S.shown = performance.now();
  show("s-quiz");
});

// ---------- Fragen ----------
function renderQ() {
  const q = Q[S.i];
  $("#q-part").textContent = q.part;
  $("#q-count").textContent = `Frage ${S.i + 1} von ${Q.length}`;
  $("#q-bar").style.width = `${(S.i / Q.length) * 100}%`;
  $("#q-text").textContent = q.q;
  $("#q-back").hidden = S.i === 0;
  $("#q-opts").innerHTML = q.a.map((o, k) =>
    `<button type="button" class="opt" role="radio" aria-checked="${S.a[S.i] === k}" data-k="${k}"><span class="opt__mark" aria-hidden="true"></span><span>${esc(o)}</span></button>`).join("");
}

let locked = false;
$("#q-opts").addEventListener("click", (e) => {
  const b = e.target.closest(".opt"); if (!b || locked) return;
  locked = true;
  S.a[S.i] = +b.dataset.k;
  b.setAttribute("aria-checked", "true");
  track("answer", S.i + 1, S.a[S.i], Math.round(performance.now() - S.shown));
  setTimeout(() => {
    locked = false;
    if (S.i < Q.length - 1) { S.i++; renderQ(); S.shown = performance.now(); if (scrollY > 0) scrollTo({ top: 0, behavior: "smooth" }); } else finish();
  }, 180);
});
$("#q-back").addEventListener("click", () => { if (S.i > 0) { S.i--; renderQ(); S.shown = performance.now(); } });

// ---------- Auswertung (feste Regeln, keine KI) ----------
const list = (items) => `<ul>${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

// Bewertung für den Setter (Termin-Knopf seit 2026-12-28 für alle): A = schon mindestens 5-mal verkauft und Start innerhalb von 3 Monaten.
function score() {
  const [bought, start] = S.a.slice(-2);
  const s = (2 - Math.min(bought, 2)) * 25 + (3 - start) * 16 + Math.round(S.a.slice(0, 36).reduce((n, k) => n + k, 0) / 72 * 2) ;
  const grade = bought <= 1 && start <= 1 ? "A" : start === 3 ? "C" : bought <= 2 && start <= 1 ? "B" : "C";
  return { score: Math.min(100, s), grade };
}

let RESULT, SCORE;
function finish() {
  const res = STATIONS.map((s, n) => {
    const a = S.a.slice(n * 6, n * 6 + 6);
    const points = a.reduce((sum, k) => sum + 2 - k, 0);
    return { s, n, a, points, light: points >= 10 ? 2 : points >= 6 ? 1 : 0, open: a.filter((k) => k > 0).length };
  });
  // Die zwei schwächsten Stationen mit offenen Hebeln, gezeigt in der Reihenfolge des Wegs.
  const focus = res.filter((r) => r.open).sort((x, y) => x.points - y.points || x.n - y.n).slice(0, 2).sort((x, y) => x.n - y.n);
  const title = focus.length ? "hier verlierst du Anfragen." : "dein Weg steht.";
  const lead = focus.length
    ? `Nach deinen Antworten fängst du am besten mit „${focus[0].s.name}“ an. ${focus[0].n === 0 && res[2].open ? "Deine Reels sind wahrscheinlich nicht das erste Problem: Solange die Positionierung wackelt, zeigen sie es nur." : "Alles danach bringt mehr, wenn diese Stelle sitzt."}`
    : "Nach deinen Antworten fehlt nichts Offensichtliches. Jetzt lohnt es sich zu messen, welches Reel Anfragen bringt.";
  const rest = res.filter((r) => r.open && !focus.includes(r));

  // Für Mail und Setter: dieselbe Roadmap als Daten
  RESULT = {
    title, lead,
    plan: res.map((r) => ({ name: r.s.name, open: r.open, light: r.light })),
    focus: focus.map((r) => ({ name: r.s.name, idee: r.s.idee, vorher: r.s.vorher, nachher: r.s.nachher, sitzt: r.s.sitzt, vorlage: r.s.vorlage,
      levers: r.s.levers.flatMap((l, i) => r.a[i] === 0 ? [] : [{ name: l.name, antwort: l.a[r.a[i]], befund: l.befund, tun: l.tun }]) })),
    rest: rest.map((r) => ({ name: r.s.name, open: r.open, tips: r.s.levers.flatMap((l, i) => r.a[i] === 0 ? [] : [`${l.name}: ${l.tun[0]}`]) }))
  };
  SCORE = score();
  track("finish", null, { answers: answerTexts(), focus: RESULT.focus.map((f) => f.name), grade: SCORE.grade });

  $("#q-bar").style.width = "100%";
  $("#r-name").textContent = S.name;
  $("#r-title").textContent = title;
  $("#r-lead").textContent = lead;

  $("#r-plan").innerHTML = res.map((r) =>
    `<li class="l${r.light}"><b>${r.s.name}${r === focus[0] ? "<em>Hier zuerst</em>" : ""}</b><span>${r.open ? `${r.open} von 6 Punkten offen` : "Alle 6 Punkte sitzen"}</span></li>`).join("");

  $("#r-focus").innerHTML = focus.map((r, k) => `
    <section class="card station">
      <p class="station__no">${k === 0 ? "Zuerst" : "Danach"}</p>
      <h2>${r.s.name}</h2>
      <p class="station__idee">${esc(r.s.idee)}</p>
      ${r.s.levers.map((l, i) => r.a[i] === 0 ? "" : `
        <div class="lever l${2 - r.a[i]}">
          <h3>${esc(l.name)}</h3>
          <p class="lever__you">Deine Antwort: ${esc(l.a[r.a[i]])}</p>
          <p>${esc(l.befund)}</p>
          <p class="lever__label">So würde ich es lösen</p>
          ${list(l.tun)}
        </div>`).join("")}
      <div class="ba">
        <div><span>Vorher</span><p>${esc(r.s.vorher)}</p></div>
        <div class="ba__after"><span>Nachher</span><p>${esc(r.s.nachher)}</p></div>
      </div>
      <div class="tpl">
        <div class="tpl__head"><b>${esc(r.s.vorlage[0])}</b><button type="button" class="copy">Kopieren</button></div>
        <pre>${esc(r.s.vorlage[1])}</pre>
      </div>
      <p class="station__done"><b>Es sitzt, wenn</b> ${esc(r.s.sitzt)}</p>
    </section>`).join("");

  $("#r-rest").hidden = !rest.length;
  $("#r-rest-list").innerHTML = rest.map((r) => `
    <details>
      <summary>${r.s.name}<span>${r.open} von 6 offen</span></summary>
      ${list(r.s.levers.flatMap((l, i) => r.a[i] === 0 ? [] : [`${l.name}: ${l.tun[0]}`]))}
    </details>`).join("");
  show("s-result");
  track("roadmap_view");
}
const answerTexts = () => Object.fromEntries(Q.map((q, k) => ["q" + (k + 1), S.a[k] === null ? null : q.a[S.a[k]]]));

$("#r-focus").addEventListener("click", (e) => {
  const b = e.target.closest(".copy"); if (!b) return;
  track("copy", null, b.closest(".station").querySelector("h2").textContent);
  navigator.clipboard.writeText(b.closest(".tpl").querySelector("pre").textContent)
    .then(() => (b.textContent = "Kopiert"), () => (b.textContent = "Bitte markieren"));
});

$("#to-contact").addEventListener("click", () => { $("#c-name").textContent = S.name; show("s-contact"); });

// ---------- Kontakt ----------
$("#contact-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target, btn = f.querySelector("button[type=submit]"), err = $("#c-error");
  const email = f.email.value.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { err.textContent = "Bitte prüf deine E-Mail-Adresse."; err.hidden = false; f.email.focus(); return; }
  err.hidden = true; btn.disabled = true; btn.textContent = "Wird gesendet …";
  const ig = f.instagram.value.trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/.*$/, "").slice(0, 60) || null;
  const lead = {
    id: S.id, first_name: S.name, email, phone: f.phone.value.trim().slice(0, 40) || null,
    call_ok: f.call_ok.checked, instagram: ig, answers: answerTexts(),
    result: { ...RESULT, quiz: "reel-vorbei", mails_ok: f.mails.checked, first_tag: firstTag, device },
    score: SCORE.score, grade: SCORE.grade, tag
  };
  try {
    const res = await send("leads", lead);
    if (!res.ok && res.status !== 409) throw new Error(res.status);
  } catch (x) {
    btn.disabled = false; btn.textContent = "Roadmap anfordern";
    err.textContent = "Das hat nicht geklappt. Versuch es bitte gleich noch einmal."; err.hidden = false; return;
  }
  track("contact", null, { call_ok: lead.call_ok, instagram: !!ig, phone: !!lead.phone, mails: lead.result.mails_ok });
  // n8n holt den Lead selbst aus Supabase (claim_lead), hier geht nur die Kennung raus.
  if (CFG.webhook) fetch(CFG.webhook + "?id=" + S.id, { method: "POST", keepalive: true, mode: "no-cors" }).catch(() => {});
  $("#t-name").textContent = S.name;
  const cal = $("#t-cal");
  if (CFG.cal) {
    const u = new URL(CFG.cal);
    u.searchParams.set("name", S.name); u.searchParams.set("email", email);
    u.searchParams.set("metadata[quiz_id]", S.id); u.searchParams.set("metadata[q]", tag);
    cal.querySelector("a").href = u.toString();
    cal.hidden = false;
  }
  show("s-thanks");
});
$("#t-cal").addEventListener("click", (e) => { if (e.target.closest("a")) track("book_click"); });
