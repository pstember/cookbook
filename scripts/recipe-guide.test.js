import assert from "node:assert/strict";
import test from "node:test";
import { recipes } from "../public/recipes/index.js";
import { chartColumns, stageTime } from "../public/src/recipe-guide.js";
import { languages, recipeForLocale } from "../public/src/localization.js";

test("every stage describes its timeline activity and ingredient chart rows", () => {
  const activities = ["prep", "cooking", "wait", "chill"];
  const tones = ["yellow", "blue", "pink", "green", "oat"];
  for (const recipe of recipes) {
    const ingredientGroups = new Map();
    for (const group of recipe.groups) {
      assert.ok(tones.includes(group.tone), `${recipe.id}/${group.title}`);
      for (const ingredient of group.ingredients) ingredientGroups.set(ingredient.id, group);
    }
    const chartIngredients = new Set();
    const earlierStages = new Set();
    for (const step of recipe.steps) {
      const path = `${recipe.id}/${step.id}`;
      assert.ok(activities.includes(step.activity), path);
      if (step.during) assert.ok(earlierStages.has(step.during), path);
      earlierStages.add(step.id);
      assert.ok(tones.includes(step.tone), path);
      assert.ok(Array.isArray(step.uses), path);
      assert.equal(new Set(step.uses).size, step.uses.length, path);
      const components = new Set();
      for (const id of step.uses) {
        assert.ok(ingredientGroups.has(id), `${path}/${id}`);
        chartIngredients.add(id);
        components.add(ingredientGroups.get(id));
      }
      if (components.size === 1) assert.equal(step.tone, [...components][0].tone, path);
      if (step.duration !== undefined) {
        assert.ok(Array.isArray(step.duration), path);
        assert.equal(step.duration.length, 2, path);
        const [low, high] = step.duration;
        assert.ok(Number.isFinite(low) && Number.isFinite(high) && low > 0 && high >= low, path);
      }
      if (step.durationMinimum) assert.ok(step.duration, path);
    }
    assert.deepEqual(chartIngredients, new Set(ingredientGroups.keys()), recipe.id);
  }
});

test("ingredient chart keeps independent mixtures apart until the step that joins them", () => {
  const steps = [
    { id: "heat-oven", uses: [] },
    { id: "whisk", uses: ["egg", "sugar"] },
    { id: "melt", uses: ["butter", "chocolate"] },
    { id: "cool", uses: ["chocolate", "butter"] },
    { id: "fold", uses: ["egg", "sugar", "butter", "chocolate"] },
  ];
  const columns = chartColumns(steps);
  assert.equal(columns.length, 2);
  assert.deepEqual(columns[0].get("egg").steps, [steps[1]]);
  assert.equal(columns[0].get("egg"), columns[0].get("sugar"));
  assert.deepEqual(columns[0].get("butter").steps, [steps[2], steps[3]]);
  assert.equal(columns[0].get("butter"), columns[0].get("chocolate"));
  const joined = columns[1].get("egg");
  assert.deepEqual(joined.steps, [steps[4]]);
  assert.ok(steps[4].uses.every(id => columns[1].get(id) === joined));
});

test("separate action rows link to every direct use in all languages", () => {
  for (const recipe of recipes) {
    for (const { ingredients } of recipe.groups) {
      for (const { id, copy } of ingredients) {
        if (!languages.some(language => copy[language].chartActions)) continue;
        const steps = recipe.steps.filter(step => step.uses.includes(id)).map(step => step.id);
        for (const language of languages) {
          const actions = copy[language].chartActions;
          const path = `${recipe.id}/${id}/${language}`;
          assert.deepEqual(new Set(Object.keys(actions ?? {})), new Set(steps), path);
          for (const step of steps) assert.ok(actions[step].trim(), path);
        }
      }
    }
  }
});

test("Bolognese shows seasoning and stock additions separately from the two pans", () => {
  const source = recipes.find(recipe => recipe.id === "bolognese");
  for (const language of languages) {
    const recipe = recipeForLocale(source, language);
    const ingredients = recipe.groups.flatMap(group => group.ingredients);
    const separate = new Set(ingredients.filter(i => i.chartActions).map(i => i.id));
    const columns = chartColumns(recipe.steps, separate);
    const stages = id => columns.flatMap(col => (col.get(id)?.steps ?? []).map(step => step.id));
    assert.deepEqual(stages("paste"), ["paste", "stock", "combine", "simmer", "finish", "rest"]);
    assert.deepEqual(stages("beef"), ["brown", "stock", "combine", "simmer", "finish", "rest"]);
    const actions = id => ingredients.find(i => i.id === id).chartActions;
    assert.deepEqual(Object.keys(actions("salt")), ["sweat", "brown", "soffritto", "rest"]);
    assert.deepEqual(Object.keys(actions("pepper")), ["concassee", "brown", "rest"]);
    assert.deepEqual(Object.keys(actions("thyme")), ["concassee"]);
    assert.deepEqual(Object.keys(actions("bouquet")), ["combine", "finish"]);
    const stock = ingredients.find(i => i.id === "stock");
    let total = 0;
    for (const [id, label] of Object.entries(stock.chartActions)) {
      const amount = label.match(/(\d+) ml/);
      assert.ok(amount, label);
      total += Number(amount[1]);
      const step = recipe.steps.find(step => step.id === id);
      assert.ok(step.instructions.some(line => line.includes(amount[0])), label);
    }
    assert.equal(total, stock.quantity);
  }
});

test("stage times retain sourced handoffs, minimums, per-batch qualifiers and untimed cues", () => {
  assert.equal(stageTime({ duration: [0.5, 0.75] }), "30–45 s");
  assert.equal(stageTime({ duration: [4, 5] }), "4–5 min");
  assert.equal(stageTime({ duration: [360, 360], durationMinimum: true }), "At least 6 h");
  assert.equal(stageTime({ duration: [3, 5], timing: "3–5 min per waffle" }), "3–5 min per waffle");
  assert.equal(stageTime({ wait: "Until set" }), "Until set");
  assert.equal(stageTime({}), "Untimed");
});
