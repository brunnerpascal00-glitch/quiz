// Quiz nach „Die Empfehlung nachbauen“: Überblick, drei Teile, tiefer am schwächsten Teil, Schluss. Auswertung mit festen Regeln im Browser.
// Konzept und Abnahme: Angebot/Quiz-Konzept-2026-12-29.md. Texte der Auswertung: befunde.js.
// Punkte je Antwort: 0 = gut, 1 = halb, 2 = Lücke. Ohne p zählt die Frage nicht.
// Daten: anonyme Ereignisse (events) ab dem Start, Kontakt erst mit dem Formular (leads).

const CFG = document.body.dataset;
const SB = "https://ivqonxfwsbbyzfqwpgnx.supabase.co/rest/v1/";
const KEY = "sb_publishable_jpH6xStrLJcEPN-DVhTSXA_oiQUPgwU";

const TEILE = ["Passt zu mir", "Vertrauen", "Nächster Schritt"];
const kunden = (a) => !a.woher?.includes(5), posts = (a) => a.online === 0 || a.online === 2, werbung = (a) => a.online === 1 || a.online === 2;
const PROFIL = ["dein Thema neben dem Namen", "eine Bio, die sagt, wem du hilfst", "Highlights mit Kunden, Stimmen oder Ergebnissen", "angepinnte Beiträge, die dich vorstellen oder Ergebnisse zeigen"];

const FRAGEN = [
  { id: "beruf", g: "Überblick", q: "Was machst du beruflich?", a: ["Coach", "Berater", "Trainer", "Makler, Finanz- oder Versicherungsberater", "Marketing oder Agentur", "Etwas anderes"] },
  { id: "woher", g: "Überblick", q: "Woher kamen deine letzten Kunden?", multi: true, allein: 5, a: ["Mund-zu-Mund-Empfehlung", "Netzwerk oder Veranstaltungen", "Social-Media-Posts", "Bezahlte Werbung", "Google oder meine Website", "Ich habe noch keine Kunden"] },
  { id: "neue", g: "Überblick", wenn: kunden, q: "Wie viele neue Kunden gewinnst du pro Monat?", a: ["Weniger als einen", "1", "2 bis 5", "Mehr als 5", "Schwankt stark: mal mehrere, mal keiner"] },
  { id: "online", g: "Überblick", q: "Was davon hast du schon gemacht?", a: ["Eigene Posts oder Videos", "Bezahlte Werbung", "Beides", "Keins von beiden"] },
  { id: "ausgaben", g: "Überblick", wenn: werbung, q: "Wie viel hast du für Werbung insgesamt ungefähr ausgegeben?", a: ["Unter 100 €", "100 bis 500 €", "500 bis 2.000 €", "Mehr als 2.000 €", "Weiß ich nicht"] },
  { id: "wkunden", g: "Überblick", wenn: (a) => werbung(a) && kunden(a), q: "Wie viele Kunden kamen über diese Werbung?", a: ["Keiner", "1 bis 2", "3 bis 5", "Mehr als 5", "Weiß ich nicht"] },
  { id: "ziel", g: "Überblick", wenn: werbung, q: "Wo sind die Leute gelandet, wenn sie auf deine Werbung geklickt haben?", a: ["Auf meinem Instagram-Profil", "Auf meiner Website", "Direkt in meinem Kalender", "In einem Formular", "Weiß ich nicht"] },
  { id: "oft", g: "Überblick", wenn: posts, q: "Wie oft postest du pro Woche auf Instagram?", a: ["Zurzeit gar nicht", "Unregelmäßig", "1-mal", "2- bis 3-mal", "4-mal oder öfter", "Ich poste woanders, zum Beispiel auf LinkedIn"] },
  { id: "themen", g: "Überblick", wenn: (a) => posts(a) && a.oft !== 0, q: "Wie kommst du meistens auf die Themen für deine Posts und Videos?", a: ["Ein Kunde hatte das Problem gerade", "Mir fällt spontan etwas ein", "Ich sehe es bei anderen", "Ich habe eine feste Themenliste"] },
  { id: "viele", g: "Überblick", wenn: (a) => posts(a) && kunden(a), q: "Wenn du gerade viele Kunden hast: Was passiert dann mit deinen Posts?", a: ["Ich poste normal weiter", "Ich poste weniger", "Ich poste gar nicht mehr"] },
  { id: "fremder", g: "Überblick", wenn: posts, q: "Wann hat dich zuletzt ein Fremder wegen eines Posts nach deiner Hilfe gefragt?", a: ["In den letzten 4 Wochen", "Länger her", "Noch nie", "Ich weiß nicht, woher die Leute kamen"] },

  { id: "empf", kurz: "Empfehlung", t: 0, wenn: kunden, q: "Ein Kunde empfiehlt dich einem Freund. Was sagt er über dich?", a: ["Er nennt genau das Problem, das ich löse", "Er sagt, dass ich gut bin", "Das weiß ich nicht"], p: [0, 1, 2] },
  { id: "kauft", kurz: "Dein Angebot", t: 0, q: "Was kauft ein Kunde bei dir?", a: ["Ein Programm mit festem Ziel und Ablauf", "Ein Paket mit mehreren Terminen", "Einzelne Stunden", "Bei jedem Kunden etwas anderes", "Ich habe noch kein Angebot"], p: [0, 1, 2, 2, 2] },
  { id: "erz", kurz: "Kundenerfolge zeigen", t: 1, wenn: (a) => posts(a) && kunden(a), q: "Was hält dich davon ab, von deinen Kunden und ihren Ergebnissen zu erzählen?", a: ["Das ist vertraulich", "Ich habe sie nie gefragt", "Es klingt schnell nach Angeben", "Daran habe ich noch nicht gedacht", "Nichts, das mache ich oft"], p: [2, 2, 2, 2, 0] },
  { id: "profil", kurz: "Dein Profil", t: 1, wenn: posts, q: "Was findet man auf deinem Instagram-Profil?", multi: true, allein: 4, a: ["Mein Thema direkt neben dem Namen", "Eine Bio, die sagt, wem ich helfe", "Highlights mit Kunden, Stimmen oder Ergebnissen", "Angepinnte Beiträge, die mich vorstellen oder Ergebnisse zeigen", "Nichts davon oder weiß ich nicht"], punkte: (v) => { const n = v.filter((x) => x < 4).length; return n === 4 ? 0 : n > 1 ? 1 : 2; } },
  { id: "nach", kurz: "Ziel deines letzten Posts", t: 2, wenn: posts, q: "Denk an deinen letzten Post: Was sollte jemand danach tun?", a: ["Mir schreiben", "Sich etwas Kostenloses holen", "Mir folgen", "Liken oder kommentieren", "Darüber habe ich nicht nachgedacht"], p: [0, 0, 1, 1, 2] },
  { id: "link", kurz: "Link in deinem Profil", t: 2, wenn: (a) => posts(a) || werbung(a), q: "Wohin kommt jemand, der auf den Link in deinem Profil tippt?", a: ["Auf meine Website", "Direkt in meinen Kalender", "Zu etwas Kostenlosem", "Auf eine Seite mit vielen Links", "Etwas anderes", "Ich habe keinen Link"], p: [1, 1, 0, 2, 1, 2] },
  { id: "vorab", kurz: "Vor dem Gespräch gibt es", t: 2, q: "Was kann jemand von dir bekommen, bevor er mit dir spricht?", a: ["Etwas Kostenloses zu genau seinem Problem", "Etwas Allgemeines wie ein PDF oder einen Newsletter", "Nichts"], p: [0, 1, 2] },
  { id: "erst", kurz: "So geht es los", t: 2, q: "Jemand will mit dir arbeiten. Was passiert als Erstes?", a: ["Er bucht ein Erstgespräch", "Er holt sich erst etwas Kostenloses", "Er kauft direkt auf meiner Website", "Wir schreiben oder telefonieren", "Jedes Mal anders"], p: [0, 0, 0, 1, 2] },

  { id: "drei", tief: 0, wenn: kunden, q: "Womit kamen deine letzten drei Kunden zu dir?", a: ["Alle mit demselben Problem", "Zwei mit demselben Problem", "Alle mit etwas anderem", "Kann ich nicht sagen"] },
  { id: "wer", tief: 0, q: "Welche Leute fragen bei dir an?", a: ["Meistens passende", "Viele, die nur mal fragen wollen", "Ganz gemischt"] },
  { id: "anfang", tief: 1, q: "Womit fangen deine Posts und Videos meistens an?", a: ["Mit einem Tipp", "Mit einer Situation, die ein Kunde erlebt hat", "Mit meiner Meinung zu einem Thema", "Mit etwas aus meinem Alltag"] },
  { id: "still", tief: 2, q: "Jemand hatte Interesse und meldet sich nicht mehr. Was hält dich davon ab, noch mal zu schreiben?", a: ["Ich will nicht aufdringlich sein", "Ich vergesse es, wenn viel los ist", "Ich weiß nicht, was ich schreiben soll", "Nichts, das mache ich"] },

  { id: "insta", g: "Bonus", frei: true, q: "Bonus: deine Profilauswertung", text: "Trag deinen Instagram-Namen ein. Ich schaue mir dein Profil persönlich an und sage dir, was mir auffällt. Kostenlos." },
  { id: "wert", g: "Letzte Frage", wenn: kunden, q: "Wie viel zahlt dir ein Kunde meistens insgesamt?", a: ["Unter 500 €", "500 bis 1.500 €", "1.500 bis 3.000 €", "Über 3.000 €"] }
];
const F = Object.fromEntries(FRAGEN.map((f) => [f.id, f]));

// ---------- Regeln (rein, ohne Seite testbar) ----------
const punkteFrage = (f, a) => f.punkte ? f.punkte(a[f.id]) : f.p[a[f.id]];
const kern = (a) => FRAGEN.filter((f) => f.tief === undefined && (!f.wenn || f.wenn(a)));
// Teile mit mindestens zwei Antworten und Schnitt ab 1, der schwächste zuerst; Gleichstand in der Reihenfolge des Wegs.
function schwach(a) {
  return TEILE.map((name, t) => {
    const v = FRAGEN.filter((f) => f.t === t && a[f.id] !== undefined).map((f) => punkteFrage(f, a));
    return { t, n: v.length, s: v.reduce((x, y) => x + y, 0) / (v.length || 1) };
  }).filter((x) => x.n >= 2 && x.s >= 1).sort((x, y) => y.s - x.s || x.t - y.t).map((x) => x.t);
}
const kanal = (a) => posts(a) || werbung(a);
function folge(a) {
  const k = kern(a), teile = k.filter((f) => f.t !== undefined);
  if (teile.some((f) => a[f.id] === undefined) || !kunden(a) || !kanal(a)) return k;
  const t = schwach(a)[0], tief = FRAGEN.filter((f) => f.tief !== undefined && f.tief === t && (!f.wenn || f.wenn(a)) && (f.id !== "anfang" || posts(a)));
  const i = k.findIndex((f) => f.id === "insta");
  return [...k.slice(0, i), ...tief, ...k.slice(i)];
}
function befund(a) {
  const auff = schwach(a);
  const text = (t) => t === 0 ? (a.empf >= 1 ? "P1" : "P2") : t === 1 ? (a.erz !== undefined && a.erz !== 4 ? "V1" : "V2")
    : a.vorab === 2 && a.link !== 2 && a.nach !== 1 ? "N1" : a.nach >= 2 ? "N2" : "N3";
  let liste = !kunden(a) ? [{ k: "D" }, ...auff.filter((t) => t === 2).map((t) => ({ k: text(t), t }))]
    : !kanal(a) ? [{ k: "C" }, ...auff.map((t) => ({ k: text(t), t }))] : auff.map((t) => ({ k: text(t), t }));
  if (!liste.length) liste = [{ k: a.fremder === 0 ? "S1" : "S2" }];
  const zusatz = werbung(a) && kunden(a) && a.wkunden === 0 && (a.ausgaben === 2 || a.ausgaben === 3) ? "W1"
    : werbung(a) && a.wkunden === 4 ? "W2"
    : a.woher.includes(0) && a.neue === 4 && a.viele >= 1 ? "L" + a.viele
    : a.still === 0 && a.erst === 3 ? "F" : null;
  const aktiv = (posts(a) && a.oft !== 0) || werbung(a);
  const grade = !kunden(a) ? "D" : !aktiv ? "C" : a.wert >= 2 ? "A" : "B";
  return { liste: liste.slice(0, 2), zusatz, grade, auff };
}
// Wer nicht auf Instagram postet, liest überall nur „Posts“ und „Profil“.
const passend = (s, a) => a.oft !== 5 ? s : s.replace("deinem Instagram-Profil", "deinem Profil").replace("und auf Instagram fehlt er", "und in deinen Posts fehlt er");
function befundText(k, a) {
  const b = BEFUND[k], fehlt = PROFIL.filter((_, i) => !(a.profil || []).includes(i));
  const reihe = fehlt.length > 1 ? fehlt.slice(0, -1).join(", ") + " und " + fehlt.at(-1) : fehlt[0] || "";
  return { titel: b.titel, text: passend(b.text.replace("[nicht angekreuzte Elemente]", reihe), a), klaeren: b.klaeren };
}
const ZIEL = ["auf deinem Instagram-Profil", "auf deiner Website", "direkt in deinem Kalender", "in einem Formular"];
function zusatzText(k, a) {
  if (k !== "W1") return ZUSATZ[k];
  return a.ziel === 4 ? "Du hast schon mehr als 500 € für Werbung ausgegeben, und es kam kein Kunde. Wo die Leute nach dem Klick gelandet sind, weißt du nicht. Genau das würde ich klären, bevor du wieder Geld ausgibst."
    : ZUSATZ.W1.replace("[auf deinem Instagram-Profil]", ZIEL[a.ziel]);
}

// ---------- Zustand ----------
const S = { id: crypto.randomUUID(), name: "", a: {}, jetzt: "beruf", shown: 0, start: 0 };
const params = new URLSearchParams(location.search);
const tag = (params.get("q") || "direkt").slice(0, 80);
let firstTag = tag;
try { firstTag = localStorage.getItem("q_first") || tag; localStorage.setItem("q_first", firstTag); } catch (e) {}
const device = matchMedia("(max-width: 767px)").matches ? "mobil" : "desktop";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Lokal wird nichts gespeichert und keine Mail ausgelöst.
const LOKAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
function send(table, row) {
  if (LOKAL) { console.info("lokal, nicht gesendet:", table, row); return Promise.resolve(new Response(null, { status: 201 })); }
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
  S.start = Date.now();
  renderQ(); show("s-quiz");
});

// ---------- Fragen ----------
const teilVon = (f) => f.g || TEILE[f.t ?? f.tief];
function renderQ() {
  const f = F[S.jetzt], weg = folge(S.a), i = weg.indexOf(f);
  $("#q-part").textContent = teilVon(f);
  $("#q-count").textContent = i < 4 ? "etwa 3 Minuten" : `noch ${weg.length - i} ${weg.length - i === 1 ? "Schritt" : "Schritte"}`;
  $("#q-text").textContent = passend(f.q, S.a);
  $(".hint").textContent = f.multi ? "Du kannst mehrere auswählen." : f.text || "";
  $("#q-back").hidden = i === 0;
  const box = $("#q-opts"), wahl = S.a[f.id];
  box.setAttribute("role", f.multi ? "group" : f.frei ? "presentation" : "radiogroup");
  if (f.frei) box.innerHTML = `<form id="insta-form" novalidate><label class="sr" for="insta">Instagram-Name</label><input id="insta" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="80" placeholder="@deinname" value="${esc(wahl || "")}"><button class="btn" type="submit">Bonus freischalten</button><button class="btn btn--ghost" type="button" id="insta-ohne">Weiter ohne Bonus</button></form>`;
  else box.innerHTML = f.a.map((o, k) => {
    const an = f.multi ? (wahl || []).includes(k) : wahl === k;
    return `<button type="button" class="opt" role="${f.multi ? "checkbox" : "radio"}" aria-checked="${an}" data-k="${k}"><span class="opt__mark" aria-hidden="true"></span><span>${esc(o)}</span></button>`;
  }).join("") + (f.multi ? `<button type="button" class="btn" id="q-weiter"${wahl?.length ? "" : " disabled"}>Weiter</button>` : "");
  S.shown = performance.now();
}

let locked = false;
function antworte(wert) {
  const f = F[S.jetzt];
  S.a[f.id] = wert;
  // Antworten auf Fragen, die nicht mehr zum Weg gehören, verwerfen. Zweimal, weil sich der schwächste Teil dadurch ändern kann.
  for (let n = 0; n < 2; n++) { const ids = new Set(folge(S.a).map((x) => x.id)); Object.keys(S.a).forEach((id) => ids.has(id) || delete S.a[id]); }
  track("answer", FRAGEN.indexOf(f) + 1, f.frei ? !!wert : { id: f.id, a: wert }, Math.round(performance.now() - S.shown));
  const weg = folge(S.a), i = weg.indexOf(f), naechste = weg.slice(i + 1).find((x) => S.a[x.id] === undefined) || weg.find((x) => S.a[x.id] === undefined);
  locked = true;
  setTimeout(() => {
    locked = false;
    if (!naechste) return finish();
    S.vorher = f.id; S.jetzt = naechste.id; renderQ();
    if (scrollY > 0) scrollTo({ top: 0, behavior: "smooth" });
  }, 180);
}
$("#q-opts").addEventListener("click", (e) => {
  if (locked) return;
  if (e.target.closest("#insta-ohne")) return antworte("");
  const f = F[S.jetzt];
  if (e.target.closest("#q-weiter")) return antworte([...document.querySelectorAll('#q-opts .opt[aria-checked="true"]')].map((b) => +b.dataset.k));
  const b = e.target.closest(".opt"); if (!b) return;
  if (!f.multi) { b.setAttribute("aria-checked", "true"); return antworte(+b.dataset.k); }
  const an = b.getAttribute("aria-checked") !== "true", k = +b.dataset.k;
  document.querySelectorAll("#q-opts .opt").forEach((o) => { if (an && (k === f.allein || +o.dataset.k === f.allein)) o.setAttribute("aria-checked", "false"); });
  b.setAttribute("aria-checked", an);
  $("#q-weiter").disabled = !document.querySelector('#q-opts .opt[aria-checked="true"]');
});
const instaName = (s) => s.trim().replace(/^@/, "").replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, "").replace(/[?#].*$/, "").replace(/\/$/, "").slice(0, 60);
$("#q-opts").addEventListener("submit", (e) => {
  e.preventDefault();
  const n = instaName($("#insta").value);
  if (!n) { $("#insta").focus(); return; }
  if (!locked) antworte(n);
});
$("#q-back").addEventListener("click", () => {
  const weg = folge(S.a), i = weg.findIndex((f) => f.id === S.jetzt);
  if (i > 0 && !locked) { S.vorher = null; S.jetzt = weg[i - 1].id; renderQ(); }
});

// ---------- Auswertung ----------
const antwortText = (f, a) => f.frei ? a[f.id] || "nein" : f.multi ? a[f.id].map((k) => f.a[k]).join(", ") : f.a[a[f.id]];
const answerTexts = () => Object.fromEntries(FRAGEN.filter((f) => S.a[f.id] !== undefined).map((f) => [f.id, antwortText(f, S.a)]));
let RESULT;
function finish() {
  const b = befund(S.a), sek = Math.round((Date.now() - S.start) / 1000);
  const markiert = [S.a.beruf >= 4 && "Beruf passt nicht sicher", sek < 40 && "sehr schnell durchgeklickt", S.a.woher.includes(3) && !werbung(S.a) && "Widerspruch bei Werbung"].filter(Boolean);
  RESULT = {
    quiz: "empfehlung", liste: b.liste.map(({ k, t }) => ({
      k, teil: t === undefined ? null : TEILE[t], ...befundText(k, S.a),
      antworten: t === undefined ? [] : FRAGEN.filter((f) => f.t === t && S.a[f.id] !== undefined && punkteFrage(f, S.a) > 0).sort((x, y) => punkteFrage(y, S.a) - punkteFrage(x, S.a))
        .map((f) => ({ q: passend(f.q, S.a), a: antwortText(f, S.a), kurz: f.kurz, ak: f.id === "profil" ? `${S.a.profil.filter((x) => x < 4).length} von 4 Punkten erfüllt` : antwortText(f, S.a) }))
    })),
    zusatz: b.zusatz && zusatzText(b.zusatz, S.a), grade: b.grade, markiert, sek, meta: "AB".includes(b.grade) && !markiert.length,
    teile: TEILE.map((name, t) => {
      const v = FRAGEN.filter((f) => f.t === t && S.a[f.id] !== undefined).map((f) => punkteFrage(f, S.a));
      return { name, stand: v.length < 2 ? "offen" : b.auff[0] === t ? "zuerst" : b.auff.includes(t) ? "luecke" : "gut" };
    })
  };
  track("finish", null, { answers: { ...answerTexts(), insta: undefined }, befunde: b.liste.map((x) => x.k), zusatz: b.zusatz, grade: b.grade });
  zeigErgebnis();
  show("s-result");
}
const klein = (s) => s[0].toLowerCase() + s.slice(1);
const STAND = { gut: "Sitzt schon", zuerst: "Hier fängst du an", luecke: "Auch hier gehen dir wahrscheinlich Leute verloren", offen: "Schauen wir im Gespräch an" };
function zeigErgebnis() {
  const [erster] = RESULT.liste;
  $("#r-name").textContent = S.name;
  $("#r-title").textContent = klein(erster.titel) + ".";
  $("#r-figur").src = `assets/figur/${erster.k === "S1" ? "jubel" : "steht-links"}.webp`;
  $("#r-teile").innerHTML = RESULT.teile.map((t) => `<li class="${t.stand}"><b>${t.name}</b><span>${STAND[t.stand]}</span></li>`).join("");
}

// ---------- Kontakt ----------
// Macht aus der Eingabe eine internationale Nummer oder null.
function nummer(land, roh) {
  let n = roh.replace(/[^\d+]/g, "").replace(/^00/, "+");
  if (!n.startsWith("+")) { if (!land) return null; n = land + n.replace(/^0+/, ""); }
  n = n.replace(/^(\+(?:49|43|41))0+/, "$1");
  return /^\+[1-9]\d{7,14}$/.test(n) ? n : null;
}
$("#contact-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target, btn = f.querySelector("button[type=submit]"), err = $("#c-error");
  const fehler = (t, feld) => { err.textContent = t; err.hidden = false; feld.focus(); };
  const email = f.email.value.trim(), phone = nummer(f.land.value, f.phone.value);
  err.hidden = true;
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fehler("Bitte prüf deine E-Mail-Adresse.", f.email);
  if (!phone) return fehler("Bitte prüf deine Telefonnummer.", f.phone);
  if (!f.call_ok.checked) return fehler("Bitte setz noch das Häkchen, damit ich dich anrufen darf.", f.call_ok);
  btn.disabled = true; const alt = btn.textContent; btn.textContent = "Wird gesendet …";
  const lead = {
    id: S.id, first_name: S.name, email, phone, call_ok: true, instagram: S.a.insta || null, answers: answerTexts(),
    result: { ...RESULT, first_tag: firstTag, device }, grade: RESULT.grade, tag
  };
  try {
    const res = await send("leads", lead);
    if (!res.ok && res.status !== 409) throw new Error(res.status);
  } catch (x) {
    btn.disabled = false; btn.textContent = alt;
    err.textContent = "Das hat nicht geklappt. Versuch es bitte gleich noch einmal."; err.hidden = false; return;
  }
  track("contact");
  if (RESULT.meta && !tag.startsWith("test")) dispatchEvent(new CustomEvent("quiz-lead", { detail: S.id })); // für das Meta-Pixel, siehe cookie.js
  // n8n holt den Lead selbst aus Supabase (claim_lead), hier geht nur die Kennung raus.
  if (CFG.webhook && !LOKAL) fetch(CFG.webhook + "?id=" + S.id, { method: "POST", keepalive: true, mode: "no-cors" }).catch(() => {});
  zeigDanke(email, phone);
  show("s-thanks");
});
