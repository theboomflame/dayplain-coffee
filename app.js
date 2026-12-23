const recipe = document.querySelector("[data-recipe]");
if (recipe) {
  const result = document.querySelector("#recipe-result");
  recipe.addEventListener("submit", (event) => {
    event.preventDefault();
    const grams = recipe.elements.grams.valueAsNumber;
    const ratio = Number(recipe.elements.ratio.value);
    if (!Number.isFinite(grams) || grams < 5 || grams > 150) return;
    result.textContent = grams.toLocaleString("en-GB") + " g coffee + " +
      (grams * ratio).toLocaleString("en-GB", { maximumFractionDigits: 1 }) +
      " g water at 1:" + ratio + ".";
    const motion = typeof matchMedia === "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motion && typeof result.animate === "function") {
      result.getAnimations().forEach((animation) => animation.cancel());
      result.animate(
        [{ transform: "translateX(-.34rem)", backgroundColor: "#e9d681" }, { transform: "none", backgroundColor: "#e5e7f1" }],
        { duration: 460, easing: "cubic-bezier(.2,.65,.22,1)" }
      );
    }
  });
  recipe.addEventListener("input", () => {
    result.textContent = "Enter a dose and calculate your water amount.";
  });
}


// Add one restrained change of focus as each scene enters the reader's view.
if (typeof IntersectionObserver === "function" && typeof matchMedia === "function") {
  const calmMotion = matchMedia("(prefers-reduced-motion: reduce)");
  if (!calmMotion.matches) {
    const shots = Array.from(document.querySelectorAll("main > section, .project-guide-body > section"));
    const visibleArea = document.documentElement.clientHeight || window.innerHeight;
    const firstLook = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.shot = "clear";
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.03, rootMargin: "0px 0px -3% 0px" });
    shots.forEach((shot) => {
      if (shot.getBoundingClientRect().top < visibleArea) return;
      shot.dataset.shot = "verge";
      firstLook.observe(shot);
    });
    const stopMotion = (event) => {
      if (!event.matches) return;
      firstLook.disconnect();
      shots.forEach((shot) => { delete shot.dataset.shot; });
    };
    if (typeof calmMotion.addEventListener === "function") calmMotion.addEventListener("change", stopMotion);
  }
}

