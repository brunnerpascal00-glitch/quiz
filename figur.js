// Plüsch-Figur und kleine Belohnungen. Hängt sich an show(), renderQ() und finish() aus quiz.js, ohne die Logik zu ändern.
// Über den Antworten reagiert die Figur auf jede Antwort; nach jeder Station kommt ein Zwischenstopp als Karte.
(() => {
  const img = $("#figur"), sag = $("#sag"), ring = $("#ring"), punkte = $("#punkte"), stopp = $("#stopp");
  const BILD = (n) => `assets/figur/${n}.webp`;
  ["steht", "steht-links", "steht-oben", "jubel"].forEach((n) => (new Image().src = BILD(n)));
  const HEBEL = 36;
  const SPRUECHE = [
    ["Sitzt. Stark.", "Das läuft bei dir schon.", "Gut, da musst du nichts machen."],
    ["Halb ist schon was. Notiert.", "Da steckt noch Luft drin.", "Gut zu wissen. Kommt in deine Roadmap."],
    ["Notiert. Genau dafür hab ich eine Lösung.", "Ehrliche Antwort. Das macht deine Roadmap genauer.", "Kein Problem. Dafür ist der Test da."]
  ];
  const zufall = (a) => a[Math.floor(Math.random() * a.length)];
  punkte.innerHTML = Array.from({ length: 7 }, (_, k) => `<i${k === 6 ? ' class="klein"' : ""}><b></b></i>`).join("");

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

  let zuletzt = -1; const gezeigt = new Set();
  function zeige(i) {
    const k = i < 36 ? Math.floor(i / 6) : 6;
    punkte.querySelectorAll("b").forEach((b, n) => (b.style.width = (n < k ? 1 : n > k ? 0 : k < 6 ? (i % 6) / 6 : (i - 36) / 2) * 100 + "%"));
    const fertig = Math.min(i, HEBEL);
    ring.style.setProperty("--p", (fertig / HEBEL) * 100);
    ring.querySelector("span").textContent = i < 36 ? `${fertig}/${HEBEL}` : "fast";
    if (zuletzt === -1) sage(`Hi ${S.name}! 6 Stationen, je 6 Fragen.`);
    else if (i > zuletzt) {
      const a = S.a[i - 1];
      if (i % 6 === 0 && i <= 36 && !gezeigt.has(i)) { gezeigt.add(i); zwischenstopp(i / 6 - 1); }
      sage(i === 36 ? "Noch zwei kurze Fragen." : i % 6 === 0 ? `Station ${k + 1}: ${STATIONS[k].name}` : zufall(SPRUECHE[Math.min(a ?? 2, 2)]));
      zuletztAktiv = Date.now();
      if (i % 6 === 0 && i <= 36) reagiere("jubel", ["salto", "tanzt", "dreht"]);
      else if (a === 0) reagiere(zufall(["jubel", "steht-oben"]), ["salto", "dreht", "huepft", "tanzt"]);
      else if (a === 1) reagiere(zufall(["steht", "steht-oben"]), ["seitsprung", "staunt", "stampft", "huepft"]);
      else reagiere(zufall(["steht", "steht-links"]), ["wackelt", "staunt", "stampft", "seitsprung"]);
    }
    zuletzt = i;
  }

  // Zwischenstopp nach Station n (0-basiert)
  function zwischenstopp(n) {
    const a = S.a.slice(n * 6, n * 6 + 6), offen = a.filter((x) => x > 0).length, s = STATIONS[n];
    const satz = offen === 0 ? "Hier sitzt alles. Stark." : offen <= 2 ? "Hier fehlt nur noch wenig." : "Hier verlierst du wahrscheinlich Leute.";
    const weiter = n < 5 ? `Weiter zu Station ${n + 2}: ${STATIONS[n + 1].name}` : "Noch zwei kurze Fragen";
    stopp.innerHTML = `<div class="karte" role="dialog" aria-modal="true" aria-labelledby="stopp-titel">
      <img class="karte__figur" src="${BILD("jubel")}" alt="" width="456" height="480">
      <h3 id="stopp-titel">Station ${n + 1} geschafft, ${esc(S.name)}!</h3>
      <p>Das hast du gerade herausgefunden:</p>
      <div class="befund"><div class="zahl"><b>${offen}/6</b><span>offen</span></div>
        <div><b>${esc(s.name)}</b><span>${satz}</span><div class="balken">${a.map((x) => `<i class="b${x}"></i>`).join("")}</div></div></div>
      ${offen ? `<div class="teaser"><b>Wartet in deiner Roadmap:</b> ein Tipp für jeden offenen Punkt. Bei deinen zwei schwächsten Stationen auch die Vorlage, hier „${esc(s.vorlage[0])}“.</div>` : ""}
      <button type="button" class="btn" id="stopp-weiter">${weiter}</button>
      <span class="klein">${n < 5 ? `Noch ${5 - n} ${5 - n === 1 ? "Station" : "Stationen"}, etwa ${Math.max(1, 5 - n)} ${5 - n === 1 ? "Minute" : "Minuten"}` : "Dann steht deine Roadmap."}</span></div>`;
    stopp.hidden = false; konfetti(28);
    track("station_done", null, n + 1);
    $("#stopp-weiter").focus({ preventScroll: true });
  }
  stopp.addEventListener("click", (e) => { if (e.target.closest("#stopp-weiter")) stopp.hidden = true; });

  // Frage Wort für Wort einblenden
  function woerter() {
    const h = $("#q-text");
    h.innerHTML = "<span>" + h.textContent.split(" ").map((w, n) => `<span class="w" style="animation-delay:${n * 28}ms">${esc(w)}</span>`).join(" ") + "</span>";
  }

  const altRender = renderQ;
  renderQ = function () { altRender(); woerter(); zeige(S.i); };

  const altShow = show;
  show = function (id) { document.body.dataset.screen = id; altShow(id); if (id === "s-thanks") konfetti(); };

  const altFinish = finish;
  finish = function () { stopp.hidden = true; altFinish(); konfetti(); };

  // Tasten A/B/C/D und 1–4, im Zwischenstopp Enter
  addEventListener("keydown", (e) => {
    if (document.body.dataset.screen !== "s-quiz" || e.metaKey || e.ctrlKey) return;
    if (!stopp.hidden) { if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); stopp.hidden = true; } return; }
    const k = "abcd".indexOf(e.key.toLowerCase()) + 1 || "1234".indexOf(e.key) + 1;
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
