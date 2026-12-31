import { locale } from "./localization.js";

export function recipeHref(id, language = locale) {
  const query = new URLSearchParams({ recipe: id });
  if (language !== "en") query.set("lang", language);
  return `recipe.html?${query}`;
}
