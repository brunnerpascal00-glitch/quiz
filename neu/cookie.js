// Cookie-Banner. Bleibt aus, solange in index.html data-cookies="aus" steht, denn bisher gibt es nichts, wofür es eine Einwilligung braucht.
// Mit dem Meta-Pixel: data-cookies="an" setzen und das Pixel erst beim Ereignis "cookies-ok" laden.
(() => {
  const an = document.body.dataset.cookies === "an" || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && params.has("banner"));
  if (!an) return;
  const lies = () => { try { return localStorage.getItem("cookies"); } catch (e) { return null; } };
  const merke = (wahl) => { try { localStorage.setItem("cookies", wahl); } catch (e) {} };
  const ok = () => dispatchEvent(new Event("cookies-ok"));

  const banner = document.createElement("section");
  banner.className = "cookies"; banner.hidden = true; banner.setAttribute("aria-label", "Cookies");
  banner.innerHTML = `<img src="assets/figur/steht-links.webp" alt="" width="456" height="480">
    <h2>Darf ich mitzählen?</h2>
    <p>Ich würde gern sehen, welche Anzeige dich hergebracht hat. Dafür brauch ich dein Okay für Cookies von Meta. Der Test läuft auch ohne.</p>
    <div><button type="button" class="btn" data-wahl="ja">Ja, zähl mit</button><button type="button" class="btn" data-wahl="nein">Nein, lieber nicht</button></div>
    <a href="datenschutz.html">Was genau gespeichert wird</a>`;
  document.body.append(banner);
  banner.addEventListener("click", (e) => {
    const wahl = e.target.dataset.wahl; if (!wahl) return;
    const vorher = lies(); merke(wahl); banner.hidden = true;
    if (wahl === "ja") ok(); else if (vorher === "ja") location.reload(); // Widerruf: neu laden, damit nichts weiterläuft
  });

  // Auswahl jederzeit ändern
  const link = document.createElement("a");
  link.href = "#"; link.textContent = "Cookies";
  link.addEventListener("click", (e) => { e.preventDefault(); banner.hidden = false; });
  $(".foot").append(link);

  if (lies() === "ja") ok(); else if (!lies()) banner.hidden = false;
})();
