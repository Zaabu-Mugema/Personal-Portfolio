# Zaabu Kyabayinze | Interactive portfolio

A React and TypeScript portfolio featuring a real-time Three.js computer and six projects spanning web development and security.

## Run locally

Use Node.js 22.12+ or a newer supported LTS release.

```sh
npm ci
npm run dev
```

Run `npm run build` to check types and create a static site in `dist/`. Run `npm run preview` to serve that build.

## Deployment

Each push to `main` runs the [Pages workflow](https://github.com/Zaabu-Mugema/Personal-Portfolio/actions/workflows/pages.yml). It installs locked dependencies, checks TypeScript, builds the site and publishes `dist/` to the [live portfolio](https://zaabu-mugema.github.io/Personal-Portfolio/). A failed build leaves the previous deployment live. To redeploy the current version manually, select **Run workflow** on `main`.

## Explore the scene

Drag horizontally or vertically to turn the computer. Focus it and use the arrow keys for keyboard control. Click, tap or press Enter on the computer to focus its terminal. Type about, skills, projects, contact or home and press Enter to navigate. The buttons beneath the prompt also work on touchscreens. Use help for guidance, clear to dismiss feedback, and Up or Down to recall recent commands. Commands are handled locally and only predefined actions are available. Change screen cycles through terminal, code, heart and smile displays. The pause control stops the idle motion. The initial setting follows the browser’s reduced motion preference.

## Implementation

- `src/computer.ts` builds the shell, keyboard and mouse from rounded geometry. A canvas texture draws the CRT scan lines and blinking face. IntersectionObserver stops rendering offscreen.
- `src/main.tsx` contains the project list, navigation, scene controls and contact form. The 3D module loads independently. A CSS fallback keeps the face interactive without WebGL.
- `src/site.css` defines the responsive layout. Space Grotesk is served locally.
- The contact form uses FormSubmit. Confirm the recipient and test delivery when deploying to a new domain.
- The Sentinel screenshot comes from [the dashboard repository](https://github.com/Zaabu-Mugema/AI-Powerred-SOC-dashboard/blob/HEAD/docs/overview.png).

## Smoke test

Check the mobile menu and section anchors, all six project links, keyboard controls, reduced motion, and resizing after rotating the model. Verify form validation without sending real messages during local testing.
