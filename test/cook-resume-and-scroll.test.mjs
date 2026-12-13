import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadCards, makeCard } from "./support/card-harness.mjs";

const KEY = "mealie-atelier:cook";
const recipe = {
  slug: "pancakes",
  name: "Pancakes",
  recipeServings: 2,
  recipeIngredient: [{ quantity: 200, unit: { name: "g" }, food: { name: "Mehl" } }],
  recipeInstructions: [{ text: "Mix" }, { text: "Rest" }, { text: "Fry" }],
};

function cookCard(cards = loadCards()) {
  const card = makeCard(cards, {
    hass: { language: "de", callWS: async () => ({}) },
  });
  card._data = { recipes: { items: [recipe] }, mealplan: [], shopping: { lists: [], items: [] } };
  card._render = function () {
    this._lastRenderedModal = this._modal;
    this._cookRemember();
  };
  card._ws = async (action, payload) => {
    if (action === "recipe" && payload.slug === recipe.slug) return structuredClone(recipe);
    throw new Error("not found");
  };
  card._loadFeedback = async () => {};
  return { card, cards };
}

test("the open cooking dialog is remembered with its step and amount", async () => {
  const { card, cards } = cookCard();
  card._cookResumeTried = true;
  await card._openRecipe("pancakes");
  card._servingsSet(4, { notify: false });
  card._modal = "cook";
  card._cookIndex = 1;
  card._render();
  const saved = JSON.parse(cards.storage.get(KEY));
  assert.equal(saved.slug, "pancakes");
  assert.equal(saved.step, 1);
  assert.equal(saved.servings, 4);
  assert.ok(Date.now() - saved.at < 5000);
});

test("closing the cooking dialog forgets it", async () => {
  const { card, cards } = cookCard();
  card._cookResumeTried = true;
  await card._openRecipe("pancakes");
  card._modal = "cook";
  card._render();
  assert.ok(cards.storage.has(KEY));
  card._modal = "recipe";
  card._render();
  assert.equal(cards.storage.has(KEY), false);
});

test("a render before the first load leaves a remembered dialog alone", () => {
  const { card, cards } = cookCard();
  cards.storage.set(KEY, JSON.stringify({ slug: "pancakes", step: 2, at: Date.now() }));
  card._modal = null;
  card._render();
  assert.ok(cards.storage.has(KEY));
});

test("after a reload the cooking dialog opens again at the same step and amount", async () => {
  const { card, cards } = cookCard();
  cards.storage.set(
    KEY,
    JSON.stringify({ slug: "pancakes", step: 2, servings: 4, mode: "dashboard", at: Date.now() }),
  );
  card._config = { ...card._config, mode: "dashboard" };
  await card._cookResume();
  assert.equal(card._modal, "cook");
  assert.equal(card._cookIndex, 2);
  assert.equal(card._servingsTarget(), 4);
  assert.match(card._toast, /Schritt 3/);
  // The reopened dialog is remembered again, so a second lock resumes it too.
  assert.equal(JSON.parse(cards.storage.get(KEY)).step, 2);
});

test("an old, unknown or foreign remembered dialog is not reopened", async () => {
  for (const saved of [
    { slug: "pancakes", step: 1, at: Date.now() - 4 * 60 * 60 * 1000 },
    { slug: "gone", step: 1, at: Date.now() },
    { slug: "pancakes", step: 1, mode: "recipes", at: Date.now() },
  ]) {
    const { card, cards } = cookCard();
    cards.storage.set(KEY, JSON.stringify({ mode: card._config.mode || "", ...saved }));
    await card._cookResume();
    assert.notEqual(card._modal, "cook", JSON.stringify(saved));
  }
});

test("a remembered step past the end lands on the last step", async () => {
  const { card, cards } = cookCard();
  cards.storage.set(
    KEY,
    JSON.stringify({ slug: "pancakes", step: 9, mode: card._config.mode || "", at: Date.now() }),
  );
  await card._cookResume();
  assert.equal(card._cookIndex, 2);
});

test("the scroll position of a dialog's own text column survives a re-render", () => {
  // In landscape the recipe dialog scrolls in its text column, not in the dialog itself.
  const source = readFileSync(new URL("../src/card-core.template.js", import.meta.url), "utf8");
  const list = source.match(/const scrollClasses = \[([\s\S]*?)\];/)[1];
  assert.match(list, /"\.modal > \.modal-content"/);
});
