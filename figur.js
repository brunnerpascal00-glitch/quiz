// Plüsch-Figur und kleine Animationen. Hängt sich an show(), renderQ() und finish() aus quiz.js, ohne die Logik zu ändern.
(() => {
  const fig = $("#figur"), img = fig.querySelector("img"), blase = $("#blase"), weg = $("#weg"), punkte = $("#punkte");
  const BILD = (n) => `assets/figur/${n}.webp`;
  ["steht", "steht-links", "steht-oben", "lauf1", "lauf2", "jubel"].forEach((n) => (new Image().src = BILD(n)));

  const HALTE = 7; // 6 Stationen + Ziel
  const halt = (i) => (i < 36 ? Math.floor(i / 6) : 6);
  const links = (k) => 4 + k * (92 / (HALTE - 1));
  weg.insertAdjacentHTML("beforeend", Array.from({ length: HALTE }, (_, k) => `<i class="weg__halt${k === 6 ? " ziel" : ""}" style="left:${links(k)}%"></i>`).join(""));
  punkte.innerHTML = Array.from({ length: HALTE }, (_, k) => `<i${k === 6 ? ' class="klein"' : ""}><b></b></i>`).join("");

  let jetzt = -1, laufTimer = 0, blaseTimer = 0;
  const sag = (text, ms = 2200) => {
    clearTimeout(blaseTimer);
    blase.textContent = text; blase.classList.toggle("rechts", jetzt >= 4); blase.classList.add("zeigt");
    blaseTimer = setTimeout(() => blase.classList.remove("zeigt"), ms);
  };
  const huepf = () => { fig.classList.remove("huepft"); void fig.offsetWidth; fig.classList.add("huepft"); };
  const schau = () => { img.src = BILD(["steht", "steht-oben", "steht", "steht-links"][Math.floor(Math.random() * 4)]); };

  function laufZu(k, fertig) {
    const zurueck = k < jetzt; jetzt = k;
    fig.style.left = blase.style.left = links(k) + "%";
    fig.classList.remove("ruht"); fig.classList.add("laeuft"); fig.classList.toggle("spiegel", zurueck);
    let f = 0; clearInterval(laufTimer);
    laufTimer = setInterval(() => (img.src = BILD(++f % 2 ? "lauf1" : "lauf2")), 140);
    setTimeout(() => {
      clearInterval(laufTimer); fig.classList.remove("laeuft", "spiegel"); fig.classList.add("ruht");
      img.src = BILD("steht"); huepf(); fertig && fertig();
    }, 1150);
  }

  function zeigeWeg(i) {
    const k = halt(i);
    weg.querySelectorAll(".weg__halt").forEach((h, n) => { h.classList.toggle("da", n < k || (n === k && i > 0)); h.classList.toggle("jetzt", n === k); });
    punkte.querySelectorAll("b").forEach((b, n) => {
      const anteil = n < k ? 1 : n > k ? 0 : k < 6 ? (i % 6) / 6 : (i - 36) / 2;
      b.style.width = anteil * 100 + "%";
    });
    if (jetzt === -1) { // erster Auftritt nach dem Start
      jetzt = k; fig.style.left = blase.style.left = links(k) + "%";
      fig.classList.add("kommt", "ruht");
      setTimeout(() => sag(`Hi ${S.name}! Ich lauf mit.`, 2600), 900);
      return;
    }
    if (k !== jetzt) {
      const vor = k > jetzt;
      laufZu(k, () => vor && sag(k === 6 ? "Fast geschafft!" : `Station ${k + 1}: ${STATIONS[k].name}`));
      return;
    }
    schau();
    if (i === 18) sag(`Halbzeit, ${S.name}!`);
  }

  // Frage Wort für Wort einblenden
  function woerter() {
    const h = $("#q-text");
    h.innerHTML = "<span>" + h.textContent.split(" ").map((w, n) => `<span class="w" style="animation-delay:${n * 28}ms">${esc(w)}</span>`).join(" ") + "</span>";
  }

  const altRender = renderQ;
  renderQ = function () { altRender(); woerter(); zeigeWeg(S.i); };

  const altShow = show;
  show = function (id) { document.body.dataset.screen = id; altShow(id); if (id === "s-thanks") konfetti(); };

  const altFinish = finish;
  finish = function () { altFinish(); konfetti(); };

  $("#q-opts").addEventListener("click", (e) => { if (e.target.closest(".opt")) huepf(); }, true);

  // Tasten A/B/C/D und 1–4
  addEventListener("keydown", (e) => {
    if (document.body.dataset.screen !== "s-quiz" || e.metaKey || e.ctrlKey) return;
    const k = "abcd".indexOf(e.key.toLowerCase()) + 1 || "1234".indexOf(e.key) + 1;
    const opt = k && document.querySelectorAll("#q-opts .opt")[k - 1];
    if (opt) opt.click();
  });

  // Leerer Name: Feld wackelt
  $("#start-form").addEventListener("submit", () => {
    const n = $("#name"); if (n.value.trim()) return;
    n.classList.remove("wackeln"); void n.offsetWidth; n.classList.add("wackeln");
  });

  function konfetti() {
    const box = document.createElement("div"); box.className = "konfetti";
    const farben = ["#0035C7", "#2371FC", "#8fb2ff", "#dfe7ff"];
    box.innerHTML = Array.from({ length: 70 }, () =>
      `<i style="left:${Math.random() * 100}%;background:${farben[Math.floor(Math.random() * 4)]};animation-duration:${1.8 + Math.random() * 1.6}s;animation-delay:${Math.random() * .5}s;transform:rotate(${Math.random() * 180}deg)"></i>`).join("");
    document.body.appendChild(box); setTimeout(() => box.remove(), 4200);
  }

  if (document.body.dataset.screen !== "s-start") return;
  document.body.dataset.screen = document.querySelector(".screen:not([hidden])").id;
})();
