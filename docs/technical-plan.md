# Technical plan

Status: Planned; no application code exists yet.

The stack is defined in [ADR 0001](adr/0001-browser-stack.md). Gameplay follows [Idea.md](../Idea.md) and [CONTEXT.md](../CONTEXT.md).

## Application structure

Use `src/main.ts` for browser startup, `src/game/scenes/` for loading, play, and result presentation, `src/game/systems/` for gameplay rules, and `src/game/data/` for level geometry, cloud paths, and tuning values. Keep the page shell and styles small. Store deployable images and audio in `public/assets/` or import them through Vite.

Phaser owns rendering, scene lifecycle, input, audio, and basic collision. Keep meter arithmetic, shade membership, cooldowns, and cloud-path calculations in TypeScript functions independent of rendering so they can be tested directly. Prefer simple geometric shade regions and a configurable level definition over a custom lighting engine. Use the same geometry for visible shade and gameplay detection.

## Simulation and state

Model loading, ready, playing, paused, asleep, and complete states explicitly. Use a fixed simulation step with bounded catch-up; discard elapsed time accumulated while hidden or paused. Cloud motion and all gameplay timers use simulation time. Retry restores initial positions, full sunshine, dash readiness, and the cloud pattern without duplicating listeners or scene objects.

Resolve movement and collisions, sample shade, update the meter, then evaluate the outcome. The picnic succeeds only while Sol is awake; reaching zero sunshine on the same simulation step fails. Document this boundary behavior in tests.

## Browser experience

- Target current desktop Chrome, Firefox, Safari, and Edge with keyboard controls. Document exact tested versions during implementation.
- Use a consistent logical game size with aspect-preserving scaling. Resize without changing world coordinates or simulation speed.
- Provide a visible start control that activates audio through a user gesture, plus mute and pause controls. Game feedback must remain understandable with audio muted.
- Pause on focus loss or tab hiding, clear held inputs, and require deliberate resume. Freeze audio appropriately and avoid large time jumps on return.
- Explain movement and dash controls before play. Prevent browser scrolling only for game keys while the game has focus.
- Keep start, retry, mute, and resume controls keyboard accessible with visible focus. Show understandable loading and asset failure feedback.

## Static hosting constraints

Use one entry page and in-game state transitions. All asset requests must honor Vite's configured base path, including Phaser loader URLs. Avoid root-relative `/assets/...` URLs; prefix public asset paths with `import.meta.env.BASE_URL` or use Vite-managed imports.

The project site defaults to `/the-sunchaser-game-web/`; derive the actual prefix from the deployment repository name where practical. Root sites and custom domains need `/`. No server routes or special response headers are assumed. Do not include credentials in the bundle.

## Verification

Use Vitest for meaningful rule tests covering meter clamping and rates, overlapping shade, cooldowns, predictable clouds, pause, retry reset, and outcome boundaries. Use Playwright for loading, starting, moving, pausing, retrying, and production asset loading under the repository prefix. Complete a manual browser pass for audio activation, keyboard focus, resize, and the full walk. Type checking must run separately because a Vite build alone does not validate TypeScript types.
