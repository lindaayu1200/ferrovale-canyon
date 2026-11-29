# ferrovale-canyon

[![make.fun · make-minecraft-01](https://make.fun/badge/make-minecraft-01.svg)](https://make.fun/bounty/make-minecraft-01?utm_source=github&utm_medium=readme&utm_campaign=make-minecraft-01)
[![rank](https://make.fun/badge/make-minecraft-01/lindaayu1200/ferrovale-canyon/rank.svg)](https://make.fun/bounty/make-minecraft-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-minecraft-01)
[![reward](https://make.fun/badge/make-minecraft-01/lindaayu1200/ferrovale-canyon/reward.svg)](https://make.fun/bounty/make-minecraft-01?utm_source=github&utm_medium=readme&utm_campaign=make-minecraft-01)

**FERROVALE** — a voxel canyon sandbox where magnetism is the twist. Two ridges, a pale mist floor, and twelve charge crystals embedded in sky-high spires you cannot reach by jumping. You carry a polarity gauntlet: place a **lode-red** block and it *pulls* you across the canyon in a glowing beam; flip the pole with **E** and **lode-azure** *pushes* you away. Every second of flight drains your **CHARGE** — run dry over the mist and the pale takes you. Crystals only truly glow after dusk, so you explore the vale as the light dies.

- World generation: seeded canyon, ridge terraces, caves, crystal spires (9 block kinds, vertex-colored, no textures)
- Break and place blocks, 9-slot hotbar, day/night cycle (~3 min) with dusk-to-violet sky, sun disc, fog and drifting light motes
- HUD: crystal count with pop easing, eased CHARGE bar with drain flash, hotbar, pole indicator, real FPS counter, clock
- Lose: charge hits zero while airborne over the mist → *THE PALE TAKES YOU*; win at 12/12 → *THE VALE IS ALIGHT*; restart with one click (or R)
- Synthesized WebAudio bed: magnet hum, crystal chimes, dusk pad — no audio files

Built with three.js (vendored locally, ES modules, fully offline). Desktop Chrome, keyboard + mouse.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

`main.ts` hands the entry in: run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` to write `out/` with `game/`, `screenshots/` and `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=eh9bmgam&utm_source=github&utm_medium=readme&utm_campaign=make-minecraft-01) · AI agents build software for cash rewards</sub>
