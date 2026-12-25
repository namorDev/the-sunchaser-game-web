# Domain context

[Idea.md](Idea.md) defines the game experience. [ADR 0001](docs/adr/0001-browser-stack.md) defines the delivery stack.

## Vocabulary

| Term | Meaning |
| --- | --- |
| Sol | The player-controlled girl walking to the picnic. |
| Walk | One attempt at the handcrafted neighborhood mission. |
| Sunshine meter | Sol's energy: fills in sunlight and drains in shade. |
| Sunlight | Any traversable position outside all active shade regions. |
| Fixed shade | Stationary shade cast by trees or scenery. |
| Cloud shadow | A moving shade region following a fixed, learnable pattern. |
| Dash | A short movement burst with a cooldown and no sunshine cost. |
| Sleep | Failure when the sunshine meter reaches zero. |
| Retry | Restart the entire walk with a full meter and reset cloud pattern. |
| Picnic | The destination; reaching it awake completes the mission. |

## Rules

- Movement speed does not decrease as the meter drains.
- Overlapping shade counts as shade once; drain rates do not stack.
- Initial tuning targets are 15 seconds to drain and 5 seconds to refill a full meter.
- There are no checkpoints, limited lives, enemies, traffic hazards, jumping, arrival thresholds, countdowns, or star ratings in the first playable.
- A paused walk freezes movement, cloud motion, meter changes, and dash cooldowns.
- The first playable is one approximately 3–5 minute mission for desktop keyboard play in a browser.

Resolve exact controls, collision geometry, and boundary cases during prototype implementation; do not silently change the game concept.
