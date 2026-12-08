# Motion decisions

Start with the chosen message and action. What did the person do, what changes, and what might they lose track of? Motion can connect a control to a surface it opens, show that an action took effect, or explain a relationship in a visual story. Consider how often people repeat the action. Describe frequency as an assumption if the product has no usage evidence.

Use `find-animation-opportunities` when deciding which moments in a flow merit movement. Give it the real task and the before and after states. For each candidate, record the user benefit or a short reason to keep it still. A clear label, visible selection or instant response is often sufficient. When the deliverable is artwork people watch or operate, use the [web animation storyboard and specialist guide](web-animation.md).

## Choose the treatment

| Design need | Specialist and implementation |
| --- | --- |
| One interaction, such as opening a detail panel | Use `better-motion` to specify the transition. Reuse the project's CSS, platform animation or existing motion library. |
| Several elements respond to one event | Use `choreograph` to decide which element leads, what moves together and which elements stay still. Start with the tools already in the project. |
| A web sequence needs a controllable timeline | Use `gsap-core` with `gsap-timeline` when the sequence needs coordinated playback, overlap or reversal that warrants GSAP. Add `gsap-scrolltrigger` when the reader's scroll position deliberately drives that sequence. Choose any new app dependency within the scope of the build. |

## Hand off and verify

Pass the trigger, start and end states, moving elements, timing or scroll range, easing, and response to reversal or interruption to the prototype or build. Describe what someone sees with reduced motion, including how they can identify the resulting state. For design-only work, annotate the frames and identify what needs a running prototype.

Keep essential copy, focus and controls available as soon as the state allows the user to act. Build scroll stories around readable content in document order so a quick scroll, an anchor jump or a reduced-motion preference still leads to the same information and action. Test the transition at normal speed, under interruption and with reduced motion enabled. Check cleanup when the relevant view or preference changes.
