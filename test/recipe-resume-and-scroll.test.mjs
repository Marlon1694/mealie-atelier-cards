import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadCards, makeCard } from "./support/card-harness.mjs";

const KEY = "mealie-atelier:open-recipe";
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
    this._recipeRemember();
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
  card._recipeResumeTried = true;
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

test("closing the recipe forgets it, leaving cook mode for the recipe keeps it", async () => {
  const { card, cards } = cookCard();
  card._recipeResumeTried = true;
  await card._openRecipe("pancakes");
  card._modal = "cook";
  card._render();
  assert.equal(JSON.parse(cards.storage.get(KEY)).dialog, "cook");
  card._modal = "recipe";
  card._render();
  assert.equal(JSON.parse(cards.storage.get(KEY)).dialog, "recipe");
  card._modal = null;
  card._render();
  assert.equal(cards.storage.has(KEY), false);
});

test("an open recipe comes back after a reload with its amount, ticks, view and scroll", async () => {
  const frames = [];
  const cards = loadCards({ globals: { requestAnimationFrame: (fn) => frames.push(fn) } });
  const { card } = cookCard(cards);
  const text = { scrollTop: 0 };
  card.shadowRoot.querySelector = (sel) => (sel === ".modal > .modal-content" ? text : null);
  card._recipeResumeTried = true;
  card._view = "recipes";
  await card._openRecipe("pancakes");
  card._servingsSet(6, { notify: false });
  card._checkedIngredients.add(0);
  text.scrollTop = 420;
  // The screen goes off: the scroll is noted then.
  card._recipeRemember({ hidden: true });
  const saved = JSON.parse(cards.storage.get(KEY));
  assert.equal(saved.dialog, "recipe");
  assert.deepEqual(saved.scroll, { ".modal > .modal-content": 420 });

  const { card: fresh } = cookCard(cards);
  const freshText = { scrollTop: 0 };
  fresh.shadowRoot.querySelector = (sel) => (sel === ".modal > .modal-content" ? freshText : null);
  fresh._config = { ...fresh._config, mode: saved.mode };
  await fresh._recipeResume();
  assert.equal(fresh._modal, "recipe");
  assert.equal(fresh._view, "recipes");
  assert.equal(fresh._servingsTarget(), 6);
  assert.deepEqual([...fresh._checkedIngredients], [0]);
  assert.equal(fresh._toast, "");
  while (frames.length) frames.shift()();
  assert.equal(freshText.scrollTop, 420);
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
    JSON.stringify({
      dialog: "cook",
      slug: "pancakes",
      step: 2,
      servings: 4,
      mode: "dashboard",
      at: Date.now(),
    }),
  );
  card._config = { ...card._config, mode: "dashboard" };
  await card._recipeResume();
  assert.equal(card._modal, "cook");
  assert.equal(card._cookIndex, 2);
  assert.equal(card._servingsTarget(), 4);
  assert.match(card._toast, /Schritt 3/);
  // The reopened dialog is remembered again, so a second lock resumes it too.
  assert.equal(JSON.parse(cards.storage.get(KEY)).step, 2);
});

test("an old, unknown or foreign remembered recipe is not reopened", async () => {
  for (const saved of [
    { slug: "pancakes", step: 1, at: Date.now() - 4 * 60 * 60 * 1000 },
    { slug: "gone", step: 1, at: Date.now() },
    { slug: "pancakes", step: 1, mode: "recipes", at: Date.now() },
  ]) {
    const { card, cards } = cookCard();
    cards.storage.set(KEY, JSON.stringify({ mode: card._config.mode || "", ...saved }));
    await card._recipeResume();
    assert.equal(card._modal, null, JSON.stringify(saved));
  }
});

test("a remembered step past the end lands on the last step", async () => {
  const { card, cards } = cookCard();
  cards.storage.set(
    KEY,
    JSON.stringify({
      dialog: "cook",
      slug: "pancakes",
      step: 9,
      mode: card._config.mode || "",
      at: Date.now(),
    }),
  );
  await card._recipeResume();
  assert.equal(card._cookIndex, 2);
});

test("the scroll position of a dialog's own text column survives a re-render", () => {
  // In landscape the recipe dialog scrolls in its text column, not in the dialog itself.
  const source = readFileSync(new URL("../src/card-core.template.js", import.meta.url), "utf8");
  const list = source.match(/const scrollClasses = \[([\s\S]*?)\];/)[1];
  assert.match(list, /"\.modal > \.modal-content"/);
});
