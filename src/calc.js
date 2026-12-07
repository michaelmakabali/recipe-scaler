export const BASE_SERVINGS = 4;

export function scaleAmount(amount, servings) {
  if (typeof amount !== "number" || Number.isNaN(amount)) {
    throw new Error("scaleAmount: amount must be a number");
  }
  if (!Number.isFinite(servings) || servings < 1) {
    throw new Error("scaleAmount: servings must be at least 1");
  }
  return (amount * servings) / BASE_SERVINGS;
}
