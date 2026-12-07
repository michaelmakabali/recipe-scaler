import { scaleAmount } from "./calc.js";

const FRACTIONS = { 0.25: "¼", 0.5: "½", 0.75: "¾" };

export function formatAmount(n) {
  if (Number.isInteger(n)) return String(n);
  const whole = Math.floor(n);
  const rest = Number((n - whole).toFixed(2));
  if (FRACTIONS[rest]) {
    return whole === 0 ? FRACTIONS[rest] : `${whole}${FRACTIONS[rest]}`;
  }
  return n.toFixed(2);
}

export function formatLine(ingredient, servings) {
  const scaled = scaleAmount(ingredient.amount, servings);
  const unit = ingredient.unit ? " " + ingredient.unit : "";
  return `${formatAmount(scaled)}${unit} ${ingredient.name}`;
}
