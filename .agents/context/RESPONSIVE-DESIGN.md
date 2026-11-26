# RESPONSIVE-DESIGN

Review draft for the Big Sur mobile discovery prototype. This is evidence-limited guidance for review; it is not activated product policy.

## Viewport support and test targets

The user's supplied sketch and brief depict a mobile search/discovery composition. Review of those materials found no explicit supported viewport dimensions, device or browser matrix, orientation, zoom or reflow requirements, responsive breakpoints, or exclusions. These remain **unknown**; do not substitute conventional device widths or infer them from the current starter implementation. This is a review finding about the supplied evidence, not a quotation or a claim that the user stated those absences.

| Requirement area | Evidence and current disposition |
| --- | --- |
| Form-factor intent | Mobile is depicted. The reviewed sketch/brief does not establish a numeric viewport or a complete supported range. |
| Widths and heights | Unknown. The reviewed product evidence provides no explicit test-target matrix. |
| Browsers and devices | Unknown. The reviewed product evidence provides no explicit browser/device support list. |
| Orientation | Unknown. A mobile composition alone does not establish portrait-only or landscape support. |
| Zoom, text resizing and reflow | Unknown. No product-specific criteria or exclusions were found in the reviewed evidence. |
| CSS breakpoints | No product breakpoint values were found. Treat implementation breakpoints as implementation details, not as viewport acceptance targets. |

When product-supported targets are established, record them as **test targets** in this owner document, separately from any CSS breakpoints chosen to implement them. No target may be claimed supported solely because a layout appears to fit or because a framework or starter uses a particular width. Any exclusions need an explicit source and scope.

The current consumer has a viewport meta declaration (`index.html:5`), and the seeded Activity example has a width constraint (`src/routes/activity/activity-page/styles.module.css:1-8`). These are repository observations, not evidence of Big Sur product support: the Activity example is not the requested screen. The current Home page is still the starter placeholder (`src/routes/home/home-page/index.tsx:3-9`). Repository implementation paths and conventions belong in [REPOSITORY.md](./REPOSITORY.md); responsive component props, wrapping and sizing choices belong in [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md). Neither owner should convert these observations into product viewport policy.

## Required task reachability and navigation

The supplied sketch depicts these affordances in the mobile composition: search, a result count, photo result cards, favorites, filters, a profile/menu control, and bottom navigation. This evidence shows what the screen portrays, not a fully specified interaction contract. The defensible responsive review targets are to check that people can reach and operate the depicted affordances at each **product-confirmed** supported target. No target matrix currently exists, so no viewport-specific pass can be stated.

The reviewed evidence does not establish which controls must remain simultaneously visible, which may scroll, or whether any may move into a disclosure. It does not define search behavior, result-card destinations, favorite behavior, filter presentation, profile/menu contents, bottom-navigation destinations, active-location cues, or narrow-layout navigation rules. Do not presume that moving an item into a menu is acceptable, or that all items must remain pinned on screen. Define those task flows, state expectations and navigation decisions in [PRODUCT-DESIGN.md](./PRODUCT-DESIGN.md), then link their responsive acceptance conditions here.

Accessibility requirements that affect reachability, focus and operation remain with [ACCESSIBILITY.md](./ACCESSIBILITY.md); this document does not establish new accessibility policy.

## Overflow, scrolling and truncation

The reviewed product evidence provides no rule for page or panel scrolling, sticky content, horizontal overflow, text wrapping, truncation, line clamping, or access to content shortened for display. It also does not specify long search queries, card titles, location text, result metadata, or counts. These behaviors remain unresolved; do not infer them from a component name or current CSS.

For any targets later confirmed by product, the product owner should decide which content is essential to each task, whether any content may be visually shortened, and how its full meaning remains available when shortened. Record intentional scroll regions and any body-scroll exceptions with their task and state. A denser layout is not evidence that a task remains reachable, and no specific overflow or truncation treatment is approved by this draft. Product content and task-state rules belong in [PRODUCT-DESIGN.md](./PRODUCT-DESIGN.md); component wrapping, sizing and responsive implementation belong in [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md).

## Browser and resizing evidence

No rendered browser, resize, orientation, zoom, overflow measurement or screenshot validation was performed for this draft. Static source inspection cannot establish a rendered responsive pass. Once product targets and interactions are defined and a rendered check is authorized, record the exact target and state, resize/capture evidence, observed overflow or truncation, relevant tooling suppression/restoration, and limitations in [BROWSER-VALIDATION.md](./BROWSER-VALIDATION.md). Keep that owner's browser procedures and evidence record there; do not duplicate driver commands here or claim a capability or pass not evidenced by a run.

## Evidence and limits

- **Product evidence:** the user's supplied sketch and brief. The supplied sketch is described as showing a mobile search/discovery screen with result count, photo cards, favorites, filters, profile/menu and bottom navigation. Review of the supplied material found no explicit viewport, browser, orientation, zoom, breakpoint or truncation values. That absence is an evidence-review conclusion, not exact wording attributed to the user.
- **Repository evidence:** `index.html:5`; `src/routes/activity/activity-page/styles.module.css:1-8`; `src/routes/activity/activity-page/index.tsx:4-25`; `src/routes/home/home-page/index.tsx:3-9`; and `src/main.tsx:14-19`. These show starter markup and setup, not Big Sur responsive product policy. A bounded search of `src/` and `scaffold-templates/neutral/` found no `@media` declarations; that finding is limited to those paths and does not define requirements.
- **Not established:** supported viewport dimensions, browser/device coverage, orientation, zoom/reflow, breakpoint values, navigation destinations or behavior, overflow/truncation rules, and rendered responsive results.

## Document inventory and split decision

This root covers the single cohesive set of responsive questions evidenced for this task: viewport targets, reachability/navigation, overflow/content, and validation evidence ownership. No separate task boundary with distinct applicability was evidenced; splitting these short, interdependent decisions would add navigation without improving task selection. Keep the guidance whole. No topic files are created.
