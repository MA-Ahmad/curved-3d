# Curved 3D

A skill for coding agents that adds a "3D" button to your website. Press it and the page stands up as a tall curved sheet you can scroll, with cards, buttons and pictures raised off it. Press Esc and your page is back, exactly as it was.

![A portfolio in the curved view: the page runs down a curved sheet in a dark room, with lines from the section "Work" to each job](assets/midnight.webp)

## Install

```sh
npx skills add MA-Ahmad/curved-3d
```

It works with any agent that reads skills: Cursor, Codex (ChatGPT), Gemini CLI, GitHub Copilot and others. The command finds the ones you use. Add `-g` to have it in every project.

Without the command: copy `skills/curved-3d` into `.agents/skills/` in your project. An agent that doesn't know skills can do it too: tell it to read `SKILL.md` in that folder and follow it.

## Use

Open your website's project in your agent and ask:

```text
Add the curved 3D button to my site
```

The agent copies the kit into your project, adds one line to your root layout, opens the result in Chrome at desktop and phone size, and tunes what doesn't look right. To take it out again: "Remove the curved 3D button".

![The same page flat and in the curved view](assets/before-after.webp)

## What you get

- **Your real page.** It is read live, so links, menus, carousels and animations go on working on the sheet. Nothing to rebuild and nothing to describe.
- **3 KB for every visitor.** The rest, 252 KB with three.js in it, is fetched when someone reaches for the button.
- **Nothing sent anywhere.** The page is read and drawn in the visitor's own browser.
- **Your site untouched.** The view is a layer on top, and closing it leaves nothing behind.

## Where it works

| | Tried |
|---|---|
| Frameworks | Next.js (App and Pages Router), Vite with React, TanStack Start, Astro, plain HTML |
| Described, not tried yet | SvelteKit, Vue, Nuxt |
| Browsers | Chrome 159, Firefox 162, WebKitGTK 2.52 (Safari's engine) |

Animations are smoothest in Chrome 159 and later, where the browser draws moving parts itself. Elsewhere they are repainted within a budget per frame. Without WebGL the page simply stays flat.

## Limits

- Pictures on other domains can only be painted when their server allows it.
- Maps, chats and booking forms from other sites are shown as they are, above the sheet.
- A very busy page can be slower on an old computer.

## Without an agent

Copy the files in `skills/curved-3d/kit` to your site and call:

```js
import { curved3d } from './curved-3d.js';
curved3d({ button: true });
```

[Setups per framework](skills/curved-3d/references/setups.md) and [all settings](skills/curved-3d/references/settings.md).

## Working on the engine

The source is in `engine/` (TypeScript, three.js, Vite). Building it writes the kit in `skills/curved-3d/kit`.

```sh
cd engine
pnpm install
pnpm build
pnpm exec playwright install chromium
pnpm test
```

## Licence

MIT. The kit includes [three.js](https://github.com/mrdoob/three.js), MIT, © three.js authors.
