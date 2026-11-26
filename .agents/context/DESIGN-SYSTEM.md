# Design-system context: Big Sur discovery screen

## Scope and authority

This is a task-bounded build brief for the requested mobile discovery/search prototype, not reusable product policy. The user brief supplies the screen roles: search, result count, photo-led destination cards, favorites, filters, profile/menu, and bottom navigation. It names McWay Falls in Big Sur, California; that is a user-provided sketch label, not independently verified travel information. Keep destination details illustrative unless separately sourced and approved. Product hierarchy, destination choices, filter behavior, and content truth belong in [PRODUCT-DESIGN.md](./PRODUCT-DESIGN.md); repository-required wrappers belong in [REPOSITORY.md](./REPOSITORY.md).

Distinguish Fluent UI guidance below from what is already implemented: the consumer currently declares `@fluentui/react-components` 9.75.2 in [`package.json`](../../package.json) and wraps its router in `FluentProvider` with `webLightTheme` in [`src/main.tsx`](../../src/main.tsx). This confirms provider setup only; it does not mean the requested screen or any component composition is already present.

## Imports, provider, and version

- Keep the approved direct dependency at `@fluentui/react-components@9.75.2`. Import suite components, theme values, and styling utilities from its public root barrel, for example `Field`, `SearchBox`, `Card`, `Button`, `ToggleButton`, `Menu`, `Nav`, `MessageBar`, `tokens`, and `makeStyles`. The installed 9.75.2 declaration barrel and component declarations were checked for the roles below; recheck a selected API against the installed package before implementation rather than borrowing a newer Storybook example unchanged.
- The app already places `<FluentProvider theme={webLightTheme}>` around the router in [`src/main.tsx`](../../src/main.tsx). The installed provider accepts a theme, and the official suite README shows a `FluentProvider` with a theme near the application root. The current consumer implementation is the evidence for its existing provider/theme; this guidance does not establish a theme-switching requirement.
- Fluent System Icons are a separate package, not icon exports from the `@fluentui/react-components` root. `@fluentui/react-icons` 2.0.347 is present in the local install, and official Fluent source stories import icons from it; however, it is not a direct dependency in this consumer's `package.json`. Do not treat that transitive presence as a durable app dependency. If the implementation needs direct icon imports, make that dependency decision separately; this review does not install or add packages.
- Use semantic React components and Fluent styling utilities for the UI, with semantic HTML for page structure. The suite barrel exports theme tokens and `makeStyles`; prefer tokens over hard-coded Fluent-like colors and spacing. Repository wrappers, routing adapters, CSS-module conventions, and commands remain owned by [REPOSITORY.md](./REPOSITORY.md).

## Layout primitives

No dedicated mobile page-shell or horizontal bottom-navigation primitive was identified in the inspected suite exports. Official Fluent source stories demonstrate CSS Grid/Flexbox composition with `makeStyles` and `tokens`; these are styling examples, not prescribed page structure or responsive breakpoints. `Card` supports vertical or horizontal orientation, but is a content/action surface, not a page layout system. No fixed widths, breakpoints, or narrow-screen layout constraints were established in the design-system evidence reviewed; responsive widths and tasks belong in [RESPONSIVE-DESIGN.md](./RESPONSIVE-DESIGN.md).

Use the existing provider's theme and spacing tokens for spacing composition. Do not copy raw sample dimensions from a Storybook story as a screen specification.

## Navigation primitives

- Treat destinations that change the URL as links. Fluent's Nav accessibility guidance says to give every URL-changing `NavItem` an `href`, including when a JavaScript router handles navigation. `NavItem` supports `href`; the inspected `Nav` API does not establish a horizontal bottom-bar layout. If using it, put it in a labelled `<nav>` landmark and confirm the composition suits the screen.
- The sketch's bottom items appear to represent navigation destinations, not tabs for switching content in one view. The correct pattern depends on product destination semantics, which are not determined here. Do not use `TabList` just to style route links: its API manages a selected tab with `selectedValue`/`onTabSelect`, and focusing a tab selects it only when `selectTabOnFocus` is enabled (default `false`).
- Use `TabList`/`Tab` only if the product decision is to switch between peer panels within the same page. Its installed API is present, but exact keyboard acceptance for a particular composition still requires checking against the installed version.
- Use a button for an action such as opening filters or a profile menu; use a link for navigation. Keep route destinations and the selected-state meaning in product guidance, not this file. Breadcrumbs and side navigation are not required by the supplied screen brief.

## Forms and search controls

- Use `SearchBox` for the primary search input, wrapped in a `Field` with a persistent visible label. Fluent's SearchBox best practices explicitly warn that a placeholder is not a label. Add `role="search"` to its container only if this is the primary search area for the whole app, not merely because the control is a search input.
- In the installed package, `SearchBox` is a search input with controlled/uncontrolled value support. Its `onChange` event is a union: normal text entry sends a `ChangeEvent`, while dismiss sends a mouse event and an empty `data.value`. Handle the value from the callback data and do not assume every event is a keystroke.
- `Field` supplies label, hint, validation state, and validation message props and generates a control ID for label association. Use one field per control. Put an error message next to the control it describes; use `validationState="error"` when a real validation error exists. Do not make an empty search query invalid unless product behavior requires it. Fluent's Field guidance says not to combine both hint and validation message, and not to use the Field label in place of a Checkbox's own label.
- For independently selectable filter values, use each `Checkbox` with its own label; do not use the `Field` label as the Checkbox label. Use `Field` only when a hint or validation message is needed. Use a supported selection control when the choice is single-select. `ToggleButton` supports a checked state and can represent a one-button on/off action such as a favorite; provide a clear accessible name and expose the state, not just a filled icon or color. Which filters exist, whether choices apply immediately, and how reset works are unresolved product decisions.

## Cards, actions, and content

Use `Card`, `CardPreview`, `CardHeader`, `CardFooter`, and text components where their composition matches the photo-led destination result. Fluent's component guidance says a default card has `role="group"`; use an appropriate heading element for its title. If a card itself is focusable, give it an accessible name/description that covers relevant inner content. The installed `focusMode` options have distinct focus behavior and default to `off`; do not enable a focus mode just for visual styling.

Keep the destination/details action and favorite action distinguishable. Use a real link or button for each action and do not turn an icon or image into an unlabeled target. If using a clickable card root, preserve a keyboard-accessible equivalent action inside it; the official Card action story demonstrates a link/button path alongside a card-level action. Image alternatives depend on whether the image adds information beyond the adjacent title; do not duplicate a title in alt text automatically.

## Feedback and messaging

Keep the results region usable when a state affects only results; do not replace the search field, filters, or navigation for a local results failure. Use distinct presentations for:

- **Pending:** show a region-level progress indication (for example, the suite's `Spinner`, or a `Skeleton` when a known result-card shape is being represented) only when a real wait state exists. Do not imply live search or network activity for a static illustrative dataset.
- **Empty:** present a plain, concise no-results state in the results region. No matches are not an error and should not be announced as one.
- **Degraded or failed results:** show a nearby persistent `MessageBar` with a preset intent and concise text while leaving unaffected controls available. Do not invent a retry, offline, or recovery policy; those depend on the actual data source and belong in product guidance.
- **Transient confirmation:** do not invent a toast for an interaction that has no defined transient-feedback requirement. `Toast`/`Toaster` exports exist, but this pass did not establish task timing, dismissal, or announcement behavior for them.

The installed `MessageBar` API supports `info`, `success`, `warning`, and `error` intents; `politeness` is configurable. Fluent's best practices recommend `MessageBarGroup`, a dismiss action, preset intents, short messages (under 100 characters), and avoiding page-load enter animations; they advise against manually changing announcement politeness without accessibility review. Its installed type guidance maps square shape to page-level messaging and rounded shape to component-level messaging. For search-result errors, use a local, component-level presentation unless the whole page is affected.

## Disclosure and menus

- Use `Menu` + `MenuTrigger` + `MenuPopover`/`MenuList` for the profile/action menu, with a named button trigger. Use `MenuItemLink` for navigation entries; the installed API renders it as an anchor and requires `href`. Do not put nested clickable/focusable controls inside a menu item. Fluent's Menu guidance recommends `positioning={{ autoSize: true }}` where a menu may clip on a small viewport or at high zoom.
- A quick filter popover and a modal filter dialog are different interactions. Use an anchored `Popover` only if the user can retain page context and the chosen filters can be operated in that compact panel. Use a `Dialog` only if the screen must be blocked while a user makes a choice; Fluent describes modal dialogs as sparing, with focus kept in the modal sequence, and recommends inline validation near fields before closing. Filter-panel scope and apply/cancel behavior are not specified by the sketch.
- Do not assume every overlay traps focus. The installed `Dialog` modal type documents its tab sequence behavior; no general overlay focus-trap contract was established for every popover/menu. Verify focus entry, Escape dismissal, and focus return for the chosen installed component during implementation.
- Use `Accordion` for grouped inline disclosure only if the content hierarchy calls for expandable sections; it is not a substitute for navigation or a menu. Native `details`/`summary` can be a semantic alternative for a simple disclosure when no Fluent-specific interaction or styling is required.

## Data visualization

No chart, map, or other data-visualization role is present in the brief. No chart guidance or chart package was researched for this pass. Do not infer that Fluent has no visualization guidance from this scoped omission.

## Tokens, theme, and icons

Keep the existing `webLightTheme` provider. Use semantic color tokens for foreground, background, border, and state roles, and spacing/typography tokens for rhythm; the official Fluent source demonstrates `tokens` with `makeStyles`. For example, Fluent's SearchBox guidance names `colorNeutralBackground1` and `colorNeutralBackground3` for filled input appearances, and its Card story uses `colorNeutralForeground1`. Those examples do not certify every text/background pair or a rendered contrast result.

Use Fluent System Icons from their own package only after the direct-dependency concern above is resolved. Select regular/filled variants consistently where state changes, but never let icon shape or color be the only indication of the active favorite, selected navigation item, or filter. Provide accessible names for icon-only controls. No task evidence requires dark-theme support or a custom brand theme.

## Accessibility contracts

- Keep visible labels, meaningful heading structure, named navigation landmarks, and native link/button semantics. Use a persistent label for search; do not depend on placeholder text alone.
- Fluent's SearchBox best practices set at least **4.5:1** contrast for placeholder/value text against the input background and call for a sufficiently contrasting focus indicator. These are component guidance for the cited SearchBox use, not proof that the screen or all token combinations meet WCAG.
- Keep keyboard focus visible and in a logical order. Use the installed component's own keyboard model for menus, tabs, and other composites rather than adding ad hoc key handlers. Exact keyboard/device checks and manual evidence belong in [ACCESSIBILITY.md](./ACCESSIBILITY.md).
- For a modal `Dialog`, the installed API documents the modal tab sequence and closing behavior when focus moves outside. This review did not verify focus placement on open or return on close for the consumer's rendered composition. For menus and popovers, verify their focus/open/close behavior in the installed version; do not claim a focus trap without evidence.
- The reviewed Fluent materials did not establish a component-specific minimum pointer-target measurement for this screen. Do not infer target compliance from component size variants; evaluate actual controls at the intended mobile viewport. No color compliance, WCAG conformance, or rendered accessibility result has been tested.

## Evidence and style validation

Use the official Fluent UI React v9 documentation and current official `microsoft/fluentui` React Components v9 source linked below, then check component imports and APIs against the installed 9.75.2 package. The source registry explicitly excludes a design-system MCP/CLI for this pass; do not discover or install one. The docs website was reachable as a Storybook shell, but its individual documentation content was not extractable in this read-only session; the component-level repository guidance and installed declarations provide the evidence cited here.

No Fluent style/token validator, supported interface, or validation command was established. The consumer's `package.json` lists `format:check`, `typecheck`, `test`, and `build`; these are repository formatting/type/test/build checks, not a design-token validator. No commands were run in this research pass. For implementation, use the repository's documented formatting/type/build checks and visually inspect changed styles at the intended viewport; actual contrast, focus visibility, target size, and screen-reader behavior require their applicable rendered/manual checks. A token reference or token lint alone would not prove rendered contrast or conformance.

### Exemptions and native alternatives

No Fluent-component exemption is evidenced for the requested roles. Use native semantic structure (`main`, sections, headings, `nav`, links, buttons, and simple `details`/`summary` where appropriate) where it is a better semantic fit than a composite widget. Keep custom CSS/layout to page composition rather than recreating Fluent control behavior.

## Sources

- [Fluent UI React v9 documentation](https://react.fluentui.dev/) — approved primary documentation site; Storybook's interactive docs are the reference interface.
- [Official React Components suite README](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-components/README.md) — suite import and root `FluentProvider` usage.
- [Official suite root exports](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-components/src/index.ts) — public provider, theme, token, styling, and component barrels.
- [SearchBox best practices](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-search/stories/src/SearchBox/SearchBoxBestPractices.md) and [controlled SearchBox story](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-search/stories/src/SearchBox/SearchBoxControlled.stories.tsx).
- [Field best practices](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-field/stories/src/Field/FieldBestPractices.md).
- [Card best practices](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-card/stories/src/Card/CardBestPractices.md) and [Card action story](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-card/stories/src/Card/CardAction.stories.tsx).
- [Nav accessibility guidance](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-nav/stories/src/Nav/NavAccessibility.md).
- [Menu best practices](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-menu/stories/src/Menu/MenuBestPractices.md).
- [Dialog best practices](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-dialog/stories/src/Dialog/DialogBestPractices.md).
- [MessageBar best practices](https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-message-bar/stories/src/MessageBar/MessageBarBestPractices.md).

Official repository links above use the current `master` branch per the approved registry and are not commit-pinned. Confirm moving source guidance against the package version installed when implementing.
