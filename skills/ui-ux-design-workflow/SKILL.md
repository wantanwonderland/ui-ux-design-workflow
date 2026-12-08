---
name: ui-ux-design-workflow
description: Coordinate UI/UX and content specialists to design, implement, refine, or review websites, product dashboards and mobile screens. Compare competitor flows, layouts and copy before wireframing. When the brief calls for motion or web animation, design the interaction, illustrated sequence, character or interactive 3D scene. Use when an interface needs to help someone make a decision or complete a task, or when the user invokes the workflow by name.
---

# UI/UX Design Workflow

Start with the user's primary task and finish with evidence from the surface they will use. Carry the audience's question, the supported answer, the working action and the selected visual target from one specialist to the next.

## Choose the scope

| Request | Outcome |
| --- | --- |
| Design or explore | A selected visual direction, rendered screens or editable frames, important states and handoff details. Product code changes require a build request. |
| Prototype or implement | The requested functional surface, its agreed interaction states, and a comparison against the selected target. Use the existing stack and distinguish sample data from live integrations. |
| Redesign | Establish which flows, content, accessibility behavior and brand decisions to preserve. Deliver design or implementation according to the request. |
| Review | Exercise the existing experience and deliver prioritized, reproducible findings. A request to fix findings adds an implementation and retest pass. |

Scale the work to the surface. A component fix may already have a target, tokens, and a single interaction to check. A new product may need discovery and several candidate directions. Resume at the first open decision when earlier work exists.

## Call specialists

For an applicable stage, select a specialist from the current skill catalogue using the name exposed by the host. Read its actual `SKILL.md` and the references it requires. Apply those instructions to the user's task, the target screen or files and the constraints carried forward. Give each stage a concrete output and use it in the next stage. These handoffs run within one Codex session. Use separate agents only when delegation is authorized.

| Decision | Specialist and handoff |
| --- | --- |
| What does the user need to accomplish? | Use `ui-ux-pro-max` for relevant UX, responsive or stack guidance. Run its local search from the installed skill directory. Ground the brief in the actual product, then map entry, action, result and recovery. |
| What does this screen need to say before we draw it? | For public positioning and page copy use `product-marketing` and `copywriting`. For task instructions and interface states use `better-writing`. Bring in `customer-research` for audience evidence, `marketing-psychology` for a specific decision hypothesis, and `cro` when the page has a conversion goal. Follow [Content decisions](references/content-decisions.md) when wording, hierarchy, or an action is in scope. |
| What should it look like? | Choose **one** visual lead. Use `interface-design` for operational product UI, `impeccable:impeccable` for new sites and refinements, `hallmark` for a new site or an explicitly requested Hallmark redesign, or `design-taste-frontend` for a company or marketing site. Use `frontend-design` as a fallback. Carry forward an approved reference or established identity. |
| What visual target will guide the work? | Use `frontend-app-builder` with `imagegen` for a new web experience. Use `imagegen-frontend-web` for section concepts or `imagegen-frontend-mobile` for mobile screen concepts when that output is needed. If the requested deliverable is an editable Figma design, use the installed Figma skills and their prerequisites. |
| How will subsequent screens stay consistent? | Reuse the project's design system. For a substantial new system, capture semantic tokens, type scale, spacing, responsive layout, component variants, states and rationale in its existing design documentation or `DESIGN.md`. Match token names and exact values to the machine-readable source. Use `design-md` when a connected Stitch project supplies the source screens. For a local project, read the actual tokens and use the selected render directly. |
| How should it be built? | Use `build-design` for a supplied visual target, the Figma design-to-code workflow for a Figma source, or continue with `frontend-app-builder` for its selected web concept. Use real controls, content and project components. |
| What needs refinement? | Use Impeccable's `polish` for a focused refinement, `audit` for technical findings, or `critique` when its independent-review process fits the request. For a broad screen review in one session use `better-interface`. Use `interface-review` when the user requests a review of a code change. For a focused defect load the relevant `better-layout`, `better-ui`, `better-typography`, `better-colors`, `better-writing`, `better-accessibility` or `better-motion`. Use `emil-design-eng` for a concrete interaction question and `break` for requested component stress testing. |
| How will we verify it? | For web code use `web-design-guidelines` with its bundled rules. Use `playwright-interactive`, `playwright-cli`, or the available browser for rendered and keyboard checks. For native UI use the target simulator or device when available. |

If a specialist or its tool is unavailable, select an installed equivalent or do its work directly. Record which path supplied the deliverable and which checks remain open. Follow the user's project and permissions when a specialist suggests a different stack, persistent tooling, external accounts or publishing.

## From brief to target

1. Inspect the current surface, references, tokens, components, data and approved copy. Tie product claims, metrics, customer logos and testimonials to supplied evidence. State the primary user, job, device and observable success condition. Identify the constraint that most affects the design, such as a frequent keyboard task or a phone used one-handed.
2. Before drawing or revising a wireframe, compare how competing products handle that same task. Use the current product as the baseline. Record what the comparison changes or confirms about the flow, layout and wording. Carry the evidence and any material gaps into the brief. Follow the [competitor design check](references/competitor-design-check.md).
3. Before wireframing, decide what the visitor should see happen and why. Keep a task still when its existing cues suffice. For feedback or a transition, follow [Motion decisions](references/motion-decisions.md). When the brief calls for animated artwork, inspect a working reference and storyboard the subject, action and readable outcome using [Web animation](references/web-animation.md). Carry the storyboard into the wireframe alongside the copy and controls.
4. Settle the message and next action for each critical state. Give the visual lead the user's question, a source-backed answer, the action that delivers it, and the decision from the comparison. Sketch the journey around those words. Include loading, no results, validation, permissions, success and recovery where they affect completion. For a small change, a single decision in the working notes is enough.
5. For substantial new work without a visual target, develop two or three genuinely different directions. Compare what the user sees or does first in each. Use supplied references first, then seek relevant references if needed. Render the promising directions at a legible size. Choose one within the user's delegated scope or surface the specific brand or workflow decision that needs their input. An existing approved target is sufficient for a focused change.
6. Translate the selected direction into implementation decisions. Record sizes, colors, hierarchy, breakpoints and state behavior with enough precision to reproduce them. For a design request, inspect the resulting renders and deliver the handoff. For a build, create text and controls with semantic components, source individual art assets, and connect the actual interactions. Keep the concept render as the comparison reference.

## Review and verification

- Inspect the rendered surface. Identify what draws attention first, what makes the primary action recognizable, and whether decoration or generic filler competes with the task. Tie critique to a visible element and its effect. Keep deliberate density and established brand choices where they serve the user.
- Read the screen in task order. Can a person tell what is happening, what they can do next, and what will happen when they act? Check the promised destination or state, wrap and truncation at the narrow width, and the source for any consequential claim. Record a behavior hypothesis separately from an observed outcome.
- Compare the target and result at matching sizes. Check composition, wording, alignment, type, spacing, color and state treatments. Inspect the primary device and relevant responsive widths, including a narrow phone for responsive web UI. Use a render or screenshot for claims about appearance.
- On an implementation, exercise the primary journey, an applicable edge or recovery state, and keyboard operation. If the browser blocks a standalone HTML file, serve its folder on loopback and test that URL. Check focus visibility and return, accessible names, contrast, reflow, touch targets and reduced motion where relevant. Run relevant project tests for code changes. For design-only work, identify behavior that still needs a running implementation to verify.
- When motion is in scope, run the interaction with both the default and reduced-motion preferences. Interrupt or reverse it, check focus and verify that the next action is available throughout. For scroll-linked work, scroll quickly in both directions on a narrow viewport. For animated artwork, inspect the opening, middle and final frames as well as playback. Exercise its input and verify the same task with the still or text equivalent.
- Record each consequential finding with its location, evidence, user impact and priority. In build or fix scope, correct observed defects and rerun the affected checks. In review scope, report the finding and a concrete repair.

Lead the handoff with the design, working surface or most consequential finding. Keep a short record of the specialists actually used, what each produced, the viewports and paths exercised, and any open decisions. For broad work, track the user journey, visual fidelity, responsive behavior, accessibility, interaction states, content and token consistency as passed, needs a fix, unverified, or inapplicable. Ground each result in an artifact or observation.
