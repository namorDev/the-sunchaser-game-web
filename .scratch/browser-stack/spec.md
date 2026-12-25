# Browser stack adoption

Status: planned

## Goal

Build The Sunchaser as a browser game published on GitHub Pages using Phaser, TypeScript, and Vite. Complete documentation before application implementation.

## Decisions

[ADR 0001](../../docs/adr/0001-browser-stack.md) replaces the original Godot choice. [Idea.md](../../Idea.md) retains the gameplay scope. [Technical plan](../../docs/technical-plan.md) and [development plan](../../docs/development.md) define browser and hosting requirements.

## Acceptance criteria

- Documentation consistently identifies the browser stack and GitHub Pages target.
- Planned commands are distinguished from available functionality.
- A future implementation produces a playable static build with base-aware assets and no backend dependency.
- Production checks cover the repository URL prefix and browser lifecycle behavior.

## Implementation order

See the [implementation plan](implementation-plan.md) for the minimum working milestone and verification steps.

1. [Scaffold and deployment](issues/01-scaffold-and-deployment.md).
2. [First playable](issues/02-first-playable.md).

## Comments

2026-12-23: Documentation updated first at the user's request. Application code and deployment remain planned.
