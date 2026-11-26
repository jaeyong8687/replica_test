# PRODUCT-DESIGN

## Status and authority

This is a review draft, not approved product policy. It records the current
prototype task inputs and separates them from unresolved behavior. The user
brief in this task is the sole product source; the frozen source registry's
`intake.product` preserves the broader demo brief. Neither source establishes
the behavior of a travel service or authorizes claims about real-world data.

The current task is to make a simple public Replica/Fluent demo and transform
the user-provided sketch into a mobile travel-discovery/search screen using
Fluent, with realistic content. This is a task example, not a durable
requirement for future work. Do not treat the requested screen or its controls
as approved product rules.

## Product principles

**Task inputs, not durable policy**

- The broader demo is described as a public demonstration of design/prototyping
  trends using Replica and Fluent UI that listeners can try.
- The screen concept is a mobile travel discovery/search experience.
- Its supplied content/control cues are a search field, result count,
  photo-led destination cards, favorites, filters, a profile/menu affordance,
  and bottom navigation.
- The sketch labels one destination “McWay Falls,” “Big Sur,” and “California.”
- Content should feel realistic for the demo, but the sketch labels and cues
  are not evidence for any additional destination facts.

**Unresolved product decisions**

The intended audience beyond demo listeners, their needs, the priority among
search/browsing/comparison, the canonical source of product decisions, and
success criteria are not specified. Do not infer a live travel product, data
source, commercial purpose, or operational promise.

## Layout

The listed elements are task cues, but their order, grouping, density, card
contents, image selection, and persistent-shell behavior are not defined. The
screen being described as “mobile” does not establish breakpoints, supported
viewport sizes, overflow rules, or truncation behavior. Responsive requirements
belong in [RESPONSIVE-DESIGN.md](./RESPONSIVE-DESIGN.md); do not invent its
matrix here.

**proposed-default**

> For a task page, keep its title and primary action together, group related content, and stack secondary regions on narrow screens. Confirm actual breakpoints from the active design system.

This is a bounded layout proposal only; no title, primary action, or approved
breakpoint is established by the task.

## Supported conditions

The mobile framing is a task input, not a supported-conditions policy. Required
browser, assistive-technology, language, theme, input modality, and device
conditions remain unspecified. Accessibility requirements belong in
[ACCESSIBILITY.md](./ACCESSIBILITY.md); product preferences cannot waive them.

## Prototype fidelity and concept evidence

The user-provided sketch is the reference for the requested transformation:
turn it into a mobile screen using Fluent and realistic content. The sketch
and enumerated controls establish the requested subject and visible content
cues. Exact pixel-fidelity requirements and which deviations beyond the
requested transformation are acceptable are unspecified. The sketch is not
proof of interaction behavior or a source for additional destination facts.

The requested realistic presentation does not establish real or live data.
Illustrative content, if used for this task, must not be presented as verified
destination information. Do not claim provenance, current conditions, hours,
availability, prices, distances, persistence, accounts, analytics, permissions,
or production readiness without separate evidence and authorization. A
success-shaped mock is not evidence of persistence. Data-scenario semantics
belong in [SEED-DATA.md](./SEED-DATA.md); this document does not establish them.

## Safe validation scenarios

The supplied controls can be used to frame a prototype task, but their effects
and safe interaction scenarios are not defined. There is no authorization here
for destructive actions, external mutations, publication, real-data access, or
account/permission flows. Validation and capture procedures belong in
[BROWSER-VALIDATION.md](./BROWSER-VALIDATION.md); no browser, application, or
validation command was run for this draft.

## Navigation

Bottom navigation and a profile/menu affordance are task inputs. Their
destinations, selected-state semantics, back paths, route relationships,
external-link behavior, and whether the menu opens or navigates are unresolved.
No detail or settings route, dirty-edit behavior, or saved state is specified.

**proposed-default**

> For a detail or settings page, show its current location and a clear return path. Use links for destinations and buttons for actions. If edits are dirty, ask before discarding them, without claiming they are persisted.

This proposal applies only if a detail/settings page or dirty edits are later
introduced; neither is established by the current task.

## Forms and validation

The search field is a supplied screen input, but its query scope, activation
trigger, validation, submission boundary, and error behavior are unresolved.
It is not evidence of a multi-field settings form or any persistence API.

**proposed-default**

> For a multi-field settings form without an established save model, propose one explicit Save action. Validate before submission, associate actionable errors with fields, show pending progress, prevent duplicate submission, and retain input on failure with retry. Report success only after the save operation confirms it.

This is conditional guidance for a future multi-field settings form, not a
search specification or approved save policy for this screen.

## Loading, empty, and degraded states

The sketch and task brief do not specify no-results, loading, or error behavior.
They do not establish whether results come from local fixtures or a request,
whether refresh exists, what a true empty collection means, whether stale
results can appear, or any retry mechanism. If a future implementation
introduces these states, keep no matches, loading, and request failure distinct;
this is future implementation guidance, not an additional acceptance
requirement for the current task.

**proposed-default**

> For data-backed regions, distinguish initial loading, refresh, true empty data, no matches and request failure. Keep relevant input and previously shown data during retry when safe, label stale data, and never present failure as a successful empty state.

This remains a proposed default for a data-backed region. It does not assert
that this concept has a request, refresh, stale data, or persistence, or add a
current-task acceptance criterion.

## Messaging

No product messages, success timing, dismissal behavior, or recovery controls
are specified. Search/filter errors, if introduced, must not be represented as
successful empty results.

**proposed-default**

> Place errors near the affected field or region and keep a recovery action discoverable. In a failed dialog action, keep the dialog and input available for correction or retry rather than closing it or announcing success.

This proposal is conditional on an error or dialog action being part of a
future implementation; the task does not establish either.

## Progressive disclosure

No disclosure control or hidden content is specified. The profile/menu and
filter affordances do not by themselves establish menu, panel, or expansion
behavior.

**proposed-default**

> Hide optional detail, not essential actions, errors or consequences. Give disclosure controls a clear label and expose whether the content is expanded.

This applies only if a disclosure control is introduced; its behavior remains
undecided.

## Feature onboarding

Onboarding, help, dismissal, repeat frequency, tracking, and persistence are
not part of the task evidence and remain undecided.

**proposed-default**

> Prefer short contextual help at the unfamiliar task over blocking onboarding. Allow dismissal. Leave repeat frequency, tracking and persistence undecided until product policy is supplied.

This is conditional guidance if onboarding is later proposed, not a requirement
to add onboarding.

## Data visualization

No chart, metric comparison, unit, or time range is specified. A result count is
a task input, not a data-visualization requirement or evidence of a result
source.

**proposed-default**

> Choose a visualization for the user's comparison task, label units and time range, distinguish missing data from zero and provide a readable data alternative. Confirm the supported chart implementation before choosing a library.

This proposal applies only if a visualization is later needed; no such need or
chart implementation is established here.

## Scenario patterns

### Copy

No copy action or copyable target is specified. Clipboard behavior is outside
the current task.

### Delete

No deletion or destructive action is specified. Target identity, authority,
scope, reversibility, retention, permanence, confirmation, and post-success
focus are therefore not established. Do not add a destructive flow based on
this concept.

### Filter

Filters are a supplied affordance, but their scope, available values,
composition, application trigger, applied-state display, clearing behavior,
interaction with search, and persistence are unresolved.

**proposed-default**

> Show which filters are applied and provide a clear reset. Distinguish no matching results from request failure and preserve the chosen filters during retry. Confirm URL persistence rather than assuming it.

This proposal does not define which filters exist or establish request, retry,
or URL behavior.

### Search

Search is a supplied affordance, but its scope, submission trigger, matching
rules, relationship to filters/navigation, pending state, no-match behavior,
failure recovery, stale-response behavior, and persistence are unresolved.

**proposed-default**

> Make query scope and submission behavior explicit. Distinguish pending, no results and failed search, retain the query for retry, and prevent older responses from replacing results for a newer query. Confirm available request helpers before implementation.

This is a bounded proposal, not evidence that the search is request-backed or
that any particular query behavior is approved.

### Favorites

Favorites are a supplied screen cue. What can be favorited, how the control is
labeled, whether it toggles, where favorites appear, and whether state lasts
beyond the current view or session are unresolved. Do not imply saved or
persistent favorites.

## Unresolved behavior inventory

| Area | Task input | Still undecided |
| --- | --- | --- |
| Search | Search field | Scope, trigger, matching, pending/no-match/error states, retry, stale responses, persistence |
| Results | Result count and destination cards | Count semantics, source, ordering, card fields, true-empty vs no-match |
| Filters | Filter affordance | Scope, options, composition, apply/reset, search interaction, URL/session persistence |
| Favorites | Favorites cue | Target, toggle semantics, location, state lifetime and persistence |
| Navigation | Profile/menu and bottom navigation cues | Destinations, menu behavior, selected state, back paths, external destinations |
| Conditions | Mobile framing | Viewport range, browser, assistive technology, language, theme, and input conditions |
| Data and trust | Realistic illustrative content request; three sketch labels | Factual verification, provenance, live status, prices, distances, hours, availability |
| Resilience | No-results/loading/error behavior not specified | If introduced: distinct states; request/fixture model, refresh, retry, stale data, message timing and recovery |

These are decisions to resolve from authorized product evidence when needed;
the bounded proposals above remain proposals and do not fill these gaps.
