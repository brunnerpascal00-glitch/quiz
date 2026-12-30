// Intro beim Öffnen der Seite. Lädt im <head>, damit die Seite nie kurz ohne Blau aufblitzt.
(() => {
  const html = document.documentElement;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  html.classList.add("intro-an");
  const WEICH = "cubic-bezier(.65, 0, .2, 1)", AUS = "cubic-bezier(.3, 0, .2, 1)";
  // Kanten der Teile in Prozent der Logobreite: drei Formen, dann der Schriftzug
  const FORMEN = [[0, 7], [7, 14.05], [14.05, 22.2]], TEXT = 22.2, MITTE = 50 - 11.33;

  addEventListener("DOMContentLoaded", async () => {
    const intro = document.querySelector(".intro"), logo = intro.querySelector(".intro__logo"), teile = [...logo.children];
    const anim = (el, bilder, duration, delay, easing) => el.animate(bilder, { duration, delay, easing, fill: "both" }).finished;
    try {
      const bild = new Image(); bild.src = "assets/getuscaled-logo-weiss.webp"; await bild.decode();
      // 1. Die drei Formen wachsen nacheinander, mittig im Bild
      FORMEN.forEach(([l, r], i) => {
        teile[i].style.clipPath = `inset(-20% ${100 - r}% -20% ${l}%)`;
        teile[i].style.transformOrigin = `${(l + r) / 2}% 92%`;
        anim(teile[i], [{ opacity: 0, transform: "translateY(18%) scale(.6)" }, { opacity: 1, transform: "none" }], 560, 60 + i * 180, AUS);
      });
      // 2. Sie schieben sich nach links, dahinter erscheint GetUScaled
      anim(logo, [{ transform: `translateX(${MITTE}%)` }, { transform: "none" }], 750, 930, WEICH);
      teile[3].style.opacity = 1;
      await anim(teile[3], [{ clipPath: `inset(0 ${100 - TEXT}% 0 ${TEXT}%)` }, { clipPath: `inset(0 0% 0 ${TEXT}%)` }], 800, 1020, WEICH);
      await new Promise((r) => setTimeout(r, 300));
      // 3. Das Logo fährt nach oben an seinen Platz, die blaue Fläche zieht sich auf die Bühne zurück
      const von = logo.getBoundingClientRect(), ziel = document.querySelector(".stage__logo").getBoundingClientRect();
      const b = document.querySelector(".stage").getBoundingClientRect(), rund = getComputedStyle(document.querySelector(".stage")).borderRadius;
      const blau = intro.querySelector(".intro__blau");
      html.classList.add("intro-auf");
      setTimeout(() => html.classList.add("intro-ab"), 450);
      anim(blau, [{ clipPath: "inset(0px 0px 0px 0px round 0px)" }, { clipPath: `inset(0px ${innerWidth - b.right}px ${Math.max(0, innerHeight - b.bottom)}px 0px round ${rund})` }], 900, 0, WEICH);
      anim(blau, [{ opacity: 1 }, { opacity: 0 }], 450, 600, "ease-in-out");
      await anim(logo, [{ transform: "none" }, { transform: `translate(${ziel.left - von.left}px, ${ziel.top - von.top}px) scale(${ziel.width / von.width})` }], 900, 0, WEICH);
      await new Promise((r) => setTimeout(r, 150));
    } finally {
      html.classList.remove("intro-an", "intro-auf", "intro-ab"); html.classList.add("intro-fertig");
      intro.remove();
    }
  });
})();
