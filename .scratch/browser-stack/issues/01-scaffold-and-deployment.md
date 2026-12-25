# Scaffold the browser game and GitHub Pages delivery

Status: open
Type: task

## Scope

Implement [ADR 0001](../../../docs/adr/0001-browser-stack.md) and the [development plan](../../../docs/development.md): choose and lock compatible dependencies and Node.js, scaffold Phaser with strict TypeScript and Vite, add the documented scripts, and configure checks and Pages deployment.

## Acceptance criteria

- Clean install, typecheck, tests, and production build succeed.
- A minimal game scene and bundled asset load under the repository prefix.
- Pull requests validate without publishing; default-branch builds can deploy `dist/` through GitHub Pages Actions.
- README commands are updated to describe actual working behavior.

## Comments

2026-12-23: Planned after the documentation update; implementation has not started.
