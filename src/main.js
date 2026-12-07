import recipe from "./recipes.js";           // default: no braces
import { formatLine } from "./formatting.js"; // named: braces
import { BASE_SERVINGS } from "./calc.js";     // named: braces

function render(servings) {
  const out = document.querySelector("#output");
  try {
    out.textContent = recipe.map((item) => formatLine(item, servings)).join("\n");
    out.classList.remove("err");
  } catch (error) {
    out.textContent = error.message;
    out.classList.add("err");
  }
  out.style.whiteSpace = "pre-line";
}

document.querySelector("#scaleBtn").addEventListener("click", () => {
  render(Number(document.querySelector("#servings").value));
});

console.log(BASE_SERVINGS);

