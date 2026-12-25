# Minimal working version of The Sunchaser

The first working milestone is a short, replayable walk from home to the picnic. Build one fork in the path to test the central choice before spending time on a longer neighborhood. The full first playable still targets 3–5 minutes.

Follow the [technical plan](../../docs/technical-plan.md) and [development plan](../../docs/development.md). The steps below break down the two open tickets in execution order.

## 1. Boot the browser game · [Ticket 01](issues/01-scaffold-and-deployment.md)

- Lock Node LTS and npm dependencies. Set up Phaser, strict TypeScript, Vite, Vitest and Playwright. Document the working scripts in the README.
- In `src/main.ts`, mount a scalable game view with loading, asset error and ready states. Load a local sprite and display it after Start.
- Configure pull request checks and the GitHub Pages workflow. Serve the production build under `/the-sunchaser-game-web/` locally and check for failed requests.

**Pass when** a clean checkout passes `npm ci`, typecheck, tests and build, and Playwright can start the production scene under the repository prefix.

## 2. Build one crossing · [Ticket 02](issues/02-first-playable.md)

Use simple shapes and a placeholder Sol with visible pink boots. Keep these proposed defaults in `src/game/data/` so playtesting can change them.

- Place home on the left and the picnic on the right. A hedge separates a direct path under fixed shade from a longer sunny path. Show both entrances and the picnic before the player chooses.
- In the play scene, use arrows or WASD for normalized movement and Space for a directional dash. Try 100 world units per second, a 0.15 second dash at triple speed and a 2 second cooldown. Apply collisions throughout the dash. Show dash readiness.
- Start with a 600-unit shaded crossing. At walking speed that takes 6 seconds and uses 40% of a full meter. Give the player a sunny place to wait before entering.
- In `src/game/systems/`, advance gameplay at 60 fixed steps per second with bounded catch-up. After collision resolution, sample Sol's feet against the same regions used to draw shade. Drain a full meter in 15 seconds or refill in 5. Clamp the result. Dash adds no cost and tiredness never slows Sol.

**Pass when** both paths are traversable, diagonal movement gives no speed advantage, and Sol cannot dash through the hedge. Use Vitest to check meter rates, limits and cooldowns.

## 3. Close the loop · Minimum working milestone

- Move one visible cloud shadow across the fork on a repeating path driven by simulation time. Keep its approach visible. Combine shade regions with a single membership check.
- After the meter update, enter sleep at zero. Otherwise, entering the picnic completes the walk. Stop simulation on either result. Show a nap and Retry after sleep, and a seated Sol at the picnic on success.
- Retry reconstructs initial walk state, including cloud phase, position, meter, input and dash readiness. Reuse the same scene setup without accumulating listeners.
- Pause on Escape, blur or hidden tab. Clear held keys, freeze all timers and discard elapsed time before explicit resume.

**Pass when** a tester can start, wait in shade until sleep, retry, time a crossing and reach the picnic. Repeat via the detour. Automate the browser loop and unit-test overlap, cloud repeatability, freeze, reset, success with one meter unit remaining and failure at simultaneous depletion and arrival.

**Playtest before expanding.** Ask a new player to point out the safer path, then observe which route they try on a second walk. If the shortcut always wins, adjust cloud timing or crossing length. If shade feels unpredictable, check the visible edges against the foot sample before adjusting drain.

## 4. Finish the first playable · Ticket 02 completion

- Extend the same level with a few distinct choices, including a crossing where waiting for a cloud helps. Time complete walks and tune distance and sunlight breaks toward 3–5 minutes without adding a countdown.
- Add tired feedback, boot sounds, humming and brief result animations. Activate audio on Start, provide mute and suspend sound during pause. Keep all essential cues visible.
- Explain controls before play. Check keyboard focus, scrolling, accessible buttons, resize and tab switching. Run the production browser checks again and manually complete the walk with audio enabled and muted. Record tested Chrome, Firefox, Safari and Edge versions and any gaps.
- Verify the deployed Pages link loads all assets and supports a complete walk before closing the ticket.

Defer extra missions, mobile controls and visual polish beyond what players need to read the paths and Sol's condition.
