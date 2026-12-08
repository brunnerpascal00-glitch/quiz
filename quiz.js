// Quiz „Wo steckt dein Doppeltes?“ – eine Frage pro Bildschirm, Auswertung im Browser.
// Daten: anonyme Ereignisse (events) ab dem Start, Kontakt erst auf der letzten Seite (leads).
// Der Vorname bleibt im Browser, bis jemand die Roadmap anfordert.

const CFG = document.body.dataset;
const SB = "https://ivqonxfwsbbyzfqwpgnx.supabase.co/rest/v1/";
const KEY = "sb_publishable_jpH6xStrLJcEPN-DVhTSXA_oiQUPgwU";

// [Teil, [[Frage, Antworten, max (1 = Einfachwahl, 0 = Freitext)]]]
const PARTS = [
  ["Du und dein Coaching", [
    ["Was coachst du hauptsächlich?", "Life und Mindset · Beziehung und Familie · Karriere und Beruf · Ernährung und Fitness · Persönlichkeit und Kommunikation · Etwas anderes", 1],
    ["Ist Coaching dein Hauptberuf?", "Ja, voll · Ja, mit Nebenjob · Nein, nebenberuflich", 1],
    ["Mit wem arbeitest du vor allem?", "Privatpersonen, die selbst zahlen · Firmen · Beides etwa gleich", 1]]],
  ["Deine Zahlen", [
    ["Wie viele Einzelstunden gibst du in einer normalen Woche?", "0–5 · 6–10 · 11–15 · 16–20 · Über 20", 1],
    ["Was kostet bei dir eine Stunde?", "Unter 70 € · 70–100 € · 100–140 € · 140–200 € · Über 200 €", 1],
    ["Wie verkaufst du dein Coaching?", "Nur Einzelstunden · Karten (5er oder 10er) · Paket mit fester Laufzeit · Mehrere Angebote nebeneinander", 1],
    ["Wie viel Umsatz machst du im Monat mit Coaching?", "Unter 3.000 € · 3.000–5.000 € · 5.000–7.000 € · 7.000–10.000 € · 10.000–15.000 € · Über 15.000 € · Möchte ich nicht sagen", 1],
    ["Was zahlt ein Kunde dir im Schnitt insgesamt?", "Unter 300 € · 300–800 € · 800–1.500 € · 1.500–3.000 € · Über 3.000 € · Weiß ich nicht", 1],
    ["Wie viele neue Kunden gewinnst du im Monat?", "0–1 · 2 · 3–4 · 5–7 · Mehr als 7", 1],
    ["Wenn du vier Wochen nicht coachst: Wie viel deines Umsatzes bleibt?", "Nichts · Weniger als die Hälfte · Mehr als die Hälfte · Er läuft weiter", 1]]],
  ["Wie Kunden zu dir kommen", [
    ["Woher kommen die meisten deiner Kunden?", "Empfehlungen · Instagram · LinkedIn · Website oder Google · Werbung · Netzwerk und Veranstaltungen · Weiß ich nicht", 1],
    ["Wie viele Erstgespräche führst du im Monat?", "0–2 · 3–5 · 6–10 · Mehr als 10", 1],
    ["Von 10 Erstgesprächen: Wie viele kaufen?", "0–1 · 2–3 · 4–5 · 6 oder mehr · Weiß ich nicht", 1],
    ["Wie läuft dein Erstgespräch?", "Kostenlos, 45 Minuten oder länger · Kostenlos, bis 20 Minuten · Bezahlt · Kein Gespräch, Kunden buchen direkt", 1],
    ["Wann erfährt ein Interessent deinen Preis?", "Steht öffentlich (Profil oder Website) · Auf Nachfrage per Nachricht · Erst im Gespräch · Erst danach schriftlich · Gar nicht so klar", 1],
    ["Jemand sagt „Ich überlege es mir.“ Was passiert dann?", "Ich fasse nach festem Plan nach · Ich frage einmal nach · Meist höre ich nichts mehr · Ich biete Rabatt oder Raten an", 1],
    ["Bringen deine Beiträge Anfragen?", "Ich poste nicht · Nie · Selten · Regelmäßig · Daher kommen die meisten Kunden", 1],
    ["Wohin führt der Link in deinem Profil?", "Direkt in den Kalender · Zu einem Kontaktformular · Auf meine Website · Kein Link, Leute schreiben mir · Weiß ich nicht", 1],
    ["Hast du schon Werbung geschaltet?", "Nie · Probiert, Geld verloren · Läuft und bringt Kunden", 1]]],
  ["Wo es hakt und wo du hinwillst", [
    ["Was bremst dich gerade am meisten?", "Zu wenig Anfragen · Falsche Leute im Gespräch · Erstgespräche werden selten zu Kunden · Zu wenig pro Kunde · Kein klares Paket · Alles hängt an meiner Zeit · Keine Zeit fürs Marketing · Weiß nicht, was ich posten soll · Technik überfordert mich · Höhere Preise fühlen sich komisch an · Umsatz schwankt stark", 3],
    ["Was hast du schon versucht?", "Kurs oder Mentoring gekauft · Agentur beauftragt · Werbung · Mehr gepostet · Preis erhöht · Noch nichts", 6],
    ["Was hast du in den letzten 12 Monaten für dein Wachstum bezahlt (Kurs, Mentor, Agentur, Werbung)?", "Nichts · Unter 1.000 € · 1.000–3.000 € · 3.000–10.000 € · Über 10.000 €", 1],
    ["Was wäre in 12 Monaten ein Erfolg für dich?", "Doppelter Umsatz · Gleicher Umsatz mit weniger Stunden · Volle Warteliste · Ein eigenes Programm · Endlich planbar", 1],
    ["Wie viele Stunden pro Woche könntest du ins Wachstum stecken?", "Unter 2 · 2–4 · 4–8 · Mehr als 8", 1],
    ["Was würde dich zögern lassen, ein Gespräch mit mir zu buchen?", "Zeit · Geld · Schlechte Erfahrung mit Marketing · Will nicht verkäuferisch wirken · Brauche erst Beweise · Partner oder Familie redet mit · Nichts", 2],
    ["Wenn es einen klaren Plan gäbe: Wann würdest du starten?", "Sofort · In 1–3 Monaten · Irgendwann · Will mich nur informieren", 1]]],
  ["Und zu mir", [
    ["Wie bist du auf dieses Quiz gekommen?", "Reel auf Instagram · Video auf YouTube · Anzeige · Nachricht von mir · Jemand hat es mir empfohlen · Etwas anderes", 1],
    ["Kanntest du mich vorher schon?", "Nein, zum ersten Mal · Ein paar Beiträge gesehen · Folge dir schon länger · Habe schon YouTube-Videos geschaut", 1],
    ["Was hat dich dazu gebracht, mitzumachen?", "Der Satz mit dem Doppelten · Ich wollte meine Zahlen mal sehen · Ein Video oder Beitrag von dir · Die Empfehlung · Einfach neugierig · Etwas anderes", 1],
    ["Was nervt dich gerade am meisten, und was würdest du mich fragen?", "", 0]]]
];
const Q = PARTS.flatMap(([part, qs], p) => qs.map(([text, opts, max]) => ({ part, p, text, opts: opts ? opts.split(" · ") : [], max })));

// ---------- Zustand ----------
const S = { id: crypto.randomUUID(), name: "", i: 0, a: Q.map(() => null), shown: 0, rating: null };
const params = new URLSearchParams(location.search);
const tag = (params.get("q") || "direkt").slice(0, 80);
let firstTag = tag;
try { firstTag = localStorage.getItem("q_first") || tag; localStorage.setItem("q_first", firstTag); } catch (e) {}
const device = matchMedia("(max-width: 767px)").matches ? "mobil" : "desktop";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const eur = (n) => Math.round(n / 100) * 100 >= 1000 ? (Math.round(n / 100) * 100).toLocaleString("de-DE") + " €" : Math.round(n) + " €";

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
  $("#q-part").textContent = `Teil ${q.p + 1} von ${PARTS.length} · ${q.part}`;
  $("#q-count").textContent = `Frage ${S.i + 1} von ${Q.length}`;
  $("#q-bar").style.width = `${(S.i / Q.length) * 100}%`;
  $("#q-text").textContent = q.text;
  $("#q-hint").textContent = q.max === 0 ? "Freiwillig. Deine eigenen Worte helfen mir am meisten." : q.max > 1 && q.max < q.opts.length ? `Bis zu ${q.max} Antworten` : q.max > 1 ? "Mehrere Antworten möglich" : "";
  $("#q-back").hidden = S.i === 0;
  const box = $("#q-opts");
  const prev = S.a[S.i];
  if (q.max === 0) {
    box.innerHTML = `<textarea id="q-free" rows="5" maxlength="1200" placeholder="Schreib einfach drauflos."></textarea>`;
    $("#q-free").value = prev || "";
    $("#q-next").hidden = false; $("#q-next").disabled = false;
    $("#q-next").textContent = (prev || "").trim() ? "Weiter" : "Überspringen";
    $("#q-free").addEventListener("input", (e) => ($("#q-next").textContent = e.target.value.trim() ? "Weiter" : "Überspringen"));
    return;
  }
  const multi = q.max > 1;
  box.innerHTML = q.opts.map((o, k) => {
    const on = multi ? (prev || []).includes(o) : prev === o;
    return `<button type="button" class="opt" role="${multi ? "checkbox" : "radio"}" aria-checked="${on}" data-k="${k}"><span class="opt__mark" aria-hidden="true"></span><span>${esc(o)}</span></button>`;
  }).join("");
  box.setAttribute("role", multi ? "group" : "radiogroup");
  $("#q-next").hidden = !multi;
  $("#q-next").textContent = "Weiter";
  $("#q-next").disabled = multi && !(prev || []).length;
}

$("#q-opts").addEventListener("click", (e) => {
  const b = e.target.closest(".opt"); if (!b) return;
  const q = Q[S.i], o = q.opts[+b.dataset.k];
  if (q.max === 1) {
    S.a[S.i] = o;
    b.setAttribute("aria-checked", "true");
    setTimeout(next, 180);
    return;
  }
  let sel = S.a[S.i] || [];
  if (sel.includes(o)) sel = sel.filter((x) => x !== o);
  else if (sel.length < q.max) sel = [...sel, o];
  else return;
  S.a[S.i] = sel;
  renderQ();
});

function next() {
  const q = Q[S.i];
  if (q.max === 0) S.a[S.i] = $("#q-free").value.trim() || null;
  track("answer", S.i + 1, S.a[S.i] === null ? null : S.a[S.i], Math.round(performance.now() - S.shown));
  if (S.i < Q.length - 1) { S.i++; renderQ(); S.shown = performance.now(); window.scrollTo(0, 0); return; }
  finish();
}
$("#q-next").addEventListener("click", next);
$("#q-back").addEventListener("click", () => { if (S.i > 0) { S.i--; renderQ(); S.shown = performance.now(); } });

// ---------- Auswertung (feste Rechnung, keine KI) ----------
const A = (n) => S.a[n - 1];
const idx = (n) => Q[n - 1].opts.indexOf(A(n));
const has = (n, o) => (A(n) || []).includes(o);
const HOURS = [3, 8, 13, 18, 22], PRICE = [60, 85, 120, 170, 230];
const REV = [2000, 4000, 6000, 8500, 12500, 18000, null];

const BREMSE = {
  "Zu wenig Anfragen": "Zu wenig Menschen fragen bei dir an. Das liegt selten am Coaching. Meist sehen die Richtigen nicht klar genug, wofür du stehst und was der nächste Schritt ist.",
  "Falsche Leute im Gespräch": "Es kommen die Falschen ins Gespräch. Dann fehlt vor dem Gespräch ein Filter, zum Beispiel ein Preis, den jeder schon vorher kennt.",
  "Erstgespräche werden selten zu Kunden": "Gespräche werden selten zu Kunden. Oft liegt es nicht an dir, sondern daran, dass am Ende kein klares Angebot mit festem Preis auf dem Tisch liegt.",
  "Zu wenig pro Kunde": "Du verdienst zu wenig pro Kunde. Das ist der stärkste Hebel, weil er keine einzige zusätzliche Stunde kostet.",
  "Kein klares Paket": "Dir fehlt ein klares Paket. Ohne Paket verkaufst du Zeit, und Zeit hat eine Obergrenze.",
  "Alles hängt an meiner Zeit": "Alles hängt an deiner Zeit. Solange jeder Euro eine Stunde braucht, ist dein Umsatz gedeckelt.",
  "Keine Zeit fürs Marketing": "Dir fehlt Zeit fürs Marketing. Dann braucht es einen Ablauf, der mit wenig Zeit pro Woche auskommt, statt mehr Disziplin.",
  "Weiß nicht, was ich posten soll": "Du weißt nicht, was du posten sollst. Die besten Themen stehen in den Fragen, die dir Kunden im Gespräch stellen.",
  "Technik überfordert mich": "Die Technik überfordert dich. Für den Anfang reicht viel weniger davon, als die meisten denken.",
  "Höhere Preise fühlen sich komisch an": "Höhere Preise fühlen sich komisch an. Das ändert sich meist, sobald der Preis an einem klaren Ergebnis hängt statt an Stunden.",
  "Umsatz schwankt stark": "Dein Umsatz schwankt stark. Pakete mit fester Laufzeit machen ihn planbar, weil ein Verkauf mehrere Monate trägt."
};

function evaluate() {
  const h = HOURS[idx(4)], p = PRICE[idx(5)], r = REV[idx(7)];
  const cap = h * p * 4.3;
  const out = { cap: Math.round(cap), rev: r, lever: "", stage: 1, steps: [], flag: null };
  const lines = [];
  lines.push(`Du gibst etwa ${h} Stunden pro Woche zu etwa ${eur(p)}. Wenn jede Woche voll ist, sind das im Monat rund ${eur(cap)}.`);
  if (r) {
    lines.push(`Dein Umsatz liegt bei etwa ${eur(r)}. Das Doppelte wären ${eur(2 * r)}.`);
    if (2 * r > cap * 1.05) {
      const need = Math.ceil((2 * r) / (p * 4.3));
      out.lever = "preis";
      lines.push(`Mit mehr Stunden kommst du da nicht hin: Dafür bräuchtest du rund ${need} Stunden Coaching pro Woche. Bei dir steckt das Doppelte im Preis pro Kunde, also in einem Paket statt einzelner Stunden.`);
    } else {
      out.lever = "anfragen";
      lines.push(`Dein Kalender hätte noch Platz. Bei dir steckt das Doppelte zuerst in mehr passenden Anfragen und darin, dass mehr Gespräche zu Kunden werden.`);
    }
    if (r > cap * 1.6 || r < cap * 0.35) out.flag = `Stunden x Preis ≈ ${Math.round(cap)} €, genannt ${r} €`;
  } else {
    out.lever = "preis";
    lines.push(`Das ist deine Obergrenze, solange du Stunden verkaufst. Mehr geht nur über mehr pro Kunde.`);
  }
  if (idx(10) === 0 || idx(10) === 1) lines.push(`Und wenn du vier Wochen ausfällst, bleibt ${idx(10) === 0 ? "nichts" : "weniger als die Hälfte"}. Dein Umsatz hängt an deiner Zeit.`);
  out.calc = lines;

  const firstBremse = (A(20) || [])[0];
  out.bremse = firstBremse ? BREMSE[firstBremse] : "";

  const hoursOnly = idx(6) <= 1;
  if (hoursOnly || has(20, "Kein klares Paket")) out.stage = 1;
  else if (idx(17) <= 2) out.stage = 2;
  else out.stage = 3;

  const c = [];
  if (out.stage === 1) c.push("Schreib auf, mit welchem Problem die meisten Kunden zu dir kommen und was am Ende anders ist. Daraus wird der Kern deines Pakets.");
  if (idx(13) === 4 || idx(8) === 5 || idx(11) === 6) c.push("Führ ab heute eine einfache Liste: woher jeder Kunde kommt und was er insgesamt zahlt. Nach einem Monat weißt du, wo du ansetzen musst.");
  if (idx(16) >= 1) c.push("Fass bei jedem „Ich überlege es mir“ zweimal nach: nach zwei Tagen und nach einer Woche, jedes Mal mit einer kurzen Frage.");
  if (idx(15) >= 2) c.push("Leg fest, wann ein Interessent deinen Preis erfährt, und halte dich jedes Mal daran. Unklare Preise kosten dich Gespräche.");
  if (idx(13) === 0) c.push("Schreib nach jedem Gespräch ohne Kauf den Grund auf. Nach fünf Gesprächen siehst du ein Muster.");
  if (idx(17) === 0) c.push("Fang mit einem Beitrag pro Woche an, der eine Frage beantwortet, die dir Kunden immer wieder stellen.");
  if (idx(17) === 1 || idx(17) === 2) c.push("Beende jeden Beitrag mit einer klaren Einladung, dir ein Stichwort zu schreiben. Dann weißt du, welcher Beitrag Gespräche bringt.");
  if (idx(18) === 0 || idx(18) === 1) c.push("Schau dir den Link in deinem Profil an: Ein Kalender verlangt viel von jemandem, der dich gerade erst entdeckt.");
  c.push("Rechne aus, was dir ein Kunde im Schnitt insgesamt bringt, und setz dir das Doppelte als Ziel für dein erstes Paket.");
  out.steps = c.slice(0, 3);
  return out;
}

function score() {
  const raus = idx(2) === 2 || idx(3) === 1 || idx(7) === 0;
  let s = 0;
  const rv = idx(7);
  if (rv === 2 || rv === 3) s += 25; else if (rv === 1 || rv === 4) s += 12;
  if (idx(13) === 1 || idx(13) === 2) s += 20;
  if (idx(26) === 0) s += 20; else if (idx(26) === 1) s += 12;
  if (idx(22) >= 2) s += 15;
  if (["Zu wenig pro Kunde", "Erstgespräche werden selten zu Kunden", "Kein klares Paket"].some((o) => has(20, o))) s += 10;
  if (idx(24) >= 1) s += 10;
  return { score: s, grade: raus ? "raus" : s >= 65 ? "A" : s >= 40 ? "B" : "C" };
}

let RESULT, SCORE;
function finish() {
  $("#q-bar").style.width = "100%";
  RESULT = evaluate(); SCORE = score();
  const answers = Object.fromEntries(Q.map((q, k) => ["q" + (k + 1), S.a[k]]));
  track("finish", null, { answers, stage: RESULT.stage, lever: RESULT.lever, grade: SCORE.grade });
  $("#r-name").textContent = S.name;
  $("#r-calc").innerHTML = RESULT.calc.map((l) => `<p>${esc(l)}</p>`).join("");
  $("#r-bremse").textContent = RESULT.bremse;
  $("#r-bremse-box").hidden = !RESULT.bremse;
  document.querySelectorAll("#r-stages li").forEach((li, k) => li.classList.toggle("is-here", k + 1 === RESULT.stage));
  $("#r-steps").innerHTML = RESULT.steps.map((s) => `<li>${esc(s)}</li>`).join("");
  show("s-result");
  track("roadmap_view");
}

// Bewertung 1–5
$("#rating").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  S.rating = +b.dataset.v;
  document.querySelectorAll("#rating button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  $("#rating-thanks").hidden = false;
  track("rating", null, S.rating);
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
  const answers = Object.fromEntries(Q.map((q, k) => ["q" + (k + 1), S.a[k]]));
  const result = { ...RESULT, rating: S.rating, first_tag: firstTag, device };
  const lead = {
    id: S.id, first_name: S.name, email, phone: f.phone.value.trim().slice(0, 40) || null,
    call_ok: f.call_ok.checked, instagram: ig, answers, result, score: SCORE.score, grade: SCORE.grade, tag
  };
  try {
    const res = await send("leads", lead);
    if (!res.ok && res.status !== 409) throw new Error(res.status);
  } catch (x) {
    btn.disabled = false; btn.textContent = "Roadmap anfordern";
    err.textContent = "Das hat nicht geklappt. Versuch es bitte gleich noch einmal."; err.hidden = false; return;
  }
  track("contact", null, { call_ok: lead.call_ok, instagram: !!ig, phone: !!lead.phone });
  // n8n holt den Lead selbst aus Supabase (claim_lead), hier geht nur die Kennung raus.
  if (CFG.webhook) fetch(CFG.webhook + "?id=" + S.id, { method: "POST", keepalive: true, mode: "no-cors" }).catch(() => {});
  $("#t-name").textContent = S.name;
  $("#t-ig").hidden = !ig;
  const cal = $("#t-cal");
  if (CFG.cal && SCORE.grade === "A") {
    const u = new URL(CFG.cal);
    u.searchParams.set("name", S.name); u.searchParams.set("email", email);
    u.searchParams.set("metadata[quiz_id]", S.id); u.searchParams.set("metadata[q]", tag);
    cal.querySelector("a").href = u.toString();
    cal.hidden = false;
  }
  show("s-thanks");
});
$("#t-cal").addEventListener("click", (e) => { if (e.target.closest("a")) track("book_click"); });
