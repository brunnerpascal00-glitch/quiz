// Danke-Seite (#s-thanks) und Seite nach der Buchung (#s-termin). Nutzt $, esc, S, RESULT, CFG, tag, track und show aus quiz.js.

const FRAGE_JE_TEIL = ["Merkt jemand schnell, dass du genau sein Problem löst?", "Sieht er, dass es schon bei jemandem geklappt hat?", "Weiß er, was er jetzt tun soll?"];
const ZAHL_FARBE = ["#94b6ff", "#5f8fff", "#1c58e6"];
let EMAIL = "", TELEFON = "";

// Teilt längere Texte in zwei Absätze, der Wortlaut bleibt.
function absaetze(t) {
  const s = t.match(/.+?[.?!]“?(?=\s[A-ZÄÖÜ]|$)/g) || [t], h = Math.ceil(s.length / 2);
  return s.length < 4 ? [t] : [s.slice(0, h), s.slice(h)].map((x) => x.join("").trim());
}
function zeigDanke(email, telefon) {
  EMAIL = email; TELEFON = telefon;
  $("#t-name").textContent = $("#b-name").textContent = S.name;
  $("#t-mail").textContent = email;
  $("#t-befunde").innerHTML = RESULT.liste.map((b, i) => `<li>
    <small>${b.teil ? `${b.teil}` : i ? "Dazu kommt" : "Deine Lage"}</small><h2>${esc(b.titel)}</h2>
    ${b.antworten.length ? `<div class="deine"><b>Deine Antworten dazu</b><dl>${b.antworten.slice(0, 3).map((x) => `<div><dt>${esc(x.kurz)}</dt><dd>${esc(x.ak)}</dd></div>`).join("")}</dl></div>` : ""}
    ${absaetze(b.text).map((t) => `<p class="text">${esc(t)}</p>`).join("")}<p class="klaeren"><b>Das klären wir im Gespräch</b>${esc(b.klaeren)}</p></li>`).join("");
  $("#t-zusatz").hidden = !RESULT.zusatz; $("#t-zusatz p").textContent = RESULT.zusatz || "";
  $("#t-bonus").hidden = !S.a.insta;
  $("#t-pruefen").textContent = "Wir gehen deinen Weg einmal so durch, wie ihn ein Fremder sieht.";
  zeigStrasse();
  zeigVideo();
}

// Die drei Teile als Weg. Ohne Kunden oder ohne Posts und Werbung geht der eigene Text vor, deshalb dort kein „Hier fangen wir an“.
function zeigStrasse() {
  const lage = { D: "Im Gespräch geht es zuerst um deinen ersten Kunden.", C: "Im Gespräch klären wir zuerst, ob sich dieser Weg für dich lohnt." }[RESULT.liste[0].k];
  const zahl = RESULT.teile.filter((t) => t.stand === "zuerst" || t.stand === "luecke").length, erster = RESULT.teile.find((t) => t.stand === "zuerst");
  const text = { gut: "Sitzt schon", offen: "Schauen wir im Gespräch an", luecke: "Hier fehlt noch etwas", zuerst: lage ? "Hier fehlt noch etwas" : "Hier fangen wir an" };
  $("#t-weg").textContent = S.a.woher.includes(0) ? "Empfehlungen kommen. Nur nicht, wenn du sie brauchst." : "Vom Post bis zum Erstgespräch";
  $("#t-strasse").textContent = (S.a.woher.includes(0) ? "Anschalten kannst du sie nicht. Den Weg vom Post zum Erstgespräch kannst du bauen. " : "Diesen Weg kannst du bauen. ") + "Er hat drei Teile. " +
    (zahl ? `Nach deinen Antworten fehlt bei dir ${["", "in einem davon", "in zwei davon", "in allen dreien"][zahl]} noch etwas.` : RESULT.teile.some((t) => t.stand === "offen") ? "Eine Lücke sehe ich in deinen Antworten nicht, aber nicht jeden Teil konnte der Test prüfen." : "Nach deinen Antworten sitzen bei dir alle.");
  $("#t-anfang").textContent = lage || (erster ? `Im Gespräch fangen wir bei „${erster.name}“ an.` : "Im Gespräch schauen wir, ob ich das von außen auch so sehe.");
  $("#strasse").insertAdjacentHTML("beforeend", RESULT.teile.map((t, i) => {
    const x = t.stand === "zuerst" && !lage, l = !x && (t.stand === "zuerst" || t.stand === "luecke");
    return `<div class="st${x ? " x" : l ? " l" : ""}" style="--c:${x ? "#fff" : ZAHL_FARBE[i]}"><span class="nummer" aria-hidden="true"><span>${i + 1}</span></span><h3>${t.name}</h3><p>${FRAGE_JE_TEIL[i]}</p><b>${text[t.stand]}</b></div>`;
  }).join(""));
  requestAnimationFrame(starteStrasse);
}
function zeigVideo() {
  const probe = LOKAL && params.has("video");
  if (!CFG.video && !probe) return;
  $("#t-video").hidden = false;
  $("#t-video .bild").innerHTML = CFG.video ? `<video src="${esc(CFG.video)}" controls playsinline preload="metadata"></video>`
    : '<img src="assets/video-platzhalter.jpg" alt=""><b class="play" aria-hidden="true"></b><small>Platzhalter, nur in der Vorschau</small>';
}
$("#t-stimmt").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  track("rating", null, { wert: b.dataset.w, befunde: RESULT.liste.map((x) => x.k) });
  $("#t-stimmt").innerHTML = "<p>Danke, das hilft mir.</p>";
});

// ---------- Straße: am Desktop eine Kurve hinter den Karten, am Handy um die versetzten Karten herum ----------
function starteStrasse() {
  const el = $("#strasse"), [schatten, weg] = el.querySelectorAll("path.band"), auto = el.querySelector(".auto");
  const schmal = matchMedia("(max-width: 800px)"), ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let laenge = 0, start;
  const zeichne = () => {
    const W = el.clientWidth, H = el.clientHeight, hoch = schmal.matches;
    if (!W) return;
    let d = "M-420,360 C-200,360 -60,440 110,400 C220,374 230,240 330,224 C450,206 480,380 600,430 C700,470 780,400 850,350 C930,292 1000,300 1090,350 C1170,394 1260,430 1660,370";
    if (hoch) {
      const P = [[W + 60, 14], ...[...el.querySelectorAll(".st")].map((k, i) => [i % 2 ? W * .1 : W * .9, k.offsetTop + k.offsetHeight / 2]), [el.querySelectorAll(".st").length % 2 ? W + 60 : -60, H - 14]];
      d = `M${P[0]}` + P.slice(1).map(([u, v], i) => { const [x, y] = P[i], m = (v - y) * .52; return ` C${x},${y + m} ${u},${v - m} ${u},${v}`; }).join("");
    }
    el.querySelectorAll("svg").forEach((s) => s.setAttribute("viewBox", hoch ? `0 0 ${W} ${H}` : "0 0 1240 460"));
    schatten.setAttribute("d", d); weg.setAttribute("d", d);
    const g = el.querySelector("#blau"); g.setAttribute("x2", hoch ? 0 : 1240); g.setAttribute("y2", hoch ? H : 200);
    laenge = weg.getTotalLength();
    if (ruhig) stelle(hoch ? .262 : .462);
  };
  const stelle = (q) => {
    const a = weg.getPointAtLength(q * laenge - 7), b = weg.getPointAtLength(q * laenge + 7);
    auto.setAttribute("transform", `translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) rotate(${Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI}) scale(${schmal.matches ? .74 : 1.05})`);
  };
  const fahre = (t) => {
    if ($("#s-thanks").hidden) return;
    start ??= t;
    const [von, bis] = schmal.matches ? [.02, .98] : [.12, .9];
    stelle(von + (((t - start) / 20000 + .14) % 1) * (bis - von));
    requestAnimationFrame(fahre);
  };
  zeichne();
  new ResizeObserver(zeichne).observe(el);
  if (!ruhig) requestAnimationFrame(fahre);
}

// ---------- Kalender: Cal.com wird erst nach einem Tipp geladen ----------
let kalenderDa = false;
function calUrl() {
  const u = new URL(CFG.cal);
  u.searchParams.set("name", S.name); u.searchParams.set("email", EMAIL); u.searchParams.set("attendeePhoneNumber", TELEFON);
  u.searchParams.set("metadata[quiz_id]", S.id); u.searchParams.set("metadata[q]", tag);
  return u;
}
function ladeKalender() {
  if (kalenderDa) return;
  kalenderDa = true;
  track("book_click");
  const vor = $("#kal-vor"), u = calUrl();
  vor.innerHTML = "<p>Kalender lädt …</p>";
  // Klappt das Einbetten nicht, bleibt der Weg über Cal.com selbst.
  const ersatz = () => { vor.hidden = false; vor.innerHTML = `<a class="btn" href="${esc(u.toString())}" target="_blank" rel="noopener">Kalender bei Cal.com öffnen</a>`; };
  const zuLang = setTimeout(ersatz, 12000);
  const cal = (window.Cal = function () { cal.q.push(arguments); });
  cal.q = []; cal.ns = {}; cal.loaded = true;
  cal("init", { origin: "https://app.cal.com" });
  cal("inline", { elementOrSelector: "#kal", calLink: u.pathname.slice(1), config: { layout: "month_view", theme: "light", ...Object.fromEntries(u.searchParams) } });
  cal("ui", { theme: "light", cssVarsPerTheme: { light: { "cal-brand": "#0035C7" } }, hideEventTypeDetails: true, layout: "month_view" });
  cal("on", { action: "linkReady", callback: () => { clearTimeout(zuLang); vor.hidden = true; } });
  cal("on", { action: "linkFailed", callback: () => { clearTimeout(zuLang); ersatz(); } });
  cal("on", { action: "bookingSuccessfulV2", callback: (e) => zeigTermin(e.detail.data) });
  const js = document.createElement("script");
  js.src = "https://app.cal.com/embed/embed.js"; js.onerror = () => { clearTimeout(zuLang); ersatz(); };
  document.head.append(js);
}
$("#s-thanks").addEventListener("click", (e) => {
  if (!e.target.closest("[data-termin]")) return;
  e.preventDefault();
  ladeKalender();
  $("#termin").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

// ---------- Nach der Buchung ----------
let TERMIN = null;
function zeigTermin({ startTime, endTime, videoCallUrl } = {}) {
  TERMIN = startTime ? { start: new Date(startTime), ende: new Date(endTime || +new Date(startTime) + 18e5), link: videoCallUrl } : null;
  $("#b-wann").textContent = TERMIN ? ": " + TERMIN.start.toLocaleString("de-DE", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).replace(" um ", ", ") + " Uhr" : "";
  $("#b-ics").hidden = !TERMIN;
  show("s-termin");
}
$("#b-ics").addEventListener("click", () => {
  const z = (d) => d.toISOString().replace(/[-:]|\.\d+/g, "");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//GetUScaled//Quiz//DE", "BEGIN:VEVENT", `UID:${S.id}@getuscaled.de`, `DTSTAMP:${z(new Date())}`, `DTSTART:${z(TERMIN.start)}`, `DTEND:${z(TERMIN.ende)}`,
    "SUMMARY:Erstgespräch mit Pascal", ...(TERMIN.link ? [`LOCATION:${TERMIN.link}`] : []), "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "erstgespraech.ics"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$("#satz-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const satz = $("#satz").value.trim();
  if (!satz) { $("#satz").focus(); return; }
  location.href = `mailto:getuscaled@gmail.com?subject=${encodeURIComponent("Vor unserem Erstgespräch")}&body=${encodeURIComponent(satz + "\n\n" + S.name)}`;
});
