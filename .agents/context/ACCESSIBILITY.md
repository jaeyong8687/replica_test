# Accessibility

This draft records only accessibility guidance supported by the supplied Big
Sur prototype brief and the reviewed consumer checkout. It is not a compliance
claim or a record of validation.

## Supported environments and policy

The supplied brief is a mobile sketch for a search/discovery screen. It does
not declare supported browsers, operating systems, assistive technologies,
input modes or languages, nor a WCAG version/conformance target or product
exceptions. The consumer is a React/Vite web app; its framework and dependencies
do not establish a supported-environment policy. Treat each of those decisions
as unresolved. Do not claim screen-reader support or WCAG conformance, or infer
an exception from the sketch.

Keep required theme coverage with [PRODUCT-DESIGN.md](./PRODUCT-DESIGN.md).
Component semantics, focus APIs and token constraints belong in
[DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md), not here.

## Critical tasks and acceptance evidence

The brief identifies a search/discovery screen but does not define accessibility
acceptance criteria, rank critical tasks, specify expected outcomes for its
states, or identify accepted defects/exceptions. Do not treat the visual sketch
or the starter app's example pages as acceptance evidence for the Big Sur
screen. Define product scenarios and their expected behavior in
[PRODUCT-DESIGN.md](./PRODUCT-DESIGN.md); keep viewport-specific tasks in
[RESPONSIVE-DESIGN.md](./RESPONSIVE-DESIGN.md).

No accessibility acceptance result or exception was established in this
research. Preserve that as unknown rather than as a pass.

## Automated and rendered evidence

The repository declares `npm test` (`vitest run`) and `npm run typecheck`; use
[REPOSITORY.md](./REPOSITORY.md) for general command policy. Vitest is configured
with `jsdom`. The inspected router test uses Testing Library role/name queries
for starter-page headings, links and buttons. This is limited DOM-level
assertion coverage, not an accessibility audit, browser result, screen-reader
check, contrast measurement or WCAG conformance result (`package.json:17,29-39`;
`vitest.config.ts:5-9`; `src/app/router.test.tsx:24-30,68-95`).

No dedicated accessibility validator, validator command or app-specific
accessibility test suite was evidenced in the reviewed manifest, lockfile
search, test inventory or configuration. The presence of Testing Library,
`jest-dom` or transitive `dom-accessibility-api` is not evidence of such a
validator. No tests or commands were run for this draft.

For rendered accessibility work, follow the repository's browser workflow and
the capability limits in [BROWSER-VALIDATION.md](./BROWSER-VALIDATION.md).
Consumer instructions prefer the browser canvas for agent-driven rendered
reviews; a repository-local Playwright MCP fallback is configured, but neither
configuration nor tool discovery establishes assistive-technology capability
or a successful check (`REPLICA-AGENTS.md:134-140`;
`.agents/skills/browser-canvas-validation/WORKFLOW.md:3-5,57-59,119-126`;
`.github/mcp.json:2-10`). Current browser actions and any needed identifiers
must be discovered at task time. A DOM snapshot or accessibility tree alone
does not establish keyboard usability or screen-reader behavior; use the
actual interaction or assistive technology required by the agreed check.

There is no evidenced exact accessibility validator or repeatable manual
acceptance procedure yet. Keep affected behavior untested until a task defines
the target, expected result and authorized procedure. Do not turn generic test
commands, validator presence or rendered-tool availability into a pass.

## Manual procedures and escalation

No supported browser/assistive-technology pairing, language, manual checklist,
expected announcement/focus outcomes, evidence-handling procedure or
accessibility escalation owner was identified. Those remain open decisions.
The shared browser workflow says JavaScript inspection cannot replace actual
keyboard input or assistive-technology testing and asks for pass/fail/untested
results per assertion (`.agents/skills/browser-canvas-validation/WORKFLOW.md:57-59,136-140`).
Use [REPOSITORY.md](./REPOSITORY.md) for general validation and safety
boundaries; do not copy credentials or authentication instructions here.

This context-authoring pass was read-only: no command or test was executed, no
preview or browser was started, no package was installed, and no application
file was changed. Any future rendered or manual check still requires an
authorized target and procedure; do not collect credentials, secrets or
private payloads.
