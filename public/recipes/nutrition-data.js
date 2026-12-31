// Ingredient reference data per 100 g of edible ingredient.
// The salt field is grams. CoFID and USDA sodium is converted from mg by multiplying by 0.0025.
const cofid = "https://www.gov.uk/government/publications/composition-of-foods-integrated-dataset-cofid";
const usdaFruit = "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf";

const milkDensity = 186 / 180; // g per ml

export const foodData = {
  lactoseFreeCream: {
    source: "Arla Lactofree Cream 250 ml · Sainsbury’s", sourceFr: "Crème Arla Lactofree 250 ml · Sainsbury’s",
    sourceEs: "Nata Arla Lactofree de 250 ml · Sainsbury’s",
    url: "https://www.sainsburys.co.uk/groceries/product/arla-lactofree-cream-250ml",
    // Assume 1 g/ml. Salt proxy from https://www.arlafoods.co.uk/brands/lactofree/whipping-and-cooking-cream-200ml/
    kj: 1420, kcal: 345, fat: 36, saturates: 23, carbs: 2.9, sugars: 2.9, fibre: 0, protein: 2.3, salt: 0.07,
  },
  raspberries: {
    source: "Tesco Finest raspberries", sourceFr: "Framboises Tesco Finest",
    sourceEs: "Frambuesas Tesco Finest",
    url: "https://www.tesco.com/shop/en-GB/products/287377771",
    kj: 141, kcal: 34, fat: 0.3, saturates: 0.1, carbs: 5.1, sugars: 5.1, fibre: 3.7, protein: 0.8, salt: 0,
  },
  goldGelatine: {
    source: "Mr. P gold grade gelatine leaf", sourceFr: "Gélatine en feuilles qualité or Mr. P",
    sourceEs: "Gelatina en hojas de calidad oro Mr. P",
    url: "https://www.mrpingredients.com/product/gold-grade-gelatine-leaf/",
    // Midpoint of the protein range. Use upper bounds for fat, saturates and salt.
    kj: 1444, kcal: 336, fat: 0.6, saturates: 0.3, carbs: 0, sugars: 0, fibre: 0, protein: 87, salt: 1,
  },
  flour: {
    source: "McDougalls plain flour label",
    sourceFr: "Étiquette de la farine blanche McDougalls",
    sourceEs: "Etiqueta de la harina de trigo común McDougalls",
    url: "https://www.mcdougalls.co.uk/products/plain-flour/",
    kj: 1442, kcal: 340, fat: 1.3, saturates: 0.2, carbs: 70.1, sugars: 1.4, fibre: 3.2, protein: 10.4, salt: 0,
  },
  butter: {
    source: "CoFID 17-661, unsalted butter",
    sourceFr: "CoFID 17-661, beurre doux",
    sourceEs: "CoFID 17-661, mantequilla sin sal", url: cofid,
    kj: 3059, kcal: 744, fat: 82.2, saturates: 52.09, carbs: 0.6, sugars: 0.6, fibre: 0, protein: 0.6, salt: 8 * 0.0025,
  },
  saltedButter: {
    source: "CoFID 17-685, salted butter",
    sourceFr: "CoFID 17-685, beurre salé",
    sourceEs: "CoFID 17-685, mantequilla con sal", url: cofid,
    kj: 3059, kcal: 744, fat: 82.2, saturates: 52.09, carbs: 0.6, sugars: 0.6, fibre: 0, protein: 0.6, salt: 730 * 0.0025,
  },
  sugar: {
    source: "Silver Spoon caster sugar label",
    sourceFr: "Étiquette du sucre en poudre Silver Spoon",
    sourceEs: "Etiqueta del azúcar extrafino Silver Spoon",
    url: "https://www.tesco.com/shop/en-GB/products/301965329",
    kj: 1700, kcal: 400, fat: 0, saturates: 0, carbs: 100, sugars: 100, fibre: 0, protein: 0, salt: 0,
  },
  yolk: {
    source: "CoFID 12-939, raw egg yolk",
    sourceFr: "CoFID 12-939, jaune d’œuf cru",
    sourceEs: "CoFID 12-939, yema de huevo cruda", url: cofid,
    kj: 1437, kcal: 347, fat: 31.3, saturates: 8.81, carbs: 0, sugars: 0, fibre: 0, protein: 16.4, salt: 52 * 0.0025,
  },
  white: {
    source: "CoFID 12-938, raw egg white",
    sourceFr: "CoFID 12-938, blanc d’œuf cru",
    sourceEs: "CoFID 12-938, clara de huevo cruda", url: cofid,
    kj: 184, kcal: 43, fat: 0, saturates: 0, carbs: 0, sugars: 0, fibre: 0, protein: 10.8, salt: 185 * 0.0025,
  },
  egg: {
    source: "CoFID 12-937, raw whole egg",
    sourceFr: "CoFID 12-937, œuf entier cru",
    sourceEs: "CoFID 12-937, huevo entero crudo", url: cofid,
    kj: 547, kcal: 131, fat: 9, saturates: 2.52, carbs: 0, sugars: 0, fibre: 0, protein: 12.6, salt: 154 * 0.0025,
  },
  juice: {
    source: "CoFID 14-277, fresh lemon juice",
    sourceFr: "CoFID 14-277, jus de citron frais",
    sourceEs: "CoFID 14-277, zumo de limón recién exprimido", url: cofid,
    // Glucose and fructose are already in grams. Convert sucrose from monosaccharide equivalents.
    kj: 31, kcal: 7, fat: 0, saturates: 0, carbs: 0.5 + 0.9 + 0.2 * 0.95,
    sugars: 0.5 + 0.9 + 0.2 * 0.95, fibre: 0.1, protein: 0.3, salt: 1 * 0.0025,
  },
  zest: {
    source: "USDA SR28 NDB 09156, raw lemon peel",
    sourceFr: "USDA SR28 NDB 09156, écorce de citron crue",
    sourceEs: "USDA SR28 NDB 09156, piel de limón cruda", url: usdaFruit,
    kj: 197, kcal: 47, fat: 0.3, saturates: 0.039, carbs: 16 - 10.6, sugars: 4.17, fibre: 10.6, protein: 1.5, salt: 6 * 0.0025,
  },
  cornflour: {
    source: "Tesco cornflour label",
    sourceFr: "Étiquette de la fécule de maïs Tesco",
    sourceEs: "Etiqueta del almidón de maíz Tesco", url: "https://www.tesco.com/shop/en-GB/products/254881569",
    kj: 1517.6, kcal: 357.2, fat: 0.4, saturates: 0, carbs: 88, sugars: 0, fibre: 0, protein: 0.4, salt: 0.1,
  },
  greekYoghurt: {
    source: "FAGE Total 5% Greek yoghurt label",
    sourceFr: "Étiquette du yaourt grec FAGE Total 5 %",
    sourceEs: "Etiqueta del yogur griego FAGE Total 5 %",
    url: "https://www.waitrose.com/ecom/products/fage-total-5-fat-natural-greek-yogurt/053227-26599-26600",
    kj: 389, kcal: 93, fat: 5, saturates: 3.6, carbs: 3, sugars: 3, fibre: 0, protein: 9, salt: 0.1,
  },
  strawberries: {
    source: "CoFID 14-324, raw strawberries",
    sourceFr: "CoFID 14-324, fraises crues",
    sourceEs: "CoFID 14-324, fresas crudas", url: cofid,
    kj: 126, kcal: 30, fat: 0.5, saturates: 0.04, carbs: 6.1, sugars: 6.1, fibre: 3.8, protein: 0.6, salt: 1 * 0.0025,
  },
  banana: {
    source: "CoFID 14-318, banana flesh",
    sourceFr: "CoFID 14-318, chair de banane",
    sourceEs: "CoFID 14-318, pulpa de plátano", url: cofid,
    // CoFID starch and sucrose are expressed as monosaccharide equivalents.
    kj: 348, kcal: 81, fat: 0.1, saturates: 0.04, carbs: 7.9 + 7.5 + 2.7 * 0.95 + 2.2 * 0.9,
    sugars: 7.9 + 7.5 + 2.7 * 0.95, fibre: 1.4, protein: 1.2, salt: 0,
  },
  glucoseSyrup: {
    source: "Dr. Oetker liquid glucose label",
    sourceFr: "Étiquette du sirop de glucose Dr. Oetker",
    sourceEs: "Etiqueta de la glucosa líquida Dr. Oetker",
    url: "https://groceries.morrisons.com/products/dr-oetker-liquid-glucose/107377502",
    kj: 1377, kcal: 324, fat: 0, saturates: 0, carbs: 81, sugars: 55, fibre: 0, protein: 0, salt: 0.01,
  },
  beefMince: {
    source: "CoFID 18-469, raw beef mince",
    sourceFr: "CoFID 18-469, bœuf haché cru",
    sourceEs: "CoFID 18-469, carne picada de vacuno cruda", url: cofid,
    kj: 934, kcal: 225, fat: 16.2, saturates: 6.94, carbs: 0, sugars: 0, fibre: 0, protein: 19.7, salt: 80 * 0.0025,
  },
  porkMince: {
    source: "CoFID 18-606, raw pork mince",
    sourceFr: "CoFID 18-606, porc haché cru",
    sourceEs: "CoFID 18-606, carne picada de cerdo cruda", url: cofid,
    kj: 685, kcal: 164, fat: 9.7, saturates: 3.57, carbs: 0, sugars: 0, fibre: 0, protein: 19.2, salt: 66 * 0.0025,
  },
  tomato: {
    source: "CoFID 13-517, raw tomatoes",
    sourceFr: "CoFID 13-517, tomates crues",
    sourceEs: "CoFID 13-517, tomates crudos", url: cofid,
    kj: 61, kcal: 14, fat: 0.1, saturates: 0.03, carbs: 3, sugars: 3, fibre: 1, protein: 0.5, salt: 2 * 0.0025,
  },
  tomatoPaste: {
    source: "CoFID 13-531, tomato purée",
    sourceFr: "CoFID 13-531, concentré de tomates",
    sourceEs: "CoFID 13-531, concentrado de tomate", url: cofid,
    kj: 287, kcal: 67, fat: 0.2, saturates: 0.04, carbs: 12.9, sugars: 12.9, fibre: 4.7, protein: 4.4, salt: 49 * 0.0025,
  },
  onion: {
    source: "CoFID 13-499, raw onions",
    sourceFr: "CoFID 13-499, oignons crus",
    sourceEs: "CoFID 13-499, cebollas crudas", url: cofid,
    kj: 150, kcal: 35, fat: 0.1, saturates: 0, carbs: 8, sugars: 6.2, fibre: 2.2, protein: 1, salt: 3 * 0.0025,
  },
  carrot: {
    source: "CoFID 13-496, raw carrots",
    sourceFr: "CoFID 13-496, carottes crues",
    sourceEs: "CoFID 13-496, zanahorias crudas", url: cofid,
    kj: 146, kcal: 34, fat: 0.4, saturates: 0.1, carbs: 7.7, sugars: 7.2, fibre: 3.9, protein: 0.5, salt: 27 * 0.0025,
  },
  celery: {
    source: "CoFID 13-636, raw celery",
    sourceFr: "CoFID 13-636, céleri-branche cru",
    sourceEs: "CoFID 13-636, apio crudo", url: cofid,
    kj: 36, kcal: 9, fat: 0.1, saturates: 0, carbs: 1.4, sugars: 1.4, fibre: 1.5, protein: 0.5, salt: 77 * 0.0025,
  },
  // Label per 240 ml, taken as 240 g. Estimate the reported <1 g carbohydrate at 0.5 g.
  unsaltedBeefStock: {
    source: "Swanson Unsalted Beef Broth label",
    sourceFr: "Étiquette du bouillon de bœuf sans sel ajouté Swanson",
    sourceEs: "Etiqueta del caldo de vacuno sin sal añadida Swanson",
    url: "https://www.campbells.com/swanson/products/broth/unsalted-beef-broth/",
    kj: 15 * 4.184 / 2.4, kcal: 15 / 2.4, fat: 0, saturates: 0, carbs: 0.5 / 2.4,
    sugars: 0, fibre: 0, protein: 2 / 2.4, salt: 75 * 0.0025 / 2.4,
  },
  // USDA total carbohydrate includes fibre. Entries below report available carbohydrate.
  chickenBreast: {
    source: "USDA FoodData Central · raw skinless chicken breast",
    sourceFr: "USDA FoodData Central · blanc de poulet cru sans peau",
    sourceEs: "USDA FoodData Central · Pechuga de pollo cruda sin piel",
    url: "https://fdc.nal.usda.gov/food-details/171077/nutrients",
    kj: 501, kcal: 120, fat: 2.62, saturates: 0.563, carbs: 0, sugars: 0, fibre: 0, protein: 22.5, salt: 0.1125,
  },
  cookedHam: {
    source: "USDA FoodData Central · lean sliced deli ham",
    sourceFr: "USDA FoodData Central · jambon cuit maigre en tranches",
    sourceEs: "USDA FoodData Central · Jamón cocido magro en lonchas",
    url: "https://fdc.nal.usda.gov/food-details/173863/nutrients",
    kj: 446, kcal: 107, fat: 4.04, saturates: 1.227, carbs: 0.7, sugars: 0, fibre: 0, protein: 16.85, salt: 945 * 0.0025,
  },
  spinach: {
    source: "USDA FoodData Central · raw spinach",
    sourceFr: "USDA FoodData Central · épinards crus",
    sourceEs: "USDA FoodData Central · Espinacas crudas",
    url: "https://fdc.nal.usda.gov/food-details/168462/nutrients",
    kj: 97, kcal: 23, fat: 0.39, saturates: 0.063, carbs: 1.43, sugars: 0.42, fibre: 2.2, protein: 2.86, salt: 0.1975,
  },
  parmesan: {
    source: "USDA FoodData Central · hard Parmesan",
    sourceFr: "USDA FoodData Central · parmesan en bloc",
    sourceEs: "USDA FoodData Central · Parmesano en bloque",
    url: "https://fdc.nal.usda.gov/food-details/170848/nutrients",
    kj: 1641, kcal: 392, fat: 25, saturates: 14.85, carbs: 3.22, sugars: 0.11, fibre: 0, protein: 35.75, salt: 2.9375,
  },
  garlic: {
    source: "USDA FoodData Central · raw garlic",
    sourceFr: "USDA FoodData Central · ail cru",
    sourceEs: "USDA FoodData Central · Ajo crudo",
    url: "https://fdc.nal.usda.gov/food-details/169230/nutrients",
    kj: 623, kcal: 149, fat: 0.5, saturates: 0.089, carbs: 30.96, sugars: 1, fibre: 2.1, protein: 6.36, salt: 0.0425,
  },
  blackPepper: {
    source: "USDA FoodData Central · black pepper",
    sourceFr: "USDA FoodData Central · poivre noir",
    sourceEs: "USDA FoodData Central · Pimienta negra",
    url: "https://fdc.nal.usda.gov/food-details/170931/nutrients",
    kj: 1050, kcal: 251, fat: 3.26, saturates: 1.392, carbs: 38.65, sugars: 0.64, fibre: 25.3, protein: 10.39, salt: 0.05,
  },
  tableSalt: {
    source: "USDA FoodData Central · table salt",
    sourceFr: "USDA FoodData Central · sel de table",
    sourceEs: "USDA FoodData Central · Sal de mesa",
    url: "https://fdc.nal.usda.gov/food-details/173468/nutrients",
    kj: 0, kcal: 0, fat: 0, saturates: 0, carbs: 0, sugars: 0, fibre: 0, protein: 0, salt: 96.895,
  },
  paprika: {
    source: "USDA FoodData Central · ground paprika",
    sourceFr: "USDA FoodData Central · paprika moulu",
    sourceEs: "USDA FoodData Central · Pimentón molido",
    url: "https://fdc.nal.usda.gov/food-details/171329/nutrients",
    kj: 1181, kcal: 282, fat: 12.89, saturates: 2.14, carbs: 19.09, sugars: 10.34, fibre: 34.9, protein: 14.14, salt: 0.17,
  },
  oliveOil: {
    source: "USDA FoodData Central · olive oil",
    sourceFr: "USDA FoodData Central · huile d’olive",
    sourceEs: "USDA FoodData Central · Aceite de oliva",
    url: "https://fdc.nal.usda.gov/food-details/171413/nutrients",
    kj: 3699, kcal: 884, fat: 100, saturates: 13.808, carbs: 0, sugars: 0, fibre: 0, protein: 0, salt: 0.005,
  },
  thyme: {
    source: "USDA FoodData Central · fresh thyme",
    sourceFr: "USDA FoodData Central · thym frais",
    sourceEs: "USDA FoodData Central · Tomillo fresco",
    url: "https://fdc.nal.usda.gov/food-details/173470/nutrients",
    kj: 423, kcal: 101, fat: 1.68, saturates: 0.467, carbs: 10.45, sugars: 0, fibre: 14, protein: 5.56, salt: 0.0225,
  },
  chickenStock: {
    source: "USDA FoodData Central · ready-to-serve chicken broth",
    sourceFr: "USDA FoodData Central · bouillon de volaille prêt à l’emploi",
    sourceEs: "USDA FoodData Central · Caldo de pollo listo para servir",
    url: "https://fdc.nal.usda.gov/food-details/174536/nutrients",
    kj: 26, kcal: 6, fat: 0.21, saturates: 0.013, carbs: 0.44, sugars: 0.43, fibre: 0, protein: 0.64, salt: 0.9275,
  },
  philadelphia: {
    source: "Philadelphia Original UK label",
    sourceFr: "Étiquette du Philadelphia Original britannique",
    sourceEs: "Etiqueta de Philadelphia Original del Reino Unido",
    url: "https://www.philadelphia.eu/uk/products/philadelphia-original/",
    kj: 932, kcal: 225, fat: 21, saturates: 14, carbs: 4.3, sugars: 4.3, fibre: 0.2, protein: 5.4, salt: 0.75,
  },
  sunDriedTomatoes: {
    source: "Saclà sun-dried tomatoes, drained label",
    sourceFr: "Étiquette des tomates séchées Saclà, poids égoutté",
    sourceEs: "Etiqueta de los tomates secos Saclà, peso escurrido",
    url: "https://www.tesco.com/shop/en-GB/products/250072433",
    kj: 860, kcal: 208, fat: 15.8, saturates: 1.8, carbs: 8.2, sugars: 7.5, fibre: 8.7, protein: 3.9, salt: 3.15,
  },
  doubleCream: {
    source: "Dairy UK · Double cream, including Jersey cream",
    sourceFr: "Dairy UK · Crème double, y compris la crème de Jersey",
    sourceEs: "Dairy UK · Nata doble, incluida la nata de Jersey",
    url: "https://milk.co.uk/nutritional-composition-of-dairy/cream/",
    kj: 2041, kcal: 496, fat: 53.7, saturates: 33.4, carbs: 1.7, sugars: 1.7, fibre: 0, protein: 1.6, salt: 0.055,
  },
  dijon: {
    source: "Maille Dijon Original label",
    sourceFr: "Étiquette de la moutarde de Dijon Originale Maille",
    sourceEs: "Etiqueta de la mostaza de Dijon Original Maille",
    url: "https://www.asda.com/groceries/product/mustard/maille-mustard-dijon-original-215-g/3667609",
    kj: 631, kcal: 151, fat: 11, saturates: 0.6, carbs: 3.5, sugars: 1.9, fibre: 2, protein: 7, salt: 4.9,
  },
  // Tesco lists whole milk per 100 ml. The recipe uses 186 g for 180 ml.
  wholeMilk: {
    source: "Tesco British whole milk label", sourceFr: "Étiquette du lait entier Tesco",
    sourceEs: "Etiqueta de la leche entera británica Tesco",
    url: "https://www.tesco.com/shop/en-GB/products/254656399",
    kj: 276 / milkDensity, kcal: 66 / milkDensity, fat: 3.7 / milkDensity, saturates: 2.4 / milkDensity,
    carbs: 4.7 / milkDensity, sugars: 4.7 / milkDensity, fibre: 0, protein: 3.5 / milkDensity, salt: 0.11 / milkDensity,
  },
  borwicksBakingPowder: {
    source: "Borwick’s baking powder label", sourceFr: "Étiquette de la levure chimique Borwick’s",
    sourceEs: "Etiqueta de la levadura química Borwick’s",
    url: "https://www.tesco.com/shop/en-GB/products/314311739",
    kj: 590, kcal: 139, fat: 0.1, saturates: 0, carbs: 32, sugars: 0, fibre: 0, protein: 0.5, salt: 44,
  },
  vanillaExtract: {
    source: "Dr. Oetker Select vanilla extract label", sourceFr: "Étiquette de l’extrait de vanille Dr. Oetker Select",
    sourceEs: "Etiqueta del extracto de vainilla Dr. Oetker Select",
    url: "https://www.tesco.com/shop/en-GB/products/258448893",
    kj: 1222, kcal: 288, fat: 0, saturates: 0, carbs: 72, sugars: 71, fibre: 0, protein: 0.1, salt: 0,
  },
  water: { kj: 0, kcal: 0, fat: 0, saturates: 0, carbs: 0, sugars: 0, fibre: 0, protein: 0, salt: 0 },
};
