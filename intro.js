// Intro beim Öffnen der Seite. Lädt im <head>, damit die Seite nie kurz ohne Blau aufblitzt.
// Bewegt werden nur transform und opacity: Das rechnet die Grafikkarte, auch wenn die Seite nebenbei noch lädt.
(() => {
  const html = document.documentElement;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  html.classList.add("intro-an");
  // Beide Kurven fahren sanft an und laufen lang aus
  const FAHRT = "cubic-bezier(.6, 0, .12, 1)", AUF = "cubic-bezier(.25, .1, .15, 1)";
  // Kanten der Teile in Prozent der Logobreite: drei Formen, dann die Buchstaben (nur dort getrennt, wo eine Lücke ist)
  const FORMEN = [[0, 7], [7, 14.05], [14.05, 22.2]], TEXT = [[22.2, 46.5], [46.5, 56.5], [56.5, 80.1], [80.1, 82.95], [82.95, 100]], MITTE = 50 - 11.33;

  addEventListener("DOMContentLoaded", async () => {
    const intro = document.querySelector(".intro"), logo = intro.querySelector(".intro__logo"), blau = intro.querySelector(".intro__blau");
    const anim = (el, bilder, duration, delay, easing) => el.animate(bilder, { duration, delay, easing, fill: "both" }).finished;
    const teil = ([l, r]) => { const i = document.createElement("i"); i.style.clipPath = `inset(-20% ${100 - r}% -20% ${l}%)`; i.style.transformOrigin = `${(l + r) / 2}% 92%`; return logo.appendChild(i); };
    try {
      const bild = new Image(); bild.src = "assets/getuscaled-logo-weiss.webp"; await bild.decode();
      // 1. Die drei Formen wachsen nacheinander, mittig im Bild
      FORMEN.map(teil).forEach((t, i) => anim(t, [{ opacity: 0, transform: "translateY(22%) scale(.7)" }, { opacity: 1, transform: "none" }], 800, 80 + i * 170, AUF));
      // 2. Sie gleiten nach links, dahinter kommt GetUScaled in einer Welle dazu
      anim(logo, [{ transform: `translateX(${MITTE}%)` }, { transform: "none" }], 1150, 820, FAHRT);
      await Promise.all(TEXT.map(teil).map((t, i) => anim(t, [{ opacity: 0, transform: "translateX(-5%)" }, { opacity: 1, transform: "none" }], 750, 1180 + i * 85, AUF)));
      // Das Foto der Startseite vorher entpacken, sonst ruckelt die Fahrt
      await Promise.race([document.querySelector(".stage__foto").decode().catch(() => {}), new Promise((r) => setTimeout(r, 600))]);
      // 3. Das Logo fährt nach oben an seinen Platz, die blaue Fläche schiebt sich mit und gibt die Seite frei
      const von = logo.getBoundingClientRect(), ziel = document.querySelector(".stage__logo").getBoundingClientRect(), stage = document.querySelector(".stage");
      const b = stage.getBoundingClientRect();
      blau.style.borderRadius = getComputedStyle(stage).borderRadius;
      html.classList.add("intro-auf");
      setTimeout(() => html.classList.add("intro-ab"), 480);
      anim(blau, [{ transform: "none" }, { transform: `translate(${b.right - innerWidth}px, ${Math.min(0, b.bottom - innerHeight)}px)` }], 1150, 0, FAHRT);
      anim(blau, [{ opacity: 1 }, { opacity: 0 }], 600, 750, "ease-in-out");
      await anim(logo, [{ transform: "none" }, { transform: `translate(${ziel.left - von.left}px, ${ziel.top - von.top}px) scale(${ziel.width / von.width})` }], 1150, 0, FAHRT);
      await new Promise((r) => setTimeout(r, 220));
    } finally {
      html.classList.remove("intro-an", "intro-auf", "intro-ab"); html.classList.add("intro-fertig");
      intro.remove();
    }
  });
})();
