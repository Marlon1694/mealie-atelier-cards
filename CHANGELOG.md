# Changelog

All notable changes to Mealie Atelier Cards, the standalone web app and the demo are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions before 0.10.0 were developer previews.

## [Unreleased]

### Fixed

- Recipe dialog in landscape (phones and tablets): + or − on the servings keeps the scroll position instead of jumping back to the top.
- An open recipe survives a reload: when a phone or tablet locks and the app reloads the dashboard on wake, the recipe opens again with its amount, ticked ingredients and scroll position, and cook mode at the same step (for up to three hours, on that device).

## [0.14.1] - 2026-12-11

### Changed

- Recipe editor: one Save stores name, description, servings, ingredients and steps together. The extra ingredient buttons and the steps checkbox are gone.
- Recipe editor: Save shows "Saving …" while it works and says "No changes" when nothing differed.
- The hint for switched off ingredient editing names the right setting in the web app and says when only administrators can edit.

### Fixed

- Recipe editor: edited ingredients are no longer lost when you press Save. Edited steps are saved too.
- Recipe editor: a typed food or unit that was not picked from the list stays visible and asks you to pick or create it, instead of snapping back.
- Recipe editor: saving ingredients and steps together keeps step titles and the ingredients linked to each step.
- Web app: a newly added step no longer takes over the title, links and photo of the step that was there before.

## [0.14.0] - 2026-12-10

> [!IMPORTANT]
> In Home Assistant, recognizing amounts in the shopping list needs Mealie Atelier Bridge 0.14 or newer.

### Added

- Shopping list: a typed item such as "250 g Nudeln" is split into amount, unit and food when Mealie reads the whole line safely. The web app also does this ([#7](https://github.com/mealie-atelier/mealie-atelier-cards/issues/7)).
- Shopping list: amounts are recognized by default; turn that off with `shopping_parse: false` or "Recognize amounts" in the editor or the Design Studio.
- Shopping list: words before the amount ("ca. 300 g"), after a comma or in parentheses ("Butter, weich") become the note, and decimal commas ("1,5 kg") work.
- Shopping list: anything unclear, any error, and every item added offline is saved exactly as typed.

### Changed

- Shopping list: amount and unit are in normal weight and the food is bold, as in Mealie. This applies to the list, mini list, print preview and print.

### Fixed

- Offline shopping: a tick or edit on an item deleted in Mealie now shows as a conflict with a Discard button, also in the web app.
- Print: a structured item no longer prints its amount a second time in the trailing column.

## [0.13.3] - 2026-12-10

### Changed

- Dark theme: background, panels, sidebar, dialogs and button text follow the accent color; the default sage looks as before, grey gives a neutral theme.
- Light theme, printed pages and the Week Dial mark keep their colors.
- Dark theme: in the web app the page around the card, the status panel and the browser bar follow the accent too.
- Accent color: the nutrition header, match badges and sidebar glow use the configured accent instead of a fixed sage.

### Fixed

- Shopping list: items with food and unit read like in Mealie, with plural, unit abbreviation and fractions ([#6](https://github.com/mealie-atelier/mealie-atelier-cards/issues/6)).
- Shopping list: the German card pluralizes the food like Mealie's German setting, the English card pluralizes the food only when the item has no unit.
- Shopping list: the list, the print view and the edit preview show the same text.

## [0.13.2] - 2026-11-29

> [!IMPORTANT]
> Web app users: rebuild to get the Node.js security update, with `git pull` and `docker compose up -d --build` in `web/`.

### Changed

- Install docs and product page no longer show "Add from link" or a custom repository as a fallback: both packages are in the default catalog.

### Fixed

- Mealie 403: a missing permission (default household users may not create foods or units in Mealie 3.30 and later) is no longer reported as a rejected token.
- Mealie 403: the card now says which Mealie permission is missing. A 401 still means the token was refused.
- Web app: a malformed request no longer crashes the server, and a bad recipe asset link no longer shows "Could not reach Mealie".
- Touch screens: Design Studio range options and the cook mode keep-awake row have 44 px tap targets.
- Demo: the footer support link wraps on 320 px phones instead of running past its card.

### Security

- Web app Docker image: Node 22.23.5 (was 22.23.4), the [Node.js security release](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases) of 11 November 2026.

## [0.13.1] - 2026-11-13

### Added

- Meal plan: plan a meal without a recipe, such as "order pizza", saved as a Mealie note entry. Thanks to [Marlon1694](https://github.com/Marlon1694) ([#5](https://github.com/mealie-atelier/mealie-atelier-cards/pull/5)).

### Fixed

- Meal plan print preview on phones and tablets: each day gets its own row instead of seven squeezed columns with overlapping day names.

## [0.13.0] - 2026-11-12

> [!IMPORTANT]
> In Home Assistant, shopping list and Cook together with chosen amounts need Mealie Atelier Bridge 0.13.0 or newer.

### Added

- Servings scaler: the recipe dialog has a stepper that converts the ingredient amounts, with a "Recipe: ..." line and "Back to the recipe amount".
- Servings scaler: cooking mode, print and the voice answer for "how much" use the chosen amounts too.
- Cooking mode: each step shows the ingredients it needs below the step text, in the chosen amounts ([#3](https://github.com/mealie-atelier/mealie-atelier-cards/pull/3)).
- Shopping list: adding a recipe to a list can use the chosen amounts. With an older Bridge the dialog says it adds the recipe amounts.
- Cook together: the chosen amount is shared through the family session, so everyone sees the same amounts.

### Fixed

- Kitchen timers: the start button did nothing on a dashboard opened over plain `http://`. It works now, and so does the offline shopping queue.

## [0.12.18] - 2026-11-11

### Fixed

- Read-only and error notices above a page no longer run past the content column on wide screens.

## [0.12.17] - 2026-11-09

### Changed

- Setup wizard: filled buttons, progress steps and checkboxes use white text and icons on a darkened theme color.
- Plan form: recipe filters look like the other fields (label above, current choice, chevron) and open inside the sheet's own scroll.
- Tiles: titles show up to three lines at every width, and long words wrap instead of being cut.
- Touch devices: the buttons for removing a meal and the checkboxes are 44 px, so they are easier to hit.
- Atelier data export: the button and the message use the same name, and the button has a download icon.

### Fixed

- Quick search and setup wizard: the spinner no longer turns several times per second.
- Shopping list: an empty list no longer shows a "0/0 done" counter.
- Recipe dialog: a recipe without a time no longer shows a clock chip with a lone dash.
- Category labels keep a capital sharp s instead of turning into "SS".
- Hero card: the plate no longer overlaps the subtitle at phone widths from 421 to 480 px.

## [0.12.16] - 2026-11-09

### Added

- Meal plan: entries can be removed and moved to another day, by dragging or with Alt and the arrow keys.
- Home Assistant provider: meal plan and shopping lists work with only the built-in Mealie integration, without the Bridge; ticking an item is the only write.
- Meal plan: `week_start`, `week_days` and `entry_types` set which days and meal types are shown, printed and paged; the visual editor has fields for all three.
- Recipes, Today and Meal plan: `tap_action` and `hold_action` on recipe tiles take Home Assistant's standard actions; tapping still opens the recipe by default.
- Web app: optional sign-in through Cloudflare Access, so people who passed Access need no second password; everyone else still gets the Basic sign-in.
- Web app: the cooking note form shows your Mealie star rating and favorite and saves changes to Mealie; if Mealie is unreachable, the note is still saved.

### Changed

- Recipes: the cookbook filter is its own option panel instead of the browser dropdown, with search from 16 cookbooks and a bottom sheet on narrow cards.

### Fixed

- Kochinspo: "Wochenplan vorschlagen" works with a saved cookbook; it used to find nothing and show nothing, and an empty proposal now says why.
- Web app on the home screen: it no longer hangs on "Das Atelier startet noch".
- Kochbuch: your Mealie cookbooks are listed and the 120 recipe limit is gone.

## [0.12.15] - 2026-11-04

### Changed

- Install: search for **Mealie Atelier Cards** in the Marketplace or HACS once the catalog update reaches Home Assistant. Until then, add by link.
- Install: the Bridge still installs by link.

### Fixed

- Product page: the German install steps name the button **Über Link hinzufügen** instead of "Add from link".

## [0.12.14] - 2026-11-02

### Fixed

- Scaling: in the English interface, German compounds ("1 Knoblauchzehe") and German nouns after an adjective ("2 große Zwiebeln") now agree with the new amount.
- Scaling: in the English interface, English ingredients agree with the new amount ("2 oranges, juiced", "2 red onions", "2 lemons or limes").
- Scaling: unknown measure words ("pint", "dozen") leave the food as written, and a row with German words ("1 orange, ausgepresst") stays as written.
- Scaling: more German counting words agree (Kugeln, Flaschen, Tüten, Rollen, Tafeln), and "4 Blatt Gelatine", "2 Glas Honig" stay as written.
- Scaling: a hedge before the amount ("ca. 200 g Mehl", "about 2 cups milk") no longer stops the row from scaling.
- Shopping list: in the English interface, English rows keep English names ("oranges", not "Orangen") and "1 onion" plus "2 onions" merge into "3 onions".
- Shopping list: merged lowercase English rows follow the total, also in the German list ("1 egg" and "2 eggs" read "3 eggs").
- Shopping list: "Kugeln", "Tassen", jars and tins count as units, "pc" and "pcs" count as pieces, and two rows of "Öl" merge.
- Shopping list: canned food and chopped, peeled or strained tomatoes by weight, volume or in a can go to the pantry aisle and stay apart from fresh tomatoes.
- Shopping list: other chopped food still merges with the plain food, also in a can, and a row in lb or oz no longer merges with a piece count.

## [0.12.13] - 2026-11-02

### Fixed

- Scaling: an alternative in parentheses is scaled too, so "250 g Zucker (oder 200 g Honig)" no longer keeps the honey amount fixed.
- Recipes: on phones the search field sits above the "New recipe" button, so the placeholder is readable.

## [0.12.12] - 2026-11-02

### Fixed

- Today, Shopping and Meal plan cards in sections and masonry views are only as tall as their content, so landscape tablets and phones show no large blank areas.
- The standalone web app on phones now ends with its content as well.

## [0.12.11] - 2026-11-02

> [!IMPORTANT]
> The shopping sync rule fixes in Home Assistant need Mealie Atelier Bridge 0.12.6 or newer.

### Fixed

- Sections view: a card is as tall as its content, so on a phone a long card no longer runs under the next one.
- Sync rule dialog: with an expired Bring! sign-in, the destination list keeps the saved list and asks you to sign in again.
- Shopping sync: the "Bring! nicht erreichbar" notice disappears once the sync has caught up on its own.
- Shopping sync: a rule pointed at another list no longer shows the old list's last delivery.
- Shopping sync: a rule with an empty name shows its current lists in the card language.
- Web app shopping sync: the same rule fixes, and items waiting to be sent go out after a server restart.

## [0.12.10] - 2026-11-02

> [!IMPORTANT]
> The sync rule name fix needs Mealie Atelier Bridge 0.12.5 or newer.

### Fixed

- Scaling: German produce such as "Banane" or "Gurke" now agrees with the scaled amount ("2 Bananen", "½ Banane").
- Scaling: a range with a unit on each bound such as "750 g - 1 kg" now scales both bounds ("1.500 g - 2 kg").
- Sync rules: a destination list deleted in Home Assistant keeps its name instead of showing the entity id.

## [0.12.9] - 2026-11-02

### Fixed

- Recipe check: a range such as "200g-250g Butter" is no longer flagged as an unclear amount.
- Scaling: "Kartoffel", "Packung", "Stange", "Stück", "package" and "stalk" now agree with the scaled amount.
- Scaling: German unit words such as "Prise" and "Dose" scale correctly, also in ranges, when the card language is English.
- Shopping, pantry and nutrition: a range like "750 g - 1 kg" counts the upper bound with its own unit.
- Sync rule dialog: an unavailable destination reads "(unavailable)", and a source list deleted in Mealie shows its name with "(missing)".
- German Mealie token error: the text now says "melde die Integration neu an", like the Bridge message.

## [0.12.8] - 2026-11-02

### Fixed

- Product page demo: the first shopping list item no longer opens with quantity 2 in the edit dialog, which would have doubled it on save.
- Standalone app: after a reload while offline, data reloads by itself once the connection returns, without pressing "Try again".
- Sync: the notice about the rule limit now has the same gap under the last rule card as between the cards.
- Sync: a deleted destination reads "(missing)" in the rule dialog, like on the rule card.
- Sync: when several rules point at the same deleted Bring! list, each banner names its rule.
- Scaling: superscript fractions like "¹/₂" and ranges like "200g-250g" or "1 Prise - 2 Prisen" now scale correctly.
- Scaling: units with umlauts such as "Stück" now scale correctly.
- Scaling: a hyphenated compound such as "Knoblauch-Zehen" keeps its capital after the hyphen.

## [0.12.7] - 2026-11-02

### Fixed

- Cooking mode on a phone: the "swipe" hint under the step is larger and no longer faded, so it is readable in both themes.
- Recipe editor (German): the restore confirmation in the version history reads "Die Version vom …" instead of "von".
- Scaling: ranges such as "1 1/2-2 cups" or "200 g - 250 g" now scale both ends instead of garbling the amount.

## [0.12.6] - 2026-11-02

### Fixed

- Product page: a section link such as /de/#installieren now lands on that section and stays there while the page loads.
- Cooking mode: on a short phone, a recipe title that wraps to two lines no longer touches the top edge of the dialog.
- Shopping sync: signing in to Bring! again after the session expired clears the "session expired" notice right away.
- Bring! connect wizard and Shopping sync dialog: the cart icon in the header is centered on the close button.
- Web app: importing a recipe from a page Mealie cannot read shows the "This URL could not be imported" hint.

## [0.12.5] - 2026-11-02

### Fixed

- Shopping note in German: an amount in cups reads "Tasse" or "Tassen" instead of "cups".
- Cooking mode: a second device no longer asks to replace a session that has already ended.
- Cooking mode: a double tap on the start button starts only once, and closing or switching the recipe while it loads starts nothing.
- Bring! sync in German: the waiting row reads "Wird gleich geprüft", matching the English "Checking shortly".
- Web app in English: the "Enable offline" button fits on one line on a phone.
- Product page: the shopping list and Discover images show the current design and demo data.

## [0.12.4] - 2026-11-01

### Fixed

- Shopping assistant in English: tbsp, tsp, cups, pinches, cloves, sprigs and slices are now read as units, not left in the name ("tbsp olive oil 8 pcs").
- Shopping assistant in English: English foods now land in the same aisles as German ones (for example flour and stock in the pantry).
- Shopping assistant: the note sent to the shopping list keeps the amount in your unit ("2 tbsp olive oil" or "2 EL Olivenöl").
- Shopping assistant in German: "1 Ei" and "4 Eier" from different recipes merge into one row ("Eier 5"), also Zwiebel and Tomate; Eigelb and Eis stay separate.
- Shopping assistant in German: count words before the food are read as units, so "4 Scheiben Knäckebrot" is Knäckebrot, 4 Scheiben.
- Shopping assistant in German: compounds ending in a jar or cup word ("2 Weingläser", "2 Joghurtbecher") stay one item.
- Scaled ingredient amounts: more nouns are kept after the amount, for example "½ Knoblauchzehe", "1 Rosmarinzweig" and "3 onions".
- Shopping card in a narrow column: the progress badge moves below the list picker so the list name stays readable.
- Web app: after a wrong password on re-sign-in, only the password field is marked invalid, not the locked e-mail field.
- Kitchen studio on a phone: two action buttons share a row only when both labels fit on one line, so no label breaks into two lines.

## [0.12.3] - 2026-11-01

### Fixed

- Scaled ingredient amounts read like a kitchen: 330 g instead of 333.33 g, spoons, cups and pieces in quarters and thirds.
- Scaled amounts: all fractions use the same glyphs (⅛ ¼ ½ ¾ ⅓ ⅔), and small amounts below one stay within 15% of the exact value.
- Scaled amounts: units and nouns follow the amount (1 Tasse, 1½ Tassen, 1 Ei, 3 Eier) in the recipe dialog, cooking mode and editor preview.
- Product page: the play triangle sits in the middle of the circle on the film play button and the hero film link.
- Dialogs on a phone: buttons such as "Erledigte entfernen" no longer break into two lines, each takes its own row if needed.
- Visual editor: the "Einrichtungsassistent starten" / "Run setup wizard" button stays on one line.
- Cooking mode on a short phone: the close button sits fully inside the photo band.
- Cooking mode: the shared session note reads "Mit dem gemeinsamen Kochen synchronisiert" / "Synced with shared cooking".
- Web app: the footer no longer leaves "MEALIE" alone on a second line on narrow screens.

## [0.12.2] - 2026-11-01

### Added

- Product page: a film section with the product trailer in German and English, with captions and chapters.

### Fixed

- Nutrition lab: "Sources & coverage" names the nutrients in the card language and in the order of the values above.
- Cooking mode: a long recipe title over the photo breaks into balanced lines.
- Cooking mode on a phone: less height for tools and timers, no cut-off timer card, a slimmer photo band on short phones, and tools step aside for the timer form.
- Recipe editor: the servings field shows the value used (1 to 100); the history button reads "Show version history".
- Sync: after Resume with nothing waiting, the Waiting row says "Checking shortly" instead of "Sending shortly".
- German sync dialog: the Waiting row says "ausstehend", matching the result line.
- Shopping sync: the delete rule and disconnect confirmations scroll into view.
- Kitchen timer: without a background alarm channel, a neutral "runs on this device only" notice replaces the success toast.
- Web app: the English sidebar subtitle no longer wraps, so the menu sits at the same height as in German.

## [0.12.1] - 2026-11-01

### Changed

- Cooking mode on phones and tablets: the timer form sits behind a new "Set a timer" button, and the on-screen keyboard no longer opens by itself.
- English wording: ticked shopping items now read "Done" everywhere (heading, "Clear done", "Clear done items?").

### Fixed

- Cooking mode: a very long step no longer pushes the timer panel and the Back and Next bar off the screen.
- Cooking mode: arrow keys and swipes now move the shared step like the buttons, so the step no longer snaps back.
- Cooking Studio voice: "how much bread do I need" answers the ingredient question, and German voice commands and read aloud now use German.
- Cooking Studio: scaling now handles mixed numbers, "1.000 g", fifths and sixths such as ⅕, and word ranges like "1 to 2 cloves" on both ends.
- Recipe editor: a bad name shows an error at the field and keeps your input, unsaved changes ask first, and fractional servings save.
- Recipes: steps and notes show bold, italic and links instead of raw characters, and views that fail to load say so instead of looking empty.
- Smart Shopping Sync dialog: a list deleted in Mealie is reported, a pending send shows "Sending shortly", and the 5-rule limit is explained.
- Web app Bring! sync: wrong `BRING_EMAIL` or `BRING_PASSWORD` is reported at start, and the rule wizard hides Mealie lists that already have a rule.

## [0.12.0] - 2026-10-31

The web app can now sync the shopping list to Bring! without Home Assistant.

### Added

- Web app: Smart Shopping Sync to Bring! works without Home Assistant and is set up in the existing sync dialog of the cards.
- Web app: an administrator connects Bring! in the sync dialog under "Bring! account"; the password is used once and only the session and e-mail are stored.

### Changed

- Home Assistant sync dialog: the run button reads "Send now", duplicate options say "entries", and rule cards show mode, status, waiting and last run.
- Web app: the app icons, favicon and install dialog mark show the herb leaf Week Dial instead of the old browser window glyph.
- Web app: switching the language also translates the Sync & kitchen timers bar at once.

### Fixed

- Editor version history: the summary is in the interface language, singular and plural ("1 Zutat", "3 Schritte"); backups without counts keep the Bridge text.
- Home Assistant sync dialog: the send button is full-width on phones and stays neutral until the preview has a count; the newest run is first.
- Cooking mode: Back and Next stay pinned at laptop heights and on tall tablets, and Enter in the timer fields starts the timer.
- Shared cooking: helper tasks can be removed, and the family view stops at the recipe's last step.
- Forms: a name of only spaces is refused with a message; Pantry accepts amounts such as 0.25 and refuses 0.

## [0.11.0] - 2026-10-30

> [!WARNING]
> The web app now stops at startup on a MEALIE_URL without scheme, an invalid PORT or half-set VAPID or Home Assistant settings. Shopping edit needs Bridge 0.11 or newer.

### Added

- Shopping list: edit an item (name, quantity, note), delete it, or clear all ticked items of a list after a confirmation.
- Web app: the AI helpers also work with an Anthropic API key (`ANTHROPIC_API_KEY`); `ATELIER_AI_PROVIDER` picks one if both keys are set.
- Week plan: every entry of a day is shown, and the plan dialog can plan all seven meal types.

### Changed

- Theme: the card follows the Home Assistant light or dark mode by default (`theme: auto`), and the web app follows the system.
- Web app: the container health check calls `/healthz` without `ATELIER_USERNAME` and `ATELIER_PASSWORD`, and is unhealthy when Mealie is down or rejects the token.
- Look: the corner style setting now shapes tiles, panels and dialogs, and the Week Dial mark replaces the leaf tile in the card sidebar.

### Fixed

- Cooking mode: Studio tools (read step aloud, voice command, substitute, scene, music) show again.
- Cooking mode: going back and forward quickly in a shared session no longer jumps back a step.
- Kochinspo: "Mit Fleisch" and "Mit Fisch" find recipes, and vegetarian suggestions no longer include meat or fish.
- Cards: `type: custom:mealie-atelier-today` and other focused types without `mode` open their own view, not the complete kitchen.

## [0.10.0] - 2026-10-29

> [!WARNING]
> The standalone web command was renamed to `offline_replay`, so anything calling the old name breaks. In the standalone app, readers can no longer edit the journal.

First release prepared for the Home Assistant Marketplace (HA 2026.11), with HACS as the second install route.

### Added

- Shopping: ticks made offline are kept on the device and replayed in order; failed ones can be discarded or sent again.
- Access: cards hide write and admin actions you may not use and show a notice when a write grant is missing.
- Standalone app: accounts through `ATELIER_USERS` with the roles admin, writer and reader; the shared password still works as admin.
- Recipe editor: structured ingredients, scaled preview, history with restore and photo upload; the web app saves a JSON snapshot before each recipe write.
- Meal plan: the recipe picker has search, paging and category, tag, favorites and sort filters.
- Shopping: a Smart Shopping Sync screen with a status dialog per rule and a seven-step setup; the first batch is sent only after you confirm.

### Changed

- Standalone app: timers belong to the person who created them, sign-in lockouts last at most 60 seconds and recipe edits are attributed to the signed-in person.

### Deprecated

- Plain-text ingredients: use the structured editor; the old ingredient and recipe-image API calls stay as aliases during 0.10.x.

### Fixed

- Dialogs: recipe and cook dialogs open above the Home Assistant sidebar, and re-rendering a dialog no longer moves focus to its first field.

### Security

- Standalone app: behind a reverse proxy, one attacker no longer locks out every user; set `ATELIER_TRUSTED_PROXIES` to enable this.

[Unreleased]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.14.1...HEAD
[0.14.1]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.14.0...v0.14.1
[0.14.0]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.13.3...v0.14.0
[0.13.3]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.13.2...v0.13.3
[0.13.2]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.13.1...v0.13.2
[0.13.1]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.13.0...v0.13.1
[0.13.0]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.18...v0.13.0
[0.12.18]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.17...v0.12.18
[0.12.17]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.16...v0.12.17
[0.12.16]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.15...v0.12.16
[0.12.15]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.14...v0.12.15
[0.12.14]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.13...v0.12.14
[0.12.13]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.12...v0.12.13
[0.12.12]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.11...v0.12.12
[0.12.11]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.10...v0.12.11
[0.12.10]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.9...v0.12.10
[0.12.9]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.8...v0.12.9
[0.12.8]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.7...v0.12.8
[0.12.7]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.6...v0.12.7
[0.12.6]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.5...v0.12.6
[0.12.5]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.4...v0.12.5
[0.12.4]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.3...v0.12.4
[0.12.3]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.2...v0.12.3
[0.12.2]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.1...v0.12.2
[0.12.1]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.12.0...v0.12.1
[0.12.0]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.11.0...v0.12.0
[0.11.0]: https://github.com/mealie-atelier/mealie-atelier-cards/compare/v0.10.0...v0.11.0
[0.10.0]: https://github.com/mealie-atelier/mealie-atelier-cards/releases/tag/v0.10.0
