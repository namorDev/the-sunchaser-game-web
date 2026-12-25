# ADR 0001: Browser game with Phaser, TypeScript, and Vite

Status: Accepted
Date: 2026-12-23

## Context

The Sunchaser is a small single-player 2D game with sprite movement, fixed and moving shade, audio, and a sunshine meter. It must run inside a browser and be published through GitHub Pages. The original concept named Godot; there is no existing game implementation to migrate.

## Decision

Use Phaser for the game framework, TypeScript for game code, Vite for development and static production builds, and npm for dependency management. Publish `dist/` with the official GitHub Pages Actions workflow. Use plain HTML/CSS for the page shell; a separate UI framework is unnecessary for this scope.

The game runs entirely on the client. It needs no backend, accounts, database, server rendering, or runtime secrets. Bundle dependencies and assets into the deployment rather than relying on runtime CDN scripts.

Choose compatible maintained package versions and a supported Node.js LTS release when scaffolding. Record exact versions in package metadata, the lockfile, and CI configuration; this decision does not claim unverified version compatibility.

## Rationale and alternatives

Phaser supplies game-oriented scenes, sprites, input, audio, and collision support, reducing the custom engine work needed for this 2D game. TypeScript makes gameplay data and state explicit. Vite supplies a direct local development and static build workflow.

Godot web export can support browser games, but its editor and export toolchain add an extra layer for a project whose only requested delivery target is the web. A custom Canvas engine would require implementing more basic game systems. A general UI framework does not replace those systems and adds little for the first playable.

## Consequences

- Browser loading, audio activation, focus changes, resizing, and asset URLs are explicit implementation requirements.
- GitHub Pages serves built static files; all simulation runs locally in the browser.
- Project-site deployment must work below a repository URL prefix.
- Native packaging, backend services, and mobile controls are outside the initial scope.
- This decision supersedes the original Godot reference in `Idea.md`.

## Sources

- [Phaser documentation](https://phaser.io/oss/docs): browser game framework and TypeScript support.
- [Vite static deployment guide](https://vite.dev/guide/static-deploy): build output, base paths, and GitHub Pages Actions deployment.
