# UI/UX Design Workflow for Codex

Use `$ui-ux-design-workflow` to review a user journey, choose a distinctive first view that serves the visitor, design a wireframe with its rationale, or build from an approved design.

[Workflow diagram](#how-the-workflow-works) · [Animation choices](#when-codex-uses-animation) · [Design and review choices](#design-build-and-review-choices) · [Skills by stage](#skills-by-stage)

## Install in Codex

With Node.js 22.20 or newer, npm and Git installed, run this command in a terminal or ask Codex to run it for you.

```sh
npx --yes --allow-git=root github:wantanwonderland/ui-ux-design-workflow
```

This installs the workflow and 38 specialists for your Codex account across projects.

The `--allow-git=root` option lets npm fetch the named GitHub package for this run. npm 12 disables Git dependencies by default. [npm configuration](https://docs.npmjs.com/cli/v12/using-npm/config/#allow-git)

The installer keeps skills you already have and uses the standard skills CLI to add the missing ones. Each new specialist comes from a specific GitHub commit. To preview all the skill names and sources, append `--list` to the command. [Team skill sources](https://github.com/wantanwonderland/ui-ux-design-workflow/blob/main/team-skills.json)

If the skills registry flags a missing skill or its assessment is unavailable, the installer shows the reports and asks once whether to include those skills. Answer **yes** to install the complete set or **no** to install the rest. In a Codex chat without an interactive terminal, it installs the rest and prints an approval code. After you review the links, ask Codex to rerun the same command with the printed `--approve-review=…` argument. That approval applies to the displayed reports.

On your next turn, type `$ui-ux-design-workflow` to select it. Try it on a concrete task.

> Use $ui-ux-design-workflow to read our signup requirements and trace what happens when a visitor joins today. Design a mobile wireframe and explain the main choices alongside it.

## How the workflow works

Read the requirements to identify the audience, the task and an observable sign of success. In an existing product, follow the routes, components and handlers in the code to see where each action leads and what the user’s role permits. Exercise the current flow when it runs. For a new product, the brief describes the proposed journey.

On a redesign, start with the live first view. Identify something visitors can already recognize and a concrete reason to change it. For a new design, start with the visitor’s situation and the material the project can show. Codex chooses specialists for each decision. Dotted arrows mark optional help.

```mermaid
---
config:
  flowchart:
    nodeSpacing: 24
    rankSpacing: 32
    padding: 12
    wrappingWidth: 220
---
flowchart TD
    accTitle: Skill choices from the brief to the deliverable
    accDescr: Reviews and focused fixes take short paths. New designs compare equivalent competitor screens, consider the visitor’s first impression, select copy skills, then decide whether motion helps. Open directions compare rendered compositions with the current screen before rollout.
    task["<b>Trace the task</b><br/>ui-ux-design-workflow<br/><b>Specific UX or stack question</b><br/>ui-ux-pro-max"]
    task -->|Review| review["<b>Review the live screen</b><br/>Flow and first impression<br/>better-interface<br/>Code diff → interface-review"]
    task -->|New or revised design| compare["<b>Compare the same task</b><br/>ui-ux-design-workflow<br/>Check competitors’ flow, layout and copy"]
    task -->|Fix or approved build| fix["<b>Resume at the open decision</b><br/>For a supplied target<br/>build-design<br/>Fix and retest"]
    compare --> arrival["<b>Take the visitor’s point of view</b><br/>What would they notice first?<br/>Choose evidence they can see"]
    arrival -.->|Audience evidence| pov["customer-research<br/><b>Attention or trust hypothesis</b><br/>marketing-psychology"]
    arrival --> copy["<b>Position an offer</b><br/>product-marketing<br/><b>Write its call to action</b><br/>copywriting<br/><b>In-product instructions</b><br/>better-writing"]
    copy -.->|Defined conversion event| evidence["cro"]
    copy -->|Static feedback is clear| wire
    copy -->|Movement may help| motion["<b>Evaluate movement</b><br/>find-animation-opportunities<br/>Plan feedback or storyboard art"]
    motion --> wire
    wire["<b>Design the key states</b><br/>Open direction? Compare first views<br/>For a dashboard, pick<br/>interface-design"]
    wire -->|Design only| design["<b>Review at first glance</b><br/>better-interface<br/>Show what earns the change"]
    wire -->|Prototype or build| build["<b>Web UI code</b><br/>web-design-guidelines<br/><b>Keyboard and focus</b><br/>better-accessibility"]
```

Before a new or revised wireframe, compare two direct competitors when practical. Look at the same decision in each product. Where does the user start and finish? Where does the action appear, and what do its words promise? For example, if a booking button opens a slot picker, **Choose a time** describes the next step. **Booking confirmed** belongs after the reservation succeeds. Hand over the wireframe with the evidence behind the choices. [Competitor design check](https://github.com/wantanwonderland/ui-ux-design-workflow/blob/main/skills/ui-ux-design-workflow/references/competitor-design-check.md) · [Content decisions](https://github.com/wantanwonderland/ui-ux-design-workflow/blob/main/skills/ui-ux-design-workflow/references/content-decisions.md)

A competitor can show how a page earns attention. The project needs its own answer. For example, a publisher comparing reading apps might see that a competitor leads with a portrait of its author. A local archive might instead lead with a recognizable street photograph from its collection. Both choices can help the visitor decide whether to read on. Use customer evidence when available and label the predicted response. [First impressions and visual direction](https://github.com/wantanwonderland/ui-ux-design-workflow/blob/main/skills/ui-ux-design-workflow/references/first-impressions.md)

### When Codex uses animation

Start with what the user needs to notice, understand or control. A slot picker can show the selected time immediately. If a panel opening needs a visual transition, use `better-motion` with the project’s existing CSS or motion library. When the artwork itself explains something, study a working example and storyboard the opening, middle and final frames with a still equivalent **before wireframing**.

```mermaid
---
config:
  flowchart:
    nodeSpacing: 24
    rankSpacing: 32
    padding: 12
    wrappingWidth: 220
---
flowchart TD
    accTitle: When to keep the interface still and which animation skills to use
    accDescr: Use instant feedback when clear. For UI motion, choose one transition or coordinate several elements. For animated artwork, study an example and storyboard three frames before the wireframe, then choose SVG, generative art, Rive or Three.js. GSAP is an option for web playback that needs it.
    goal["<b>Would motion help the task?</b><br/>find-animation-opportunities"]
    goal -->|Already clear| still["<b>Keep it still</b><br/>Use text or instant feedback"]
    goal -->|Show a state change| ui["<b>One transition</b><br/>better-motion<br/><b>Elements move together</b><br/>choreograph<br/><b>Fine-tune an interaction</b><br/>emil-design-eng"]
    goal -->|Artwork is part of the task| story["<b>Before the wireframe</b><br/>Study a working example<br/>Sketch three frames and a still"]
    story -->|2D artwork| two["<b>Illustrated shapes</b><br/>svg-animation<br/><b>Generative patterns</b><br/>algorithmic-art<br/><b>Character reacts to input</b><br/>rive"]
    story -->|Explore in 3D| three["<b>Scene and camera</b><br/>threejs-fundamentals<br/><b>Moving parts or clips</b><br/>threejs-animation<br/><b>Picking or camera controls</b><br/>threejs-interaction"]
    ui -.->|Overlap or reverse a web sequence| playback
    two -.->|Coordinate SVG playback| playback
    playback["<b>Animate with GSAP</b><br/>gsap-core<br/><b>Sequence or reverse</b><br/>gsap-timeline"]
    playback -.->|Scroll controls progress| scroll["gsap-scrolltrigger"]
    playback -.->|Effect such as path morphing| plugin["gsap-plugins"]
```

Carry the trigger, controls and reduced-motion behavior into the wireframe. Choose a runtime during the build. For example, a labeled SVG can use `svg-animation` on its own. Add `gsap-core` and `gsap-timeline` when several parts need coordinated playback, and `gsap-scrolltrigger` if the reader’s scroll position sets progress. Check interruption, reversal and access to the same information with reduced motion. [Motion decisions](https://github.com/wantanwonderland/ui-ux-design-workflow/blob/main/skills/ui-ux-design-workflow/references/motion-decisions.md) · [Web animation](https://github.com/wantanwonderland/ui-ux-design-workflow/blob/main/skills/ui-ux-design-workflow/references/web-animation.md)

### Design, build and review choices

Choose one visual lead for the surface. A preference such as “show the product” chooses a subject and leaves room to explore the composition. Use a supplied or approved visual target directly. An asterisk (\*) marks a skill supplied by the Codex setup or a connected plugin.

```mermaid
---
config:
  flowchart:
    nodeSpacing: 24
    rankSpacing: 32
    padding: 12
    wrappingWidth: 220
---
flowchart TD
    accTitle: Design, implementation and verification skill choices
    accDescr: Choose a visual lead or an approved target. Open visual directions compare two or three renders and production where available. Keep the stronger composition or revise and render again. Review the first view and running journey, then choose a focused specialist.
    start["<b>What does the wireframe or build need?</b>"]
    start -->|Choose one visual lead| lead["<b>Operational UI</b><br/>interface-design<br/><b>New website</b><br/>hallmark or<br/>design-taste-frontend<br/><b>Design or refinement</b><br/>impeccable*<br/><b>Fallback</b><br/>frontend-design*"]
    start -->|Need a visual reference| concept["<b>New web concept</b><br/>frontend-app-builder<br/>with imagegen*<br/><b>Website section</b><br/>imagegen-frontend-web<br/><b>Mobile screen</b><br/>imagegen-frontend-mobile"]
    start -->|Use a design source| target["<b>Implement an approved target</b><br/>build-design<br/><b>Editable Figma frames</b><br/>figma-use*<br/>+ figma-generate-design*<br/><b>Build from Figma</b><br/>figma-design-to-code*<br/><b>Stitch design tokens</b><br/>design-md"]
    lead --> options["<b>Open visual direction</b><br/>Compare 2–3 compositions<br/>Same content and action<br/>Include the current screen"]
    concept --> options
    options --> check
    target --> check
    check["<b>Inspect the first view</b><br/>better-interface<br/><b>Test the journey</b><br/>playwright-cli*<br/>or playwright-interactive*"]
    check -->|Visual finding| visual["<b>Grouping and reflow</b><br/>better-layout<br/><b>Text scale and wrapping</b><br/>better-typography<br/><b>Color roles and contrast</b><br/>better-colors"]
    check -->|Component finding| component["<b>Surfaces and icons</b><br/>better-ui<br/><b>Keyboard and focus</b><br/>better-accessibility<br/><b>Stress-test component states</b><br/>break"]
    check -->|Code review| code["<b>Web UI guidelines</b><br/>web-design-guidelines<br/><b>Regressions in a change</b><br/>interface-review"]
```

Before extending a redesign, view the proposed screen beside production at the same desktop and phone widths. What would someone recognize with the logo covered? Can they see the next action? If the proposal loses a useful cue or looks better only because its sample content is richer, revise and render it again or keep the stronger current screen. Hand over the selected view with the reason. For a prototype or build, also exercise the primary journey and a recovery state with keyboard or touch. A design review can predict a response. What customers remember or prefer takes observation.

## Updates

To update a CLI-managed workflow, run the following command.

```sh
npx skills update ui-ux-design-workflow -g
```

Run the team installation command again after an interrupted install or when new specialists join the list. It reports which skills are still missing if a source fails. Existing specialist versions stay in place on a repeat install. [Skills CLI commands](https://github.com/vercel-labs/skills/blob/main/docs/commands.md)

## Install the workflow alone

If you prefer to choose your own specialists, use the standard single-skill install.

```sh
npx skills add wantanwonderland/ui-ux-design-workflow --skill ui-ux-design-workflow -a codex -g -y
```

For a workflow-only setup without Node.js, paste this into a Codex chat.

> Use $skill-installer to install the skill from https://github.com/wantanwonderland/ui-ux-design-workflow/tree/main/skills/ui-ux-design-workflow for my Codex account.

## Skills by stage

The team installation includes the coordinating workflow and 38 specialists. Codex selects the skills that fit the decision at hand and can perform a step directly if a specialist is unavailable. Each specialist name links to the instructions at the revision used by the installer. [Installer manifest](https://github.com/wantanwonderland/ui-ux-design-workflow/blob/main/team-skills.json)

### Discovery and copy

| Skill | When the workflow uses it |
| --- | --- |
| [ui-ux-design-workflow](https://github.com/wantanwonderland/ui-ux-design-workflow/blob/main/skills/ui-ux-design-workflow/SKILL.md) | Trace the task, compare competitor and current screens, and select a first view grounded in the visitor’s situation. |
| [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/ad81b313fe9708039bde40a286605540bab736e9/.claude/skills/ui-ux-pro-max/SKILL.md) | Resolve a specific UX, responsive layout or implementation question once the product and audience are clear. |
| [customer-research](https://github.com/coreyhaines31/marketingskills/blob/b985a4d730746020a35e0cc5b40b41ce09b296d4/skills/customer-research/SKILL.md) | Use interviews, support conversations or surveys to learn what brought someone to the screen, what they question and how they describe it. |
| [product-marketing](https://github.com/coreyhaines31/marketingskills/blob/b985a4d730746020a35e0cc5b40b41ce09b296d4/skills/product-marketing/SKILL.md) | Define who an offer is for and what evidence supports its promise. |
| [copywriting](https://github.com/coreyhaines31/marketingskills/blob/b985a4d730746020a35e0cc5b40b41ce09b296d4/skills/copywriting/SKILL.md) | Write the headline, offer and call to action for a marketing page. |
| [better-writing](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/better-writing/SKILL.md) | Write labels, instructions, empty states and errors that tell people what they can do next. |
| [marketing-psychology](https://github.com/coreyhaines31/marketingskills/blob/b985a4d730746020a35e0cc5b40b41ce09b296d4/skills/marketing-psychology/SKILL.md) | Explain what might attract attention, earn trust or cause hesitation at a specific choice, then identify a way to test that interpretation. |
| [cro](https://github.com/coreyhaines31/marketingskills/blob/b985a4d730746020a35e0cc5b40b41ce09b296d4/skills/cro/SKILL.md) | Evaluate friction around a defined conversion, such as submitting a signup form. |

### Interaction and animation

| Skill | When the workflow uses it |
| --- | --- |
| [find-animation-opportunities](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/find-animation-opportunities/SKILL.md) | Identify moments where movement could help someone notice a change or understand a result. |
| [better-motion](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/better-motion/SKILL.md) | Specify a single transition, including its timing, interruption and reduced-motion behavior. |
| [choreograph](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/choreograph/SKILL.md) | Coordinate several elements responding to one event, including their order and overlap. |
| [emil-design-eng](https://github.com/emilkowalski/skills/blob/f2a50de0df80919bea4a498af1c7d2b38bce5ebf/skills/emil-design-eng/SKILL.md) | Refine how a component responds to input, such as the origin of a popover or the timing of a tooltip. |
| [svg-animation](https://github.com/iart-ai/web-animation-skills/blob/ed3a045192679b24d32090ee7a983871311ababd/skills/svg-animation/SKILL.md) | Animate the parts of an illustration, logo or diagram using scalable vector shapes and paths. |
| [algorithmic-art](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/algorithmic-art/SKILL.md) | Create a repeatable generative study, such as a particle field or a texture. |
| [rive](https://github.com/rive-app/skills/blob/5f2a8e20c43bb63f470d4cabe259f20eee818f57/skills/rive/SKILL.md) | Map application inputs or states to a character pose or an interactive illustration. |
| [threejs-fundamentals](https://github.com/CloudAI-X/threejs-skills/blob/0e181866f095b5f06d005133876e926515390d95/skills/threejs-fundamentals/SKILL.md) | Set up the scene, camera and renderer for an experience that benefits from depth. |
| [threejs-animation](https://github.com/CloudAI-X/threejs-skills/blob/0e181866f095b5f06d005133876e926515390d95/skills/threejs-animation/SKILL.md) | Animate object parts or play and blend clips in a 3D scene. |
| [threejs-interaction](https://github.com/CloudAI-X/threejs-skills/blob/0e181866f095b5f06d005133876e926515390d95/skills/threejs-interaction/SKILL.md) | Let people select parts, rotate the camera or otherwise inspect a 3D object. |
| [gsap-core](https://github.com/greensock/gsap-skills/blob/aed9cfd3277740755f6bfc1155c7aa645403b760/skills/gsap-core/SKILL.md) | Animate properties with GSAP when the project calls for that library. |
| [gsap-timeline](https://github.com/greensock/gsap-skills/blob/aed9cfd3277740755f6bfc1155c7aa645403b760/skills/gsap-timeline/SKILL.md) | Sequence, overlap or reverse several animations with coordinated playback. |
| [gsap-scrolltrigger](https://github.com/greensock/gsap-skills/blob/aed9cfd3277740755f6bfc1155c7aa645403b760/skills/gsap-scrolltrigger/SKILL.md) | Bind playback to scroll position when the reader should control progress. |
| [gsap-plugins](https://github.com/greensock/gsap-skills/blob/aed9cfd3277740755f6bfc1155c7aa645403b760/skills/gsap-plugins/SKILL.md) | Use a specific effect such as drawing a stroke, morphing a shape or following a path. |

### Visual direction, wireframing and implementation

| Skill | When the workflow uses it |
| --- | --- |
| [interface-design](https://github.com/Dammyjay93/interface-design/blob/2f9be3206855bcb2d1d0af262c8bae25cba6658d/.claude/skills/interface-design/SKILL.md) | Set hierarchy and visual direction for operational screens such as dashboards, settings and admin tools. |
| [hallmark](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/SKILL.md) | Explore an original visual direction for a new website or page. |
| [design-taste-frontend](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/SKILL.md) | Direct a company website’s composition, imagery and presentation of the product. |
| [frontend-app-builder](https://github.com/openai/plugins/blob/981b02c0c44058b595f3b4180002c3ae3c806d40/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md) | Establish a visual target for a new frontend and carry the selected concept into implementation. |
| [imagegen-frontend-web](https://github.com/Leonxlnx/imagegen-skills/blob/beb16b0d0f4dae9a6f5cb04ea41e97b93a54ab8e/skills/imagegen-frontend-web/SKILL.md) | Create section-by-section visual references for a website. |
| [imagegen-frontend-mobile](https://github.com/Leonxlnx/imagegen-skills/blob/beb16b0d0f4dae9a6f5cb04ea41e97b93a54ab8e/skills/imagegen-frontend-mobile/SKILL.md) | Explore mobile screen concepts and visual continuity across a flow. |
| [build-design](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/build-design/SKILL.md) | Implement a supplied Figma frame or reference image with the project’s components and tokens. |
| [design-md](https://github.com/google-labs-code/stitch-skills/blob/7a82e1be1659aa5c1f3d99fdb5b4b34f4664e71a/plugins/stitch-utilities/skills/design-md/SKILL.md) | Derive semantic design tokens and component guidance from screens in a connected Stitch project. |

### Verification and refinement

| Skill | When the workflow uses it |
| --- | --- |
| [better-interface](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/better-interface/SKILL.md) | Review a screen or flow across disciplines and rank the findings. |
| [better-layout](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/better-layout/SKILL.md) | Check grouping, alignment, reading order and how content reflows at different widths. |
| [better-typography](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/better-typography/SKILL.md) | Check type scale, line spacing, wrapping and truncation. |
| [better-colors](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/better-colors/SKILL.md) | Check semantic color roles and measure contrast. |
| [better-ui](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/better-ui/SKILL.md) | Polish surfaces, icon alignment and control states. |
| [better-accessibility](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/better-accessibility/SKILL.md) | Check keyboard access, focus, accessible names and feedback from forms. |
| [web-design-guidelines](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines/SKILL.md) | Review web UI code against the Web Interface Guidelines. |
| [interface-review](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/interface-review/SKILL.md) | Find interface regressions introduced by a branch, pull request or uncommitted change. |
| [break](https://github.com/jakubkrehel/skills/blob/0a657eaee0c43cbc6ec32ccb92abe9a946c972a6/skills/break/SKILL.md) | Stress-test a component with the states and content that can reach it. |

### Additional skills available in some Codex setups

These skills come from the user’s Codex installation or connected plugins. The workflow can use them when the task calls for them.

| Available skill | When the workflow uses it |
| --- | --- |
| `impeccable` | Lead visual design for a new site or critique and refine an existing interface. |
| `frontend-design` | Supply visual direction for a web interface when another lead is unavailable. |
| `imagegen` | Generate a raster concept or visual reference for a proposed design. |
| Figma’s `figma-use`, `figma-generate-design` and `figma-design-to-code` | Create editable frames in a connected Figma file or implement a supplied frame in code. |
| `playwright-cli` or `playwright-interactive` | Exercise browser journeys and inspect rendered states. The project’s own browser tests or a native device can also supply evidence. |
