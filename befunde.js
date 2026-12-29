// Auswertungstexte, von Pascal am 2026-12-29 abgenommen. Quelle: Angebot/Quiz-Konzept-2026-12-29.md
const BEFUND = {
 "P1": {
  "titel": "Man empfiehlt dich, aber nicht für etwas Bestimmtes",
  "text": "Wer dich empfiehlt, sagt wahrscheinlich, dass du gut bist. Das ist nett, hilft dem anderen aber wenig. Er weiß dann nicht, ob du genau für sein Problem der Richtige bist. Bei einem Post ist es noch schwerer, denn da steht niemand daneben und erklärt dich.",
  "klaeren": "Welches Problem deine besten Kunden verbindet. Daraus machen wir einen Satz, den jeder weitersagen kann."
 },
 "P2": {
  "titel": "Man weiß, wofür du gut bist, aber nicht, was man bei dir bekommt",
  "text": "Dein Problem ist klar, das haben viele nicht. Danach wird es für einen Fremden aber unscharf: Er sieht nicht, was am Ende anders ist und wie der Weg dorthin aussieht. Ein Freund könnte ihm das erklären. Dein Post kann es nicht.",
  "klaeren": "Wie der letzte Tag mit deinem Kunden aussieht. Von dort bauen wir dein Angebot rückwärts."
 },
 "V1": {
  "titel": "Dein bester Beweis bleibt unter vier Augen",
  "text": "Wenn dich jemand empfiehlt, sagt er: „Bei mir hat es geklappt.“ Dieser Satz verkauft für dich, und auf Instagram fehlt er. Ein Fremder sieht dort, was du weißt. Was du bei jemandem verändert hast, muss er sich denken. Dabei braucht es gar keinen Namen, denn er muss nur die Lage wiedererkennen.",
  "klaeren": "Welche Kundengeschichte du zuerst erzählst, auch wenn deine Kunden nicht genannt werden wollen."
 },
 "V2": {
  "titel": "Dein Profil arbeitet noch nicht für dich",
  "text": "Wer nach einem Post auf dein Profil tippt, gibt dir ein paar Sekunden. In dieser Zeit müssen Name, Bio, Highlights und angepinnte Beiträge zusammen zeigen, wem du hilfst, wer du bist und dass es schon bei jemandem geklappt hat. Bei dir fehlt davon noch etwas: [nicht angekreuzte Elemente]. Dann geht auch jemand wieder, dem dein Post gefallen hat.",
  "klaeren": "Welches Element bei dir zuerst dran ist und was genau dort stehen soll."
 },
 "N1": {
  "titel": "Ein guter Post reicht deinem Traumkunden noch nicht",
  "text": "Jemand sieht einen Post von dir und findet dich gut. Für ein Gespräch reicht das selten. Er muss dich immer wieder sehen, bis er dir vertraut, und in der Zwischenzeit brauchst du einen Weg, ihn zu erreichen. Den gibt es bei dir noch nicht, denn er kann dir nirgends seinen Kontakt dalassen. Also entscheidet der Zufall, ob er deinen nächsten Post noch sieht.",
  "klaeren": "Wofür dir jemand gern seinen Kontakt gibt, und welche Posts ihn danach bis zum Erstgespräch begleiten."
 },
 "N2": {
  "titel": "Nach deinem Post ist Schluss",
  "text": "Dein Post kann gut sein, und trotzdem passiert danach nichts. Wer dir nur folgen soll oder gar nichts hört, scrollt weiter. Das heißt nicht, dass er kein Interesse hatte. Er wusste wahrscheinlich nicht, was er jetzt tun soll.",
  "klaeren": "Was jemand nach deinem Post als Nächstes tun soll, und was er dafür bekommt."
 },
 "N3": {
  "titel": "Dein Weg verläuft sich",
  "text": "Du sagst den Leuten, was sie tun sollen. Danach wird es aber unklar, weil der Link oder der erste Kontakt nicht dazu passt. Mit jedem Schritt, den jemand selbst suchen muss, verlierst du wahrscheinlich ein paar.",
  "klaeren": "Den ganzen Weg vom Post bis zum Termin, einmal aus der Sicht eines Fremden."
 },
 "C": {
  "titel": "Du bist gut, aber potenzielle Kunden finden dich online kaum",
  "text": "Deine Kunden kommen bisher über Menschen, die dich kennen. Das spricht für deine Arbeit. Es heißt aber auch: Meldet sich eine Weile niemand, kannst du wenig tun. Für Werbung ist es trotzdem noch zu früh, solange nicht klar ist, was jemand danach sieht.",
  "klaeren": "Ob sich ein zweiter Weg neben den Empfehlungen für dich gerade lohnt. Wenn nicht, sage ich dir das."
 },
 "D": {
  "titel": "Für dich zählt gerade nur der erste Kunde",
  "text": "Ich sage es dir ehrlich: Mehr Posts oder Werbung lösen das wahrscheinlich noch nicht. Bevor Fremde dir vertrauen, brauchst du ein paar Menschen, denen du schon geholfen hast. Die findest du am ehesten unter Leuten, die dich kennen.",
  "klaeren": "Wem du zuerst hilfst, und ob ich dir dabei überhaupt schon nützen kann."
 },
 "S1": {
  "titel": "Dein Weg steht",
  "text": "Nach deinen Antworten fehlt nichts Offensichtliches, und es fragen schon Fremde bei dir an. Jetzt zählt, wie viele Leute diesen Weg überhaupt gehen.",
  "klaeren": "Woher die nächsten passenden Leute kommen."
 },
 "S2": {
  "titel": "Deine Antworten zeigen die Lücke nicht",
  "text": "Eigentlich ist bei dir alles da, was es braucht. Dass darüber gerade Fremde zu dir kommen, sehe ich in deinen Antworten aber nicht. Dann steckt es wahrscheinlich in etwas, das kein Test zeigt, und ich muss mir deinen Weg selbst anschauen.",
  "klaeren": "Was mir auffällt, wenn ich als Fremder zu dir komme."
 }
};
const ZUSATZ = {
 "L1": "Ist viel los, postest du weniger. Wird es ruhig, fängst du wieder richtig an, aber bis dann etwas zurückkommt, vergeht Zeit. Dein Loch im Kalender entsteht wahrscheinlich nicht erst, wenn er leer ist, sondern schon, während du viele Kunden hast.",
 "L2": "Ist viel los, postest du nicht. Wird es ruhig, fängst du wieder an, aber bis dann etwas zurückkommt, vergeht Zeit. Dein Loch im Kalender entsteht wahrscheinlich nicht erst, wenn er leer ist, sondern schon, während du ausgebucht bist.",
 "W1": "Du hast schon mehr als 500 € für Werbung ausgegeben, und es kam kein Kunde. Die Leute sind [auf deinem Instagram-Profil] gelandet. Bevor du wieder Geld ausgibst, lohnt sich der Blick auf genau diese Stelle, denn neue Anzeigen schicken die nächsten Leute auch nur dorthin.",
 "W2": "Du weißt nicht, wie viele Kunden über deine Werbung kamen. Damit bist du nicht allein, aber so kannst du auch nicht entscheiden, ob du weitermachen sollst.",
 "F": "Du schreibst nicht noch mal, weil du nicht aufdringlich sein willst. Der andere denkt vielleicht, du hast gerade keinen Platz. Wahrscheinlich wartet da jemand."
};
