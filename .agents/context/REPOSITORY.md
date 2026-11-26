# Repository guide

This owner records the consumer's evidenced route, data, command, scaffold and preview conventions. It is not product policy or a specification for a particular screen. The current checked-in app is the Minimal starter: its home page is explicitly a placeholder, and the activity route is a seed-backed example (`README.md:3`; `src/routes/home/home-page/index.tsx:3-11`). Do not treat either example as Big Sur product content.

Use the consumer's [app instructions](../../AGENTS.md) for app conventions and the [Replica instructions](../../REPLICA-AGENTS.md) for component preflight, preview, validation and publishing. The repository says its scaffold and route conventions belong to this app, not the shared Replica bundle (`AGENTS.md:3,18-22`).

Keep decisions in their owner:

- Product behavior and content: [PRODUCT-DESIGN.md](./PRODUCT-DESIGN.md).
- Fluent components, tokens and supported compositions: [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md).
- Raw fixture format and data integrity: [SEED-DATA.md](./SEED-DATA.md).
- Accessibility: [ACCESSIBILITY.md](./ACCESSIBILITY.md).
- Rendered checks, browser selection and recovery: [BROWSER-VALIDATION.md](./BROWSER-VALIDATION.md).

Starter examples and research templates are not approved product or design-system facts (`AGENTS.md:24-28`; `REPLICA.md:89-103`). Use the respective owner guidance for those decisions rather than deriving them from this app's sample pages.

## Routes, pages and layout

The app uses TanStack Router with hash-based prototype routes; `/#/activity` is a route, while a fragment such as `/#contents` is a start-page section (`README.md:31-35`). The live route tree is in `src/app/router.tsx`: `/` maps to `HomeRoutePage`, `/about` to `AboutRoutePage`, and the imported activity route is also registered (`src/app/router.tsx:3-5,11-28`). `src/app/root-route.tsx` renders an `Outlet` and the shared not-found page; it does not supply a site-wide header or page shell (`src/app/root-route.tsx:5-8`).

The initial preview route is currently `/#/activity` (`.prototype:1-3`). The root page is a simple starter landing page: its route adapter passes a TanStack `Link` into the presentation page, and the page renders a plain `<main>` with starter copy (`src/routes/home/home-route-page/index.tsx:1-7`; `src/routes/home/home-page/index.tsx:1-11`). The activity route is lazy-loaded, owns its loader, and has the route adapter call `activityRoute.useLoaderData()` before passing typed data into the presentation page (`src/routes/activity/route.tsx:1-19`; `src/routes/activity/activity-route-page/index.tsx:1-6`; `src/routes/activity/activity-page/types.ts:1-5`). Keep route/loading/navigation concerns in the route layer and presentational pages independent of router imports, following the documented example (`README.md:53-57`; `AGENTS.md:18-22`).

For styles, keep page CSS beside its page and use the app's `@app/`, `@routes/` and `@data/` aliases across top-level areas (`README.md:55-57`; `vite-aliases.ts:3-7`). The activity sample's CSS only constrains a centered, max-width page and header spacing (`src/routes/activity/activity-page/styles.module.css:1-9`); it is not evidence of an established mobile layout system. The inspected routes contain starter pages, not an implemented Big Sur screen.

The app's entry point already wraps `RouterProvider` in Fluent UI React v9's `FluentProvider` with `webLightTheme` (`src/main.tsx:1-20`). `@fluentui/react-components` is pinned to `9.75.2` in the manifest (`package.json:21-26`). Reuse this provider; component selection, token use and API constraints belong in [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md), not here.

## Seed and loader pattern

The local example seed is `src/data/seeds/activity.json`, with a `title`, `description` and `items` containing `id`, `title` and `summary` (`src/data/seeds/activity.json:1-11`). `src/routes/activity/loader.ts` types that raw seed, imports it statically, and assembles a `ViewModel` by adding `itemCount` from `raw.items.length`; `load()` is synchronous (`src/routes/activity/loader.ts:1-27`). The page renders these fields and the count (`src/routes/activity/activity-page/index.tsx:1-25`). The route test checks that `/activity` displays the sample item and its count (`src/app/router.test.tsx:33-42`).

This example has no remote fetch, mutation, retry, stale-response guard, persistence or explicit loader error UI in the inspected route path. Do not infer backend behavior or generalize that absence to a future data source. Keep seed shape, authoring and integrity guidance in [SEED-DATA.md](./SEED-DATA.md); this document only identifies the consumer's example loader and entry points.

## Optional route scaffold

For a genuinely new route, the documented command is `npm run scaffold -- --slug <lowercase-slug> --name "<Page title>"`; the app guide says to edit existing pages in place rather than scaffold over them (`README.md:59-69`). The command is declared by `package.json:14`. The implementation is configured by `prototype-scaffold.config.mjs` and `scripts/scaffold-prototype.mjs`, with page templates in `scaffold-templates/neutral/` (`README.md:69-75`; `prototype-scaffold.config.mjs:5-18`).

In this consumer the scaffold's default route is `/<slug>`, its route path is the start page without the leading slash, and `resolvePrototypeStartPage` stores it as `/#<route>`; the reserved paths are `/` and `/about` (`prototype-scaffold.config.mjs:43-60`). The current route registry uses the scaffold import and route markers (`src/app/router.tsx:7-9,23-28`). The configured generator returns seven files: a JSON seed, loader, `route.tsx`, page component, page `types.ts`, CSS module and route-page adapter (`prototype-scaffold.config.mjs:18-41`).

The engine validates lowercase hyphenated slugs and static lowercase paths, checks reserved and already-registered routes, requires the registry markers, and rejects an import identifier that belongs to another route (`scripts/scaffold-prototype.mjs:41-62,124-160,197-220`). Before creating files it refuses a partially existing set of the seven generated targets. If all seven exist, it verifies the existing route's start-page and route-path metadata and does not rewrite those page files; it may still register a missing route entry and writes `.prototype` (`scripts/scaffold-prototype.mjs:349-392`). For a new scaffold, it writes those files, updates the route registry, then writes `.prototype` (`scripts/scaffold-prototype.mjs:382-392`). This is a pre-existing-files guard, not evidence of transactional rollback if a filesystem error occurs during sequential writes.

Scaffolding is a mutating operation: it creates directories/files and can change `src/app/router.tsx` and `.prototype`. The command's presence does not establish that it has been run or that generated output has been validated. Inspect its actual target effects before choosing it; no screen-specific route choice is implied here.

## Local commands and checks

Use an installed Node.js version matching `engines.node` (`^24.15.0 || ^26.0.0`) in `package.json:6-8`. The repository documents `npm ci` followed by `npm run dev` for local work, with Vite's printed URL as the target (`README.md:9-18`; `AGENTS.md:9-16`).

Declared commands in `package.json:9-19`:

- `npm run dev` runs Vite; `npm run preview` builds and then starts Vite preview.
- `npm run typecheck` runs `tsc --noEmit`; `npm test` runs `vitest run`; `npm run build` runs `vite build`.
- `npm run format:check` checks the listed source/config paths; `npm run format` runs Prettier with `--write` over those paths and therefore changes files.
- `npm run check:starter` chains format-check, typecheck, app tests, the production-prototyping helper tests and build.
- `npm run scaffold` runs the generator described above.

These are command definitions, not passing results. The shared instructions recommend finishing a coherent UI change and its tests before running applicable checks, using the smallest relevant tests, and reporting unverified visual or interaction behavior rather than treating test success as visual proof (`REPLICA-AGENTS.md:64-76`). The existing `src/app/router.test.tsx` exercises starter routing and seed loading; `src/app/create-prototype-history/index.test.ts` covers hash-route and section-fragment behavior (`src/app/router.test.tsx:19-55`; `src/app/create-prototype-history/index.test.ts:16-60`). No dedicated scaffold test command is listed in the package scripts (`package.json:9-19`).

## Preview authorization and browser fallback

`.github/github-app.yml` declares a session-create `Startup` hook running `node scripts/setup-replica-plugin.mjs --startup`, plus `Dev` and `Preview` commands and a Vite URL readiness pattern (`.github/github-app.yml:1-15`). The repository workflow says to review and accept this configuration before setup; startup attempts `npm ci` and Replica plugin setup, and dependency installation or plugin setup can have side effects (`REPLICA.md:13-25`). This automation declaration is not proof that the current session's setup, server, preview or canvas is ready.

For ordinary UI edits or preview startup, complete the Replica canvas preflight first. In a canvas-capable host, stop if the canvas is unavailable; session setup owns plugin installation, and missing-canvas recovery is user-controlled. Use the actual authorized server URL and route, verify readiness, and do not guess a port or start a duplicate server (`REPLICA-AGENTS.md:78-86`; `REPLICA.md:27-37`). Preview startup still requires repository startup authorization (`REPLICA-AGENTS.md:84-86`). The app's declared `Dev` script and readiness pattern do not independently authorize starting it.

Use the browser canvas first for agent-driven rendered route/interaction checks, screenshots and visual review; it is separate from the Replica preview/publishing canvas. The configured `.github/mcp.json` fallback is local Playwright MCP `@playwright/mcp@0.0.82` with `--isolated` and `--no-webmcp` (`.github/mcp.json:1-15`). Its setup guide requires repository-config trust approval and a fresh session for discovery, and allows it only for required checks the canvas cannot perform; disclose the blocker and switch only the affected checks (`.github/README.md:3-11,21-24`; `REPLICA-AGENTS.md:132-158`). A failed app assertion or authentication wall is a finding/blocker, not a reason to switch browsers. Follow [BROWSER-VALIDATION.md](./BROWSER-VALIDATION.md) for task-time target authorization, browser recovery and evidence; configuration or tool discovery alone is not a rendered pass.

## Preserving work and publishing

Keep edits task-focused and leave unrelated local work untouched. For any requested publication, follow the canonical [Replica publishing instructions](../../REPLICA-AGENTS.md#publishing): inspect Git status and the publishing workflow, verify the checkout, non-default task branch and `origin`, and use the existing push workflow. Do not infer a publish action or change repository/branch or publishing infrastructure from routine prototype work (`REPLICA-AGENTS.md:118-130`; `REPLICA.md:56-60`).
