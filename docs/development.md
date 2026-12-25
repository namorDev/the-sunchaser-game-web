# Development and deployment plan

Status: Local scaffold and deployment workflow implemented. GitHub Pages setup is pending.

## Local workflow

1. Select a supported Node.js LTS release compatible with the chosen Vite release; record it in a version file and CI.
2. Scaffold Phaser, TypeScript in strict mode, and Vite. Commit `package.json` and `package-lock.json`.
3. Provide `npm run dev` for development, `npm run typecheck` for TypeScript validation, `npm test` for unit tests, `npm run build` for the production `dist/`, and `npm run preview` for inspecting that build.
4. Use `npm ci` for reproducible clean installs. Serve builds over HTTP rather than opening `index.html` through `file://`.

## GitHub Pages

Configure repository Settings → Pages → Source as GitHub Actions. Implementation must add a workflow using the official Pages configure, artifact upload, and deploy actions.

On pull requests, install dependencies, typecheck, test, and build without publishing. On pushes to the default branch, run the same checks and publish `dist/` after they pass. Permit manual deployment through `workflow_dispatch`. Determine the actual default branch during setup.

Give the build job read access to repository contents. Give only the deployment job `pages: write` and `id-token: write`, use the `github-pages` environment, and serialize deployments with a Pages concurrency group. Respect any configured environment protection rules.

Configure Vite's `base` for the published URL: `/the-sunchaser-game-web/` for the expected repository project site, or `/` for a root site or custom domain. Prefer deriving the repository name in CI so forks and renames do not silently break assets. Upload the built `dist/` directory, not source files or dependencies.

## Release acceptance

- Typecheck, rule tests, and production build pass.
- Browser smoke tests serve the production build at the repository prefix and detect failed asset requests.
- The published HTTPS URL loads directly and after refresh, including images and audio.
- Start, move, dash, pause/resume, sleep/retry, and picnic completion work.
- Tab switching freezes gameplay and resume does not jump simulation time.
- Audio starts after interaction; mute, focus, and resizing behave correctly.

The Pages workflow is in the repository. Follow the README to enable GitHub Pages and verify the first deployment.

Reference: [Vite deployment guide](https://vite.dev/guide/static-deploy).
