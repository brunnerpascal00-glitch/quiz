// Plüsch-Figur und kleine Belohnungen. Hängt sich an show(), renderQ() und finish() aus quiz.js, ohne die Logik zu ändern.
// Über den Antworten reagiert die Figur auf jede Antwort; nach dem Überblick kommt ein Zwischenstand als Karte.
(() => {
  const img = $("#figur"), sag = $("#sag"), ring = $("#ring"), punkte = $("#punkte"), stopp = $("#stopp");
  const BILD = (n) => `assets/figur/${n}.webp`;
  ["steht", "steht-links", "steht-oben", "jubel"].forEach((n) => (new Image().src = BILD(n)));
  const SPRUECHE = [
    ["Sitzt. Stark.", "Das läuft bei dir schon.", "Gut, da musst du nichts machen."],
    ["Halb ist schon was. Notiert.", "Da steckt noch Luft drin.", "Gut zu wissen. Notiert."],
    ["Notiert. Da schauen wir drauf.", "Ehrliche Antwort. Das macht deine Auswertung genauer.", "Kein Problem. Dafür ist der Test da."],
    ["Alles klar.", "Notiert.", "Gut zu wissen."]
  ];
  const zufall = (a) => a[Math.floor(Math.random() * a.length)];
  punkte.innerHTML = "<i><b></b></i>".repeat(5);

  const sage = (text) => { sag.textContent = text; sag.classList.remove("neu"); void sag.offsetWidth; sag.classList.add("neu"); };
  // Reaktionen: nie zweimal dieselbe hintereinander
  const BEWEGUNG = ["huepft", "wackelt", "dreht", "salto", "seitsprung", "stampft", "tanzt", "staunt"];
  let letzte = "", posenTimer = 0;
  const reagiere = (bild = "steht", wahl = BEWEGUNG) => {
    const moeglich = wahl.filter((b) => b !== letzte), b = zufall(moeglich.length ? moeglich : wahl);
    letzte = b; clearTimeout(posenTimer);
    img.src = BILD(bild); img.classList.remove(...BEWEGUNG); void img.offsetWidth; img.classList.add(b);
    if (bild !== "steht") posenTimer = setTimeout(() => (img.src = BILD("steht")), 1400);
  };
  // Zwischendurch schaut die Figur von selbst umher
  setInterval(() => {
    if (document.body.dataset.screen !== "s-quiz" || document.hidden || Date.now() - zuletztAktiv < 4000) return;
    img.src = BILD(zufall(["steht-links", "steht-oben", "steht"]));
  }, 3500);
  let zuletztAktiv = Date.now();
  img.addEventListener("animationend", (e) => { if (e.animationName !== "atmen") img.classList.remove(...BEWEGUNG); });

  // Abschnitte der Punkte oben: Überblick, die drei Teile, Schluss (tiefere Fragen zählen zum Schluss)
  const abschnitt = (f) => f.g === "Überblick" ? 0 : f.t !== undefined ? f.t + 1 : 4;
  let begruesst = false, gestoppt = false;
  function zeige() {
    const weg = folge(S.a), f = F[S.jetzt], i = weg.indexOf(f), hier = abschnitt(f);
    punkte.querySelectorAll("b").forEach((b, n) => {
      const teil = weg.filter((x) => abschnitt(x) === n);
      b.style.width = (n < hier ? 1 : n > hier ? 0 : teil.indexOf(f) / teil.length) * 100 + "%";
    });
    const p = Math.round((i / weg.length) * 100);
    ring.style.setProperty("--p", p); ring.querySelector("span").textContent = p + "%";
    if (!begruesst) { begruesst = true; return sage(`Hi ${S.name}! Antworte einfach aus dem Bauch.`); }
    const v = F[S.vorher]; if (!v) return;
    const a = v.t === undefined ? 3 : punkteVon(v);
    zuletztAktiv = Date.now();
    if (hier === 1 && abschnitt(v) === 0 && !gestoppt) { gestoppt = true; zwischenstand(); }
    sage(f.id === "insta" ? "Fast geschafft. Jetzt kommt dein Bonus." : hier !== abschnitt(v) && f.t !== undefined ? `Jetzt geht es um „${TEILE[f.t]}“.` : zufall(SPRUECHE[a]));
    if (a === 0) reagiere(zufall(["jubel", "steht-oben"]), ["salto", "dreht", "huepft", "tanzt"]);
    else if (a === 2) reagiere(zufall(["steht", "steht-links"]), ["wackelt", "staunt", "stampft", "seitsprung"]);
    else reagiere(zufall(["steht", "steht-oben"]), ["seitsprung", "staunt", "stampft", "huepft"]);
  }
  const punkteVon = (f) => punkteFrage(f, S.a);

  // Zwischenstand nach dem Überblick: nur, was die Antworten schon hergeben
  function zwischenstand() {
    const a = S.a, satz = !kunden(a) ? "Du stehst noch am Anfang. Dann geht es jetzt darum, was du anbietest und wie jemand zu dir kommt."
      : !kanal(a) ? "Deine Kunden finden dich ohne Posts und ohne Werbung. Jetzt schauen wir, was passiert, wenn dich jemand noch nicht kennt."
      : werbung(a) && a.wkunden === 0 ? "Du hast schon Geld für Werbung ausgegeben, und es kam kein Kunde. Jetzt schauen wir, woran das liegen kann."
      : posts(a) && a.fremder !== 0 && a.woher.includes(0) ? "Dich empfehlen Leute, die dich kennen. Von deinen Posts kommt gerade wenig an. Jetzt schauen wir, woran das liegt."
      : "Den Überblick hab ich. Jetzt schauen wir, an welcher Stelle dir Leute verloren gehen.";
    stopp.innerHTML = `<div class="karte" role="dialog" aria-modal="true" aria-labelledby="stopp-titel">
      <img class="karte__figur" src="${BILD("jubel")}" alt="" width="456" height="480">
      <h3 id="stopp-titel">Erster Eindruck, ${esc(S.name)}</h3><p>${satz}</p>
      <button type="button" class="btn" id="stopp-weiter">Weiter</button></div>`;
    stopp.hidden = false; konfetti(28);
    track("station_done", null, 1);
    $("#stopp-weiter").focus({ preventScroll: true });
  }
  stopp.addEventListener("click", (e) => { if (e.target.closest("#stopp-weiter")) stopp.hidden = true; });

  // Frage Wort für Wort einblenden
  function woerter() {
    const h = $("#q-text");
    h.innerHTML = "<span>" + h.textContent.split(" ").map((w, n) => `<span class="w" style="animation-delay:${n * 28}ms">${esc(w)}</span>`).join(" ") + "</span>";
  }

  const altRender = renderQ;
  renderQ = function () { altRender(); woerter(); zeige(); };

  const altShow = show;
  show = function (id) { document.body.dataset.screen = id; altShow(id); if (id === "s-thanks" || id === "s-termin") konfetti(); };

  const altFinish = finish;
  finish = function () { stopp.hidden = true; altFinish(); konfetti(); };

  // Tasten A bis F und 1 bis 6, im Zwischenstopp Enter
  addEventListener("keydown", (e) => {
    if (document.body.dataset.screen !== "s-quiz" || e.metaKey || e.ctrlKey) return;
    if (!stopp.hidden) { if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); stopp.hidden = true; } return; }
    if (e.target.matches("input") || e.key.length !== 1) return;
    const k = "abcdef".indexOf(e.key.toLowerCase()) + 1 || "123456".indexOf(e.key) + 1;
    const opt = k && document.querySelectorAll("#q-opts .opt")[k - 1];
    if (opt) opt.click();
  });

  // Leerer Name: Feld wackelt
  $("#start-form").addEventListener("submit", () => {
    const n = $("#name"); if (n.value.trim()) return;
    n.classList.remove("wackeln"); void n.offsetWidth; n.classList.add("wackeln");
  });

  function konfetti(anzahl = 70) {
    const box = document.createElement("div"); box.className = "konfetti";
    const farben = ["#0035C7", "#2371FC", "#8fb2ff", "#dfe7ff"];
    box.innerHTML = Array.from({ length: anzahl }, () =>
      `<i style="left:${Math.random() * 100}%;background:${farben[Math.floor(Math.random() * 4)]};animation-duration:${1.8 + Math.random() * 1.6}s;animation-delay:${Math.random() * .5}s;transform:rotate(${Math.random() * 180}deg)"></i>`).join("");
    document.body.appendChild(box); setTimeout(() => box.remove(), 4200);
  }

  if (document.body.dataset.screen !== "s-start") return;
  document.body.dataset.screen = document.querySelector(".screen:not([hidden])").id;
})();
