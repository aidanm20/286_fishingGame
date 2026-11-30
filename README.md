# 286_fishingGame

**[Play it now in your browser](https://aidanm20.github.io/286_fishingGame/)**

A cozy, cel-shaded 3D fishing game that runs in the browser from a single file. Built with [three.js](https://threejs.org/) (r149, included in `vendor/`). The art, sound effects and music are all generated in code, so there are no image or audio files.

## Play it

**Play in your browser: https://aidanm20.github.io/286_fishingGame/**

It runs on GitHub Pages, so there is nothing to install. Your progress is saved in your browser on that site (the same browser and the same address).

To play offline, download or clone the repo and double-click `index.html`. It needs nothing installed.

## The game

Each day has three times of day, and each one is a different mini game with its own kind of fish:

| Time | Mini game | Controls |
|---|---|---|
| Morning | Leaping fish: catch them in a net, avoid junk and jellyfish | Mouse, left/right arrows, or drag. Hold Space or Shift to boost |
| Afternoon | Spinning reel: click when the needle is in the green. Big fish take several hits | Click, tap, or Space |
| Night | Glowing lanes: each fish is a short phrase of notes, and your accuracy decides the catch | Arrow keys or D F J K, or tap a lane. Hold the long notes |

Press 1, 2 and 3 during a round to use power-ups.

There are two modes:

- **Career**: reach a point quota every day. Each missed quota puts out a lantern, and the run ends when all three are out. Every run starts from scratch and pays out career points, which buy cosmetics in the Wardrobe.
- **Chill**: no quota, no strikes, no time penalty. Your fish, gear and money are kept between visits.

Catch 24 different fish, keep or sell them from the inventory, buy gear and power-ups, and try to become a Master Angler. Progress is saved in your browser.

## Build it yourself

`index.html` is generated. The source is in `src/` (`game.js` and `template.html`). With [Node.js](https://nodejs.org/) installed:

```
node build.mjs
```

This inlines `vendor/three.min.js` and `src/game.js` into `src/template.html` and writes a fresh `index.html`.

## More

`PROJECT.md` holds the full design notes, balance numbers and the list of tasks still ahead.

## Credits

- [three.js](https://threejs.org/) is MIT licensed (see `vendor/three.LICENSE`).

There is no license for the game itself yet.
