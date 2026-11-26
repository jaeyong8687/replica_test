# Seed data

**Draft for review; not active guidance.** Product meaning and repository implementation are different sources of authority. The user's brief supplies a simple public Replica/Fluent demonstration and a mobile travel-search sketch naming McWay Falls in Big Sur, California, with search, favorites and filters; it asks for realistic content. It does not establish destination facts, availability, relationships or business rules. Do not present invented details as verified facts or use private payloads. Treat any hypothetical scenario as synthetic, not an actual claim.

No approved `PRODUCT-DESIGN.md` or `REPOSITORY.md` exists in the selected context root. Product state policy, repository lifecycle and approval guidance remain unresolved; consult the applicable project instructions for a later task rather than assuming these documents exist.

## Scenario decisions

The sketch supplies an example, not a defined travel data model. Before authoring data for it, establish what each record represents and how search, filters and favorites should relate to it; no identifier, uniqueness, category, matching or favorite rule has been supplied. Decide what a meaningful no-result, one-result and multiple-result scenario represents, as well as any boundary or failure cases, without treating a valid empty collection as invalid input. Any intentionally invalid data should be identified as a test case, not confused with an ordinary empty scenario.

Do not infer prices, opening status, distances, photos, amenities, conditions or other specifics from the place name. Ask for or otherwise obtain appropriately authorized evidence when actual facts matter. The existing activity fixture is generic starter material, not proof of travel content or behavior.

## Observed raw inputs

The current example imports [`src/data/seeds/activity.json`](../../src/data/seeds/activity.json), a JSON object with string `title` and `description`, and an `items` array of records with string `id`, `title` and `summary` ([loader types, lines 3–12](../../src/routes/activity/loader.ts)). This is the contract of the activity example, not a verified schema for a travel-search feature. The example contains one placeholder item.

For an update to that example, preserve unrelated records and existing scenario selection unless the task explicitly changes them. Its page uses `item.id` as a React list key, so keys must distinguish siblings in the rendered list; this does not establish global uniqueness or any domain identity policy ([activity page, lines 15–19](../../src/routes/activity/activity-page/index.tsx)). No cross-record references are defined in this example.

The existing scaffold configuration maps a generated slug to `src/data/seeds/<slug>.json` and `src/routes/<slug>/loader.ts` ([configuration, lines 19–39](../../prototype-scaffold.config.mjs)); its neutral seed and loader are templates, not a created travel route. The scaffold's seed values are JSON-serialized. Use an existing relevant entry point when one is established; do not assume a travel-specific path or introduce a new layout merely because this example exists. Scaffold execution and any actual changes are separate task decisions.

## Assembly and source boundaries

In the activity example, [`load()` calls `assemble()`](../../src/routes/activity/loader.ts), which takes the raw object and returns a view model with `itemCount` computed from `items.length`. The [route](../../src/routes/activity/route.tsx) calls the loader, and the [route page](../../src/routes/activity/activity-route-page/index.tsx) passes the result to the presentation page. Keep authored inputs in raw seed data and computed counts or other assembled output in memory rather than writing them back to seeds. For this example an empty `items` array computes a count of zero; the desired empty-state presentation is not specified.

The inspected loader imports static JSON; it does not demonstrate a live adapter, source indicator, persistence or live-failure handling. If a later task introduces a live source, establish its actual shared assembly, source reporting, persistence and failure contracts first. Do not invent a successful live response, imply a failed live load succeeded, or add a live adapter simply to fill this gap.

## Checks and unresolved policy

The existing [activity route test, lines 33–42](../../src/app/router.test.tsx) expects the example title, placeholder item and `1 total`. It does not establish empty/multiple cases, cross-reference validation or travel semantics. The scoped research did not find a raw-data validator, reference-integrity check or loader-specific test; this is not a whole-repository absence claim.

For future work, assess raw JSON and the applicable types, preserve unrelated inputs, check IDs and any actual references, and verify derived behavior for the scenario changed. A valid empty input and a deliberately malformed input exercise different questions. Add focused tests only for behavior actually introduced or changed; avoid claiming an unrun check passed. The project declares `npm run typecheck`, `npm test`, `npm run build`, `npm run format:check` and the combined `npm run check:starter` ([package scripts](../../package.json); [validation guide](../../README.md)). Their declaration does not mean they were run for this draft. Determine execution and preview/approval timing from current task authorization and [project instructions](../../REPLICA-AGENTS.md), not from this data document. UI work also requires applicable design context.

Still unresolved: travel schema and canonical location; source and provenance of factual travel details; identity and reference rules; filter/search/favorite semantics; empty, failure and persistence policy; live-source behavior; and any domain-specific validity checks. Resolve the relevant gaps before relying on them.
