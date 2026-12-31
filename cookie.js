// Cookie-Banner und Meta-Pixel. Beides bleibt aus, solange in index.html data-pixel leer ist.
// Das Pixel lädt erst nach dem Ja im Banner. Es meldet den Seitenaufruf und einen Lead (Ereignis "quiz-lead" aus quiz.js), nie Antworten oder Kontaktdaten.
(() => {
  const an = CFG.pixel || (LOKAL && params.has("banner"));
  if (!an) return;
  const lies = () => { try { return localStorage.getItem("cookies"); } catch (e) { return null; } };
  const merke = (wahl) => { try { localStorage.setItem("cookies", wahl); } catch (e) {} };
  // ---------- Pixel ----------
  let geladen = false, lead = null;
  const meldeLead = () => { if (geladen && lead) { fbq("track", "Lead", {}, { eventID: lead }); lead = null; } };
  addEventListener("quiz-lead", (e) => { lead = e.detail; meldeLead(); });
  const ok = () => {
    if (geladen || !CFG.pixel || LOKAL) return;
    geladen = true;
    const f = (window.fbq = function () { f.callMethod ? f.callMethod(...arguments) : f.queue.push(arguments); });
    window._fbq = f; f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
    const js = document.createElement("script");
    js.async = true; js.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.append(js);
    fbq("set", "autoConfig", false, CFG.pixel); // keine automatischen Klick- und Formular-Ereignisse
    fbq("init", CFG.pixel); fbq("track", "PageView");
    meldeLead();
  };

  const banner = document.createElement("section");
  banner.className = "cookies"; banner.hidden = true; banner.setAttribute("aria-label", "Cookies");
  banner.innerHTML = `<img src="assets/getuscaled-logo-weiss.webp" alt="GetUScaled" width="562" height="85">
    <div class="cookies__text"><h2>Cookies auf dieser Seite</h2>
    <p>Mit deinem Okay lade ich das Meta-Pixel. So sehe ich, welche Anzeige dich hergebracht hat, und richte meine Werbung danach aus. Der Test läuft auch ohne.</p></div>
    <div class="cookies__wahl"><button type="button" class="btn" data-wahl="nein">Ablehnen</button><button type="button" class="btn" data-wahl="ja">Akzeptieren</button>
    <nav><a href="datenschutz.html">Datenschutz</a><a href="impressum.html">Impressum</a></nav></div>`;
  document.body.append(banner);
  banner.addEventListener("click", (e) => {
    const wahl = e.target.dataset.wahl; if (!wahl) return;
    const vorher = lies(); merke(wahl); banner.hidden = true;
    if (wahl === "ja") ok(); else if (vorher === "ja") {
      ["_fbp", "_fbc"].forEach((n) => ["", "; domain=.getuscaled.de"].forEach((d) => (document.cookie = n + "=; path=/; max-age=0" + d)));
      location.reload();
    } // Widerruf: neu laden, damit nichts weiterläuft
  });

  // Auswahl jederzeit ändern
  const link = document.createElement("a");
  link.href = "#"; link.textContent = "Cookies";
  link.addEventListener("click", (e) => { e.preventDefault(); banner.hidden = false; });
  $(".foot").append(link);

  // Ohne Entscheidung fragt das Banner nur auf der Startseite und nach dem Absenden, damit es im Quiz und am Formular nichts verdeckt.
  const frage = () => { banner.hidden = !!lies() || !["s-start", "s-thanks"].includes(document.body.dataset.screen); };
  new MutationObserver(frage).observe(document.body, { attributes: true, attributeFilter: ["data-screen"] });
  if (lies() === "ja") ok(); else frage();
})();
