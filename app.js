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
  });
  recipe.addEventListener("input", () => {
    result.textContent = "Enter a dose and calculate your water amount.";
  });
}
