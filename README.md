# UI/UX Design Workflow for Codex

Use this skill to design or review a site, app or feature. It reads your requirements and traces the relevant journey in the existing code. For a new project, it starts from your brief. It compares how competitors serve the same audience and task, then uses that evidence to shape the copy, layout and any animation. For a substantial design, you get the wireframe with a short explanation of the choices.

## Install in Codex

With Node.js 22.20 or newer, npm and Git installed, run this command in a terminal or ask Codex to run it for you.

```sh
npx --yes --allow-git=root github:wantanwonderland/ui-ux-design-workflow
```

This installs the workflow and 38 specialists for your Codex account across projects. They cover interface design, accessibility, customer research, marketing copy and web animation. The workflow selects specialists for the task. For example, it uses animation when movement helps someone understand the subject or complete an action.

The `--allow-git=root` option lets npm fetch the named GitHub package for this run. npm 12 disables Git dependencies by default. [npm configuration](https://docs.npmjs.com/cli/v12/using-npm/config/#allow-git)

The installer keeps skills you already have and uses the standard skills CLI to add the missing ones. Each new specialist comes from a specific GitHub commit. To preview all the skill names and sources, append `--list` to the command. [Team skill sources](team-skills.json)

If the skills registry flags a missing skill or its assessment is unavailable, the installer shows the reports and asks once whether to include those skills. Answer **yes** to install the complete set or **no** to install the rest. In a Codex chat without an interactive terminal, it installs the rest and prints an approval code. After you review the links, ask Codex to rerun the same command with the printed `--approve-review=…` argument. That approval applies to the displayed reports.

On your next turn, type `$ui-ux-design-workflow` to select it. Try it on a concrete task.

> Use $ui-ux-design-workflow to read our signup requirements and trace what happens when a visitor joins today. Design a mobile wireframe and explain the main choices alongside it.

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

## What comes with the skill

The workflow itself includes guides to competitor design, content, motion and web animation. It can carry out a stage directly when a specialist is unavailable. Integrations such as Figma use the connections you enable in Codex. [Workflow and guides](https://github.com/wantanwonderland/ui-ux-design-workflow/blob/main/skills/ui-ux-design-workflow/SKILL.md)
