# Web animation

Use this guide when the chosen message or task calls for artwork that changes over time, from an illustrated explanation to a character responding to input or an object the visitor can inspect in 3D. Once the copy and action are clear, a fast form or a plain reading task can proceed directly to wireframing.

## Before the wireframe

Name what the person should see happen, learn, or control. Inspect a working example or a recording that shows the behavior. For interactions, try the input when possible. Record the source, what you actually observed, and one technique to adapt. Keep the same-task competitor comparison as evidence about the product flow. A creative reference can come from another field.

Sketch the opening, middle and final frames. Identify the actual subject and which part of it changes, what stays in place for orientation, the accompanying words, and the action available in each frame. Specify the trigger and stopping point, including how to pause, replay, step or select when the experience calls for it. Describe a still or text version that communicates the outcome. Use the three frames to place the artwork, copy and controls in the wireframe.

## Choose the specialist by the artwork

| Design need | Route |
| --- | --- |
| Labeled diagrams, illustrated objects, logos or animated lettering | Use `svg-animation` for layers, shapes, strokes and scaling. Native SVG and CSS can handle a simple change. For coordinated playback use `gsap-core` and `gsap-timeline`. Bring in `gsap-plugins` for a particular technique such as DrawSVG, MorphSVG, MotionPath or SplitText. Keep meaningful text readable as a whole. |
| Generative textures, particles or flow fields | Use `algorithmic-art` for a seeded p5.js study and meaningful parameters. Its standalone viewer has its own branding and loads p5.js externally. Carry the selected sketch into the product's visual system and asset-loading model. |
| A character or illustration responds to application state | Use `rive` to map a meaningful input to a pose or transition. With a supplied `.riv` file, use the project's platform runtime and bind the actual states. For new artwork, identify the asset-authoring step before runtime integration. Keep field status, focus and accessible feedback in the interface. |
| Rotation, depth, or picking a part reveals information | Use `threejs-fundamentals` for the scene and camera, `threejs-animation` for clips, pose changes or an exploded view, and `threejs-interaction` for selection and camera input as needed. Provide keyboard or native controls for the same decisions and a labeled still or list if the renderer is unavailable. |

Load the instructions that fit the job. Choose runtime dependencies during the build in the context of the existing project. When a scroll position drives playback, the [motion guide](motion-decisions.md) covers the timeline and scroll checks.

## Examples to study

- **Mechanical Watch.** Drag the first illustration's slider and stop with the face partway off. The parts retain their relationship while the reader controls how far they separate. Use this pattern for inspecting components or evidence. [Interactive essay](https://ciechanow.ski/mechanical-watch/) · [Reader discussion](https://news.ycombinator.com/item?id=48553550)
- **Teddy login.** The character tracks the username and covers its eyes during password entry. Sketch the input and resulting pose together. [Creator's walkthrough](https://rive.app/blog/animated-login-screen-design) · [React recreation](https://github.com/phpeitor/rive-login)
- **Stripe's globe.** An animated arc joins two countries to explain payment reach. Give a moving connection a specific meaning. In a practitioner's adaptation, readers asked what an extra ripple represented. [Engineering breakdown](https://stripe.com/blog/globe) · [Developer discussion](https://www.reddit.com/r/threejs/comments/oydqs6/)
- **Bruno Simon's portfolio.** Driving through the scene is how people discover the work. Inspect the camera controls, map and touch input when spatial exploration is the task. [Portfolio](https://bruno-simon.com/) · [Design award](https://www.cssdesignawards.com/wotm/brunos-portfolio/48599/)

## Verify the running result

Play through once, inspect representative stills at reading size, then interrupt, step back or change the input. Check the phone layout as well as desktop. Verify labels stay legible and the task or primary action is available before playback, while paused and with reduced motion. For data illustrations, verify states, relationships, labels and destinations against the source record. For 3D, exercise touch, keyboard and the fallback. Record what was exercised and which claims would need user observation.

For a seekable SVG, capture the same timeline positions on each device. The SVG skill's optional capture scripts live at its repository root. An existing browser harness can seek the frames and take the screenshots directly. [Upstream capture scripts](https://github.com/iart-ai/web-animation-skills/tree/ed3a045192679b24d32090ee7a983871311ababd/scripts)
