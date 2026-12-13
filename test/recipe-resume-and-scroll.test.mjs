import assert from "node:assert/strict";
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

test("the dialog's text column keeps its scroll on a re-render, a different dialog starts at the top", () => {
  // In landscape the recipe dialog scrolls in its text column, not in the dialog itself.
  const card = makeCard(loadCards());
  card._data = { recipes: { items: [] }, mealplan: [], shopping: { lists: [], items: [] } };
  card._detail = { ...recipe };
  card._modal = "recipe";
  const column = { scrollTop: 0, scrollLeft: 0 };
  card.shadowRoot.querySelector = (sel) => (sel === ".modal > .modal-content" ? column : null);
  // Building the dialog markup is where the real DOM swaps its elements: the new column starts at the top.
  const modalHtml = card._modalHtml;
  card._modalHtml = function () {
    column.scrollTop = 0;
    return modalHtml.call(this);
  };
  card._render();
  column.scrollTop = 300;
  card._render();
  assert.equal(column.scrollTop, 300);
  card._modal = "cook";
  column.scrollTop = 300;
  card._render();
  assert.equal(column.scrollTop, 0);
});

test("a card without a dialog leaves another card's remembered recipe alone", async () => {
  const { card: first, cards } = cookCard();
  first._recipeResumeTried = true;
  await first._openRecipe("pancakes");
  first._render();
  const entry = cards.storage.get(KEY);
  assert.ok(entry);
  const { card: second } = cookCard(cards);
  second._recipeResumeTried = true;
  second._render();
  second._recipeRemember();
  assert.equal(cards.storage.get(KEY), entry);
  // The real handler: the screen goes off while this card has no dialog.
  second.connectedCallback();
  cards.document.visibilityState = "hidden";
  cards.listeners.get("visibilitychange")();
  assert.equal(cards.storage.get(KEY), entry);
});

test("the screen going off notes the open dialog's scroll through the real handler", async () => {
  const { card, cards } = cookCard();
  const text = { scrollTop: 250 };
  card.shadowRoot.querySelector = (sel) => (sel === ".modal > .modal-content" ? text : null);
  card._recipeResumeTried = true;
  await card._openRecipe("pancakes");
  card._render();
  card.connectedCallback();
  cards.document.visibilityState = "hidden";
  cards.listeners.get("visibilitychange")();
  assert.deepEqual(JSON.parse(cards.storage.get(KEY)).scroll, { ".modal > .modal-content": 250 });
  cards.document.visibilityState = "visible";
});

test("leaving the view forgets the card's own remembered recipe, not another card's", async () => {
  const { card, cards } = cookCard();
  card._recipeResumeTried = true;
  await card._openRecipe("pancakes");
  card._render();
  assert.ok(cards.storage.has(KEY));
  card.disconnectedCallback();
  assert.equal(cards.storage.has(KEY), false);
  // Connected again with the dialog still open: the next render writes it back.
  card._render();
  assert.ok(cards.storage.has(KEY));

  const { card: other } = cookCard(cards);
  other._recipeResumeTried = true;
  other.disconnectedCallback();
  assert.ok(cards.storage.has(KEY));
});

test("Home Assistant suspending the hidden panel keeps the remembered recipe", async () => {
  // After five minutes in the background Home Assistant removes the panel from the page
  // (disconnectedCallback) and appends it again on wake; the page may be discarded meanwhile.
  const { card, cards } = cookCard();
  card._recipeResumeTried = true;
  await card._openRecipe("pancakes");
  card._modal = "cook";
  card._cookIndex = 2;
  card._render();
  cards.document.visibilityState = "hidden";
  try {
    card.disconnectedCallback();
  } finally {
    cards.document.visibilityState = "visible";
  }
  assert.equal(JSON.parse(cards.storage.get(KEY)).step, 2);
});

test("a remembered recipe dated in the future is not reopened and is dropped", async () => {
  const { card, cards } = cookCard();
  cards.storage.set(
    KEY,
    JSON.stringify({
      slug: "pancakes",
      mode: card._config.mode || "",
      at: Date.now() + 60 * 60 * 1000,
    }),
  );
  await card._recipeResume();
  assert.equal(card._modal, null);
  assert.equal(cards.storage.has(KEY), false);
});

test("a remembered recipe that no longer opens leaves no error banner", async () => {
  const { card, cards } = cookCard();
  cards.storage.set(
    KEY,
    JSON.stringify({ slug: "gone", mode: card._config.mode || "", at: Date.now() }),
  );
  await card._recipeResume();
  assert.equal(card._modal, null);
  assert.equal(card._error, "");
});
