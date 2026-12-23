# NEON CONVOY

**Autonomous minds. Human instinct.**

### [▶ Play Neon Convoy in your browser](https://neon-convoy.jatmn.dev)

Try the live game — no download or installation required. The preview follows
the latest deployed `main` build. Prefer to play offline? Use the download below.

A complete browser rescue-puzzle game inspired by the terrain and crowd-management puzzles of Lemmings. Your convoy is a fleet of animated AI rover drones: assign industrial tools, cut a route through the terrain, build crossings, and bring enough drones to the extraction gate before the clock runs out.

## Play immediately

1. Download this repository with **Code → Download ZIP** and extract it.
2. Open **[play.html](play.html)** in a current Chrome, Edge, Firefox, or Safari browser.
3. Choose **Deploy convoy**. Select a tool, then click or tap a drone.

`play.html` is a self-contained build. Gameplay, sprites, and music run locally without a server or external media. The game uses system fonts and draws its graphics locally. The browser enables audio after your first interaction. Progress is saved in browser storage when available; private browsing and local-file storage rules can affect persistence.

![Neon Convoy arcade controls](docs/screenshots/desktop.png)

## Your toolkit

| Key | Tool    | Use                                                                                                 |
| --- | ------- | --------------------------------------------------------------------------------------------------- |
| 1   | Laser   | Cut a horizontal tunnel through rock ahead.                                                         |
| 2   | Drill   | Open a shaft through the ground beneath a drone.                                                    |
| 3   | Missile | Fire a projectile that blasts away an obstacle.                                                     |
| 4   | Bridge  | Build a rising staircase across a gap. Start before the edge.                                       |
| 5   | Blocker | Stop a drone and reverse approaching traffic. Assign Blocker again to release it for free.          |
| 6   | Jets    | Give a drone permanent protection against long falls.                                               |
| 7   | Ramp    | Build a steep shared climb to a higher deck. Leave about a quarter of the screen for the climb.     |
| 8   | Warp    | Place a one-way pair of gates 260 pixels apart on the same deck. A blocked landing costs no charge. |

Drones drive on their own, turn at walls, and fall off ledges. Tool charges are shared and limited. Violet rock can be removed; striped steel survives destruction. Orange conduits are fatal. Select a tool before clicking a drone. You can assign while paused.

- **Space:** play/pause. **F:** toggle 2× speed. **R:** restart. **M:** mute/unmute.
- **Hint** gives each sector's tactical guidance.
- **Terrain lab** lets you paint and erase terrain with an adjustable brush, even before deployment. Edited runs are practice runs and do not set campaign records. Restart restores the original terrain.
- Each sector has a rescue target, countdown, score, and personal best. Rescue enough drones to complete it; time left and unused tools contribute to the score.
- All fourteen sectors are available from the numbered sector strip. The highlighted number marks the current sector. Completion and personal bests save automatically. Small screens get a horizontally scrolling sector selector and touch controls.

## Campaign

| Sector | Name             | Focus                                                     |
| ------ | ---------------- | --------------------------------------------------------- |
| 01     | First Light      | Learn laser cutting and shared routes.                    |
| 02     | Skybridge        | Construct a crossing over a dangerous gap.                |
| 03     | Undercurrent     | Drill to the lower route.                                 |
| 04     | Fire in the Hole | Clear a gate with a missile.                              |
| 05     | Turnabout        | Redirect the convoy with a blocker.                       |
| 06     | Freefall         | Equip landing jets before the drop.                       |
| 07     | Crossed Signals  | Combine cutting and construction.                         |
| 08     | The Iron Vein    | Route under steel and clear the lower lane.               |
| 09     | Deep Circuit     | Combine jets, drilling, and construction.                 |
| 10     | Neon Convoy      | Coordinate laser, bridge, and missile assignments.        |
| 11     | High Rise        | Use a ramp to reach an elevated exit.                     |
| 12     | Phase Shift      | Warp the fleet past a steel barrier.                      |
| 13     | Cloud Break      | Cut through rock, climb a deck and bridge a gap.          |
| 14     | Event Horizon    | Drill down, warp through steel, climb and clear the gate. |

Every level has a distinct original looping synthwave arrangement, synthesized in real time with bass, arpeggios, pads, and drums. The drone art is an original generated sprite sheet with nine animation states and four frames per state. No original Lemmings assets, music, or levels are included.

## Develop

Install the [Bun release](https://bun.com/docs/installation) pinned in [`package.json`](package.json).

```sh
npm install --global --allow-scripts=bun bun@1.5.0
bun --revision
```

The expected revision is `1.5.0+9749a871a`. Then install the project
dependencies and start the dev server.

```sh
bun install --frozen-lockfile
bun run dev
```

Open the URL Bun prints. To build:

```sh
bun run build
```

This produces a deployable static site in `dist/` and regenerates the checked-in standalone `play.html`. Upload `dist/` to any static host, or distribute `play.html`. No backend, accounts, or API keys are needed.

## bunny.net live preview deployment

The **Deploy live preview** workflow publishes the production `dist/` files to
Bunny Storage when a push to `main` changes game or
deployment inputs. Documentation, screenshots, and test-only changes do not
deploy. Manual runs on `main` can initialize or retry a deployment. Each run
waits for successful **Game checks** on the checked-out `main` revision, then
builds and uploads it without repeating the test suite.

See the [bunny.net deployment guide](docs/bunny-deployment.md) for storage and
CDN setup, custom-domain DNS, HTTPS, and GitHub environment configuration.

## Validate

```sh
bun --bun playwright install --only-shell chromium
bun run verify
```

Simulation tests verify scripted solutions for all fourteen levels, persistent terrain edits, tool charges, steel resistance, safe-fall jets, scoring, pause/reset, loss conditions, and blocker release. Browser tests cover desktop and mobile controls, canvas rendering, tool assignment, terrain painting, dialogs, campaign navigation, audio state, and progress persistence. Strict TypeScript checking covers source, tests, scripts, and configuration. Distribution tests exercise the built site and offline standalone file on both viewport profiles. `bun run verify` runs `bun fmt --check`, native type-aware Bun lint, `bun run lint` (Landmines test lint), `bun check`, `bun test`, `bun run build`, `bun run test:browser`, and `bun run test:distribution`.

Run `bun fmt` to format tracked source and documentation. Generated `play.html` is checked against a fresh build.

Git can leave CRLF line endings in files an update leaves untouched. If the format check flags those files after updating a clean checkout, run `bun fmt` once to convert them to LF. `git diff` should show no content changes from the conversion.

Use `bun lint --no-script --config .oxlintrc.native.json --type-aware --all --max-warnings 0` to run the native correctness, suspicious code, performance, and nursery rules. Deployment and the browser test for stable Play/Pause controls intentionally sequence operations. The configuration preserves CSS imports, typed DOM access, and defensive conversions.

Bun checks types against TypeScript 7.1, runs the scripts and randomized, isolated tests, and bundles the browser code. Use explicit `.ts` imports and erasable TypeScript syntax. Browser bundles and the generated `play.html` still contain JavaScript.

If Chromium is already installed outside Playwright's expected location, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable before running browser tests.

## Continuous integration

GitHub Actions runs on pull requests (including forks), merge groups, and pushes to `main`. It uses read-only permissions and cancels superseded runs. Merge groups and main pushes run every check. Pull requests also run every check unless an active merge queue ruleset applies to `main`. When the queue is active, PR feedback uses the changed inputs below.

Format and owner-command authorization run in both full and selected modes. In the table, Types includes TypeScript, Landmines test lint, and native type-aware Bun lint.

| Changed surface                                            | Checks                                            |
| ---------------------------------------------------------- | ------------------------------------------------- |
| Documentation or screenshots                               | Routing                                           |
| TypeScript simulation dependencies and shared game types   | Types, simulation, browser controls, distribution |
| UI, renderer, audio, or development server                 | Types, browser controls, distribution             |
| CSS, entry HTML, favicon, Git attributes, or public assets | Browser controls, distribution                    |
| Simulation test                                            | Types and simulation                              |
| Browser test                                               | Types and browser controls                        |
| Standalone script, distribution test/config                | Types and distribution                            |
| Project `LICENSE` or generated `play.html`                 | Distribution                                      |
| Shared Playwright config                                   | Types, browser controls, distribution             |
| Uploader code/tests                                        | Types and uploader regression tests               |
| Deployment workflow                                        | Uploader regression tests                         |
| Routing code/tests                                         | Routing and types                                 |
| Shared tooling, lint configuration, or unclassified paths  | All checks                                        |

Mixed changes run the union of their checks. Bun's module graph adds simulation when a changed path is a simulation dependency. Changed symlinks, deletions, and file type changes also run simulation because the head graph can omit the changed path after an import is redirected. When the graph is unavailable or a computed reference can hide a dependency, the simulation suite runs. All checks run for package manifests and JS or TS resolver configs, including nested and inherited configs. An unresolved config inheritance chain also runs all checks. The same full validation applies to lockfiles, Bun, lint and check workflow configuration, `AGENTS.md`, and any path without a known owner. Owner-command authorization tests run on every PR and `main` push, including changes to the helper, its tests, and the Pullfrog workflow. Simulation needs no dependency installation. The required job shares one dependency install when a selected check needs packages. Browser and distribution checks share one pinned Playwright Chromium headless shell installation, and browser failure artifacts are retained for seven days. The job runs independent checks in parallel. For distribution it rebuilds and checks that committed `play.html` is current. Run `bun run build` and commit the result whenever build inputs change.

Require the stable **Game checks** status for `main`. In a public organization repository, add the merge queue to the same active ruleset with no bypass actors. The queue validates the combined commit against the latest base before it can merge. An unavailable rules lookup results in full PR validation. Full validation checks that every tracked test file ran and that each browser test file ran in all configured projects. It rejects skipped, retried, and focused tests and requires each file to finish in under 20 seconds across projects. Successful full CI runs publish the `test-file-timings` artifact. GitHub-managed CodeQL and third-party integrations have their own scheduling.

## Project layout

- `src/engine.ts`: fixed-step simulation, collision, terrain cells, tool behavior, particles, and scoring.
- `src/levels.ts`: fourteen sector layouts, inventories, briefings, hints, and scripted validation strategies.
- `src/renderer.ts`: Canvas scene, terrain rendering, sprite sheet, and effects.
- `src/audio.ts`: fourteen original Web Audio arrangements and sound effects.
- `src/main.ts` / `src/style.css`: mission control, responsive controls, terrain lab, dialogs, and persistence.
- `tests/`: simulation and desktop/mobile integration coverage.
- `scripts/standalone.ts`: builds the static site and packages it as a single playable HTML file.
- `scripts/serve.ts` serves the game with hot reloading during development and serves the built site for preview.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) for project direction, pull request
expectations, validation, and review follow-up.

## Inspiration and credits

Research references are documented in [docs/inspiration.md](docs/inspiration.md): Wikipedia's gameplay overview and footage of the original 1991 game informed autonomous movement, limited skills, terrain puzzles, and progressive teaching. Neon Convoy's names, layouts, art, and audio are original. This project is not affiliated with the owners of Lemmings.

## License

Neon Convoy is source available under the [PolyForm Noncommercial License 1.0.0](LICENSE). You may use, modify, and redistribute it for noncommercial purposes under those terms, including the license's expressly permitted personal and institutional uses. Redistributed copies must include the license text or its official URL and the required copyright notice.

The license has no change date or automatic conversion to commercial permissions. Commercial use outside the permissions granted by this license requires separate permission from [jatmn](https://github.com/jatmn). This is a noncommercial software license, so the project is not open source under the OSI definition.

The license covers this project's original code and game content. Third-party dependencies retain their own licenses. Both the built website and standalone `play.html` include the project license and required notice in their HTML source.

Required Notice: Copyright 2026 jatmn (https://github.com/jatmn)
