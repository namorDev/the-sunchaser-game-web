# The Sunchaser

A cheerful single-player 2D browser game: guide Sol through shifting sunlight to a park picnic before she falls asleep.

The selected stack is **Phaser + TypeScript + Vite**, with static hosting on **GitHub Pages**. The browser scaffold loads a placeholder sprite for Sol and displays it when you select Start.

## Project documents

- [Game concept and first playable scope](Idea.md)
- [Domain vocabulary and rules](CONTEXT.md)
- [Stack decision and tradeoffs](docs/adr/0001-browser-stack.md)
- [Technical architecture and browser requirements](docs/technical-plan.md)
- [Development and GitHub Pages deployment plan](docs/development.md)
- [Implementation spec and tickets](.scratch/browser-stack/spec.md)

## Local development

Use Node.js 24.21.0 and npm 11.19.0. If you use nvm, run `nvm install` and `nvm use` from the repository root.

```bash
npm ci
npm run dev
```

Open the URL Vite prints, including the repository prefix. To check the production build, run:

```bash
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

To inspect `dist/` manually, run `npm run preview` and visit `http://localhost:4173/the-sunchaser-game-web/`.

## GitHub Pages setup

1. Create the GitHub repository and push the project to the branch you want as the default. Confirm the default branch in repository settings.
2. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
3. In **Actions → Browser checks and GitHub Pages**, choose **Run workflow**, select the default branch, and run it. Subsequent default-branch pushes deploy automatically. Pull requests run checks.
4. Open the URL shown in the deployment job and select **Start** to verify that Sol appears.

The build derives the project URL prefix from the repository name. For a site hosted at the root of a custom domain, set the `PAGES_BASE_PATH` Actions repository variable to `/`.
