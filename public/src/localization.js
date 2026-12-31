export const languages = ["en", "fr", "es"];
const requested = new URLSearchParams(globalThis.location?.search).get("lang");
export const locale = languages.includes(requested) ? requested : "en";
export const ui = (en, fr, es) => ({ en, fr, es })[locale];
export const languageTag = (language = locale) => language === "en" ? "en-GB" : language;
export const bookTitle = ui("The Little Cookbook", "Le petit livre de cuisine", "El pequeño recetario");

const categoryLabels = new Map([
  ["Main dishes", { fr: "Plats principaux", es: "Platos principales" }],
  ["Sides", { fr: "Accompagnements", es: "Guarniciones" }],
  ["Breakfast & brunch", { fr: "Petits-déjeuners et brunchs", es: "Desayunos y brunch" }],
  ["Baking basics", { fr: "Bases de pâtisserie", es: "Panadería y repostería básica" }],
  ["Desserts", { fr: "Desserts", es: "Postres" }],
]);

export function categoryLabel(category, language = locale) {
  return categoryLabels.get(category)?.[language] ?? category;
}

export function catalogueHref(language = locale) {
  return language === "en" ? "./" : `./?lang=${language}`;
}

function localize(value, language) {
  if (Array.isArray(value)) return value.map(item => localize(item, language));
  if (value === null || typeof value !== "object") return value;

  const { copy, ...shared } = value;
  return {
    ...Object.fromEntries(Object.entries(shared).map(([key, entry]) => [key, localize(entry, language)])),
    ...copy?.[language],
  };
}

export function recipeForLocale(recipe, language = locale) {
  const { $schema, schemaVersion, ...fields } = recipe;
  return { ...localize(fields, language), lang: languageTag(language) };
}
