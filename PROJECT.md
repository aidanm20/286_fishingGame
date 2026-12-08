# Fishing Game: project spec

Status (2026-11-27): the three mini games are playable. Done: day planner with the 3-minute energy budget and 1/2/3 minute rounds, HUD with score and time left, fixed 3 second miss penalty with a 1.2 second grace window, results screen, end day, all three mini games, cel-shaded art, 24-fish gallery.
Steps A and B are built (2026-11-27): keep or sell, inventory, collection and prestige, shop with gear and power-ups, saving, Career (daily quota and strikes), Chill mode, and the Master Angler win. Achievements, the night tempo ramp, the bot balance pass and the Career/Chill split with career points and the Wardrobe are built too. Later: music and hands-on tuning.

## Tasks ahead (updated 2026-11-29)
1. Balance: a first bot-based pass is done (see "Balance pass"). It still needs the owner's hands-on feel for the quota curve, run length, shop prices, junk and decoy frequency, and the night accuracy thresholds.
2. Music: one quiet loop (see "Music"). It needs the owner's ears; a second loop for rounds could be added later.
3. Art polish still open from the art review: bigger and more exciting fish in the main scene, set dressing (a lighthouse or island, birds, boat details), a vignette and color grading. The fisherman stays generated.
4. Small screens and touch: the planner overflows at very narrow widths (seen around 270 px), the morning boost has no touch control, and nothing has been tried on a real phone.
5. Hands-on testing: everything so far was tested by script on a slow software-rendered preview, so real frame rate, sound, and feel still need a play-through, and any bugs that turns up.
6. Housekeeping: remove the test hooks (`window.__game`, `sim`, the exposed test properties) and the `.claude/launch.json` helper before sharing the game, and decide whether to keep the hidden art gallery (G key).
Done so far: art slice, three mini games, rebuilt mini games, keep and sell, inventory, collection, shop and power-ups, saving, Career, Chill, Master Angler, achievements, night tempo ramp, sound effects.

## Publishing (2026-11-29)
- Public repo: https://github.com/aidanm20/286_fishingGame (no license yet). The game is live on GitHub Pages at https://aidanm20.github.io/286_fishingGame/, served straight from `index.html` on the `main` branch (the `.nojekyll` file keeps Pages from processing the files).
- To update the live game: change `src/`, run `node build.mjs` to regenerate `index.html`, commit, and push to `main`. Pages rebuilds on its own, usually within a minute or two.
- Saves live in each visitor's browser, separately for the live site and for a local `index.html` (they are different addresses), so the live game and a downloaded copy do not share progress.
- The `.claude/` folder is git-ignored because it holds paths from this computer. Commits use the GitHub private noreply address.
## Music (2026-12-08)
- The generated music was cut because the owner did not like it (old engine: git commit 517a0cb). A first CC0 pick (Calm Track by pmiller) was not the right style either. Now one quiet piano and flute loop in a Genshin-like mood: Loop B of Asami's Journey by YannZ, CC BY 4.0 (credit in the README and on the title screen), file `audio/asami_loop_b.ogg` (6.2 MB, 3:44, loops), source https://opengameart.org/content/contemplative-fantasy-vol-2. Loops A and C from the same pack are other options. It is a separate file next to `index.html`, not embedded. It starts on the first click or key press, defaults to a low volume (18%) and drops further during rounds. Music on/off and a volume slider (saved as `fishing-music-2`) appear under the Sound button once the file loads; if the file is missing they stay hidden. Sound effects stay generated in code.
## Career and Chill profiles (built 2026-11-29)
- Two separate profiles, each with its own money, gear, power-ups, held fish (so its own collection, prestige and Master Angler) and, for Career, its run state (day, energy, today's score, strikes, days cleared). Career is a fresh start every run, and nothing in Chill counts toward it. Chill keeps going from session to session.
- Shared by both: achievements and lifetime stats, career points, cosmetics (owned and equipped), best run. Switching mode keeps the other profile exactly as it was, including a Career run in progress (the mode select says "Continue your run: day N" or "Start a new run, from scratch", and shows the Chill fish and money).
- A Career run ends when all three lanterns go out, or when the player presses "Retire run" (two clicks). It pays career points and wipes the Career profile. Points for a run: 5 for each cleared day plus the day's number (so day 20 pays 25, and longer runs pay more per day), plus 100 if Master Angler was reached. Examples: 13 days = 156, 22 days = 363, 27 days = 513. Species held are not counted, so retiring right away does not farm points.
- Wardrobe (planner button, also on the mode select): 21 cosmetics in four groups bought with career points and shared by both modes. Boat paint (6 colors up to 400), lantern glow (5), bobber (5), net (5); first of each is free. Prices run 40 to 400 points; everything costs about 2900 in total, roughly eight average runs.
- Saving: key `fishing-save-v2` holds the shared data and both profiles. The first load after this change turns the old `fishing-save-v1` save into the Chill profile (fish, money, gear, power-ups) and starts Career fresh; achievements and stats carry over. The old key is left in place.
- Balance note: the pacing numbers in "Balance pass" were measured on from-scratch Career runs, which is exactly how Career works now. Chill has no quota, so its pace is just shop prices against income.
## Balance pass (2026-11-29)
Method: three bot skill levels (casual, average, strong) play every game with human-like errors (steering error and late reactions in the morning, click timing error on the reel, note timing error, skipped notes and stray presses at night). Each game was measured over 12 to 20 fresh 3-minute rounds per skill, and fresh Career runs of 30 days (one minute in each game a day, keep one of each new species, sell the rest, buy the cheapest gear) gave the pacing. The bot code lives outside the project; the game has test hooks (`window.__game`, `window.__quiet`) so it can be re-run.
- Fish rarity: about 79% common, 16% uncommon, 4% rare, 1% legendary of catches (weights 0.2 / 0.08 / 0.04 / 0.01). Points and sell base are 10 / 30 / 100 / 300. Before this pass a bot filled the whole collection by day 6 with $12,000 unspent.
- Points per minute (weighted 30% casual, 50% average, 20% strong) are within a few percent across the three games at the current `SLOT_MULT`. Skill matters most in the afternoon and night games (casual about 300 and 180, strong about 790 and 750 points a minute) and least in the morning game (about 300 to 520).
- Late-game daily score (a day is one minute in each game, with gear and prestige maxed): about 1400 casual, 2300 average, 3200 strong. Day 1 is about 680 / 1200 / 1500.
- Quota: base 350, growth 10% a day. Full runs with the real rules ended on day 16 (casual), 25 (average) and 28 (strong). That is roughly 50 to 85 minutes of play per run, so the day count is the one to check by hand.
- Gear costs $1000 / $2800 / $6500 per upgrade: an average bot maxes all nine levels around day 25, a casual one has about two thirds by day 16. Income is about $750, $1200 and $1400 a day for casual, average and strong.
- Collection: the 24 species fill in over roughly 10 to 25 days of average play, with the three legendaries (about 1% each) as the long tail.
Still to check by hand: whether the quota feels tense at the right time, whether runs are too long, and how the night game feels for casual players (the casual bot loses about 4 fish a minute there).
Achievements (2026-11-27): 31 achievements in four groups, with an Achievements button in the planner (count shown on the button), a gold pop-up when one unlocks (queued, top right, with a sound), and a screen listing all of them with progress on the count-based ones. No rewards, just badges.
- Fishing (9): First Catch, Hundred Club (100 fish), Lake Legend (500), On a Roll (10 in a row), Unstoppable (25 in a row), Sharpshooter (25 perfect catches), Something Special (a rare fish), Legend Spotted (a legendary), Whopper (a fish 100 cm or longer).
- Mini games (7): Net Master (15 fish in one morning round), Reel Deal (12 in one afternoon round), Night Owl (10 in one night round), Flawless (a round of 10+ fish with no misses), Pitch Perfect (a night fish at 100% accuracy), Clean Water (let 50 junk or jellyfish splash), Around the Clock (a round in each time of day).
- Collection and money (10): Open for Business (sell a fish), Pocketful of Coins ($1000 at once), Gear Up, Fully Equipped (all gear maxed), Handy (use each power-up once), Half the Lake (12 species), the three shelf sets, Master Angler.
- Career and Chill (5): Settling In (3 days cleared), Regular (10), Back from the Brink (meet a quota on the last lantern), Lights Out (lose all three lanterns), Take Your Time (5 minutes in one Chill round).
- Built from lifetime stats saved with the game (`S.stats`, `S.ach`). The list is the `ACH` array in `src/game.js`; each entry has a `test()` and an optional `prog()`. Achievements count from the moment this feature was added: catches before then are not counted, but things you already hold (species, gear, money) unlock the first time the game checks.

Career, Chill and Master Angler (Step B):
- A mode select screen opens at launch (and from "Switch mode" in the planner). Career and Chill are two separate games with separate saves (see "Career and Chill profiles" below). Achievements, lifetime stats, career points, cosmetics and the best run are shared.
- Career: each day has a point quota, QUOTA_BASE 350 growing 10% a day (390, 420, 470, ...). Points earned in all of the day's rounds count. "End day" with the quota met gives a bonus ($25 plus 6% of the surplus) and starts the next day. Ending a day below quota is a strike (the button asks for a second click first) and puts out one of three lanterns. When all three are out the run is over: you are paid career points and the whole Career profile starts again from scratch (see below). The best run (in days) is remembered.
- Chill: no quota, no strikes, no day or energy limit, no time penalty (a miss only resets the streak). Each slot has one "Go fishing" button. The round is untimed with an elapsed clock and an "End round" button.
- Master Angler: the first time you hold all 24 species a win screen shows, with +25% points forever and $1000. It shows "Master Angler" next to prestige, and play continues. Selling a species afterwards does not take the title away.
- Tuning knobs (QUOTA_BASE, QUOTA_GROWTH, MAX_STRIKES, QUOTA_BONUS_*, MASTER_*) are at the top of the economy block in `src/game.js`. See "Balance pass" below for how the current numbers were chosen.

Economy as built (Step A):
- Every catch is its own fish with a size (cm) and a Perfect flag. Value = species base (10 / 30 / 100 / 300) x size ratio (0.8 to 1.25) x 1.25 if Perfect. After each round the player sorts the catch: a stepper per species chooses how many to keep (best fish first), the rest are sold. Default: keep everything, so every caught fish goes into the inventory and can be sold later (changed 2026-11-29 after the first default of keeping only one of each new species hid duplicates). Buttons: Keep 1 of each new and sell the rest, Keep everything, Sell everything, Done.
- Inventory (button in the planner): every fish held, as cards with size, day and time of day caught. Tabs by time of day, sort by newest / best value / rarity, Sell on each card, "Sell duplicates (keep best of each)". Clicking a card opens a detail view with size, quality, value, collection note, a "how to catch it" tip, and Prev / Next to browse. Selling the last fish of a species needs a second click because it leaves the collection. Fish are saved individually.
- Collection: three shelves (morning, afternoon, night) of 8 species, derived from the fish you hold. Unknown species are dark silhouettes. Prestige is the sum over held species: 5 / 12 / 30 / 80 (common to legendary), and each prestige point adds +0.1% to every catch's points. Completing a shelf gives +10% points in that time of day. Selling your last fish of a species removes it from the collection and its prestige.
- Shop (open between rounds): gear levels 1 to 3 at $1000 / $2800 / $6500 each: Wider net (morning, bigger net and hitbox), Steady reel (afternoon, green zone +10% per level), Bright lantern (night, timing windows +0.012 s perfect and +0.02 s good per level). Power-ups, max 9 each: Lucky bait $250 (next fish is rare or legendary), Slow tide $200 (8 s of wider timing, slower needles, bigger net hit area), Time buoy $150 (refunds the penalty of the next miss). Used during a round with keys 1, 2, 3 or the buttons bottom-left. An armed power-up that was never triggered is returned at the end of the round.
- Saving: browser localStorage key `fishing-save-v1` (money, held fish, gear, power-ups, day, energy, today's score). Older saves (a list of kept species) are upgraded to one fish per species. "Erase save" is at the bottom of the Collection screen.
- Economy numbers (prices, prestige, sell values) are at the top of the economy block in `src/game.js`; they were set by the bot balance pass below.

Mini game details as built (second pass, 2026-11-27):
- Rarity changes the pattern, not just the speed, in all three games. Missing a fish costs 3 seconds (1.2 second grace window) and resets the streak. Every catch in a row adds +4% score, up to +40%.
- Morning (leaping fish): a landing net sticks out in front of the boat (mouse, left/right arrows, or touch drag; the boat has momentum; hold Space or Shift to boost to about double speed). The net hitbox is generous (1.35 units from the center) and every fish jumps at least 2.7 units high so it always clears the net. A ring on the water shows where a fish lands. Common fish arc, uncommon fish skip along the water then leap, rare fish zigzag mid-air (ring appears at the top), legendary fish show no ring, only a shadow in the last half second. Waves send sweeps, pairs, and bursts. Junk (boot, can) and jellyfish look like fish but catching them is a miss; let them splash. A dead-center catch is Perfect (1.25x).
- Afternoon (spinning reel): each fish has its own needle pattern (steady, pendulum, twitch, dash, stop-and-go, swelling zone). Rare fish need 2 hits and legendaries need 3 in a row, each stage with its own pattern and a smaller zone. Gold in the zone adds up to a 1.5x bonus. 3.1 seconds per stage (a 0.3 s pause to read the dial first) or the fish escapes. The needle always starts a little way off and heads toward the green zone, and if it has not been through the zone after 0.9 s the random tricks stop and it heads straight for it, so every hit has at least one chance (tested: first pass within about 1.2 s with and without Slow tide). The fish name shows on the bite so players can learn the patterns.
- Night (glowing lanes): keys are the arrows or D F J K (or tap a lane). Each fish is a short phrase of notes (see PHRASES in game.js). Accuracy over the phrase decides the catch: common 50%, uncommon 62%, rare 75%, legendary 86%. Perfect hit (within 0.08 s) = 1 point, good (within 0.16 s) = 0.75, stray presses and jellyfish decoys subtract. Uncommon phrases add chords and decoys, rare ones add hold notes, the legendary Aurora Leviathan is a long fast phrase. Only an escaped fish costs time. A header shows the fish, its accuracy bar, and the line to clear.
- Sound: generated in code (splashes, plinks, lane tones, a beat under the night lanes), with a Sound on/off button (remembered in the browser).
- Point scaling: `SLOT_MULT` (0.93 / 1.37 / 0.87) scales points per time of day, set by the bot balance pass below. The night game catches about 96% of common, 91% of uncommon and 71% of rare phrases for a casual-to-average bot (earlier test).
- Test hooks: `window.__game.startRound(slot, seconds)` and `window.__game.sim(seconds)` step the game without drawing, for testing on slow machines.

How to work on it:
- Edit `src/game.js` (art, colors, fish table at the top) and `src/template.html` (page and UI).
- Run `node build.mjs` to regenerate `index.html`, which inlines `vendor/three.min.js` (three.js r149).
- Open `index.html` by double-click. Hash shortcuts for previews: `#night`, `#gallery`, `#leap`.

## Deliverable
- One file, `index.html`, using three.js. It opens by double-click and works offline, so three.js is pasted into the file instead of loaded from a CDN.
- Progress is saved in the browser (`localStorage`). If storage is unavailable, the game still runs.
- Nothing is added beyond what is written in this spec. Achievements and sound are later ideas, not part of the first build.

## Original game card
1. You are: fisherman
2. You can: catch fish
3. You score when: you collect fish
4. You lose when: you miss the catch (now: fail the daily quota, see below)
5. The choice: better fishing gear (helps you), versus the money you get from selling fish
The game is about: fishing.

Original rules: fits on one screen; mouse, arrow keys, or tap; show the score and the time left. The owner has said changes to the card are fine if they are good changes.

## Core loop
- A game is a series of days. Each day has three time slots: morning, afternoon, night.
- Each day gives 3 minutes of energy. Rounds are 1, 2, or 3 minutes long.
- The player may put all 3 minutes in one slot, spread them (1+1+1, 1+2), or skip slots.
- Different time slots have different fish.
- Upgrades and the shop happen between rounds. Power-ups are used during a round.
- Every miss costs a fixed penalty of about 3 seconds, on top of the time spent on the attempt. After a miss there is a short grace window so two misses cannot chain instantly.

## Three mini games (one per time slot)
| Slot | Mini game | Main input |
|---|---|---|
| Morning | Leaping fish. Fish jump in arcs. Move the boat or net under them. A miss means the fish splashes back. | Mouse, or left/right arrows |
| Afternoon | Spinning reel. A pointer sweeps back and forth over a dial with zones (green = catch, gold = rare or bonus, red = miss). Click when the pointer is in a zone. Rarer fish have smaller zones and a faster pointer. The zone moves between attempts. | Click, tap, or Space |
| Night | Glowing lanes (a 4-key rhythm game, like osu mania). Glowing fish swim up 4 lanes toward the lantern. Hit the key as each one reaches the line. | Left, up, down, right arrows, or tap the lane |

All three report the same events to the rest of the game ("caught fish" or "missed"). Time, penalty, collection, and shop are built once and shared.

## Keep vs. sell
- Sell: money, which buys gear and power-ups.
- Keep: the fish goes into the Collection and adds to Prestige.
- Set bonuses: completing a set (for example all morning fish) gives a permanent perk, such as +5% bite chance.
- Duplicates are easy to sell. Rare fish are the hard choice.
- Score: caught fish give base points. Collection and prestige add a multiplier.

## Shop and power-ups
- Between rounds: 3 gear upgrades (better fishing gear).
- Power-ups used during a round (bought between rounds):
  - Lucky bait: the next bite is a rare fish.
  - Slow tide: wider timing window for about 8 seconds.
  - Time buoy: refunds one miss penalty.

## Fish
- 24 species, 8 per time slot: 4 common, 2 uncommon, 1 rare, 1 legendary.
- Value per minute should be roughly equal across the three slots. All values live in one config table at the top of the file.
- Set bonuses need all three slots, so players must play a bit of each.

## Modes and goals
- Career mode: a daily quota (measured in catch value across whichever slots you play). The quota grows each day. Failing a quota 3 times ends the run. Strikes are shown as 3 lanterns.
- Chill mode: no quota, no strikes, no miss penalty, no day budget. Rounds are untimed with an "end round" button (to be confirmed). Collection and shop are shared with Career.
- Ultimate goal: Master Angler, which means completing the full collection. It triggers a big prestige reward and a win screen, then play continues.
- Optional goals: Tycoon (a money target), Specialist (master one time of day), Collector (all fish).

## Look
- Style: cel-shaded (decided 2026-11-19 after the owner found the low-poly facets too rough). Low-poly was tried first and dropped. The current look, as built:
  - Shading: smooth surfaces lit in 4 hard bands (toon shading), no visible triangles.
  - Outlines: dark shell outline on every lit object. Line weight follows object size (bold on the boat, fine on eyes, buttons, fins). Outline color is tinted per time of day: plum in the morning, deep blue in the afternoon, near-black at night.
  - Light: warm key light with cool shadows (lavender/blue ambient), plus a hard-edged rim light on back edges so objects pop from the background.
  - Water: smooth animated waves with stepped shading, a depth tint (lighter and greener near the boat, darker and bluer farther out), and thin white wave dashes. No sun glitter (tried, removed).
  - Sky and backdrop: gradient sky, smooth hills, soft banded clouds, stars and fireflies at night, glowing lantern.
  - Fisherman: a chubby polar bear built in code from the owner's reference photos (pear body, big round head with no neck, wide-set bead eyes, tiny nose, pink inner ears, round tail, smooth tube arms). No clothes or hat. There is a title screen ("Polar Bear Fishing") before the mode select; `#skiptitle` in the URL skips it.
  - Boat: smooth rounded hull with a cream stripe, rim, benches, bucket, lantern post.
  - Fish: smooth ellipsoid bodies painted in crisp patterns, dark outlines, rarity shown by glow and sparkles (rare and legendary).
- All art is generated in code from three.js shapes. No external assets. The fisherman will be stylized and chunky. Free packs (Kenney, Quaternius) could be embedded later for specific pieces if needed.
- Palettes:
  - Morning: peach, pale gold, mist (`#FBD3B5`, `#F2A98A`, `#FFE9A8`, `#6CC1BE`)
  - Afternoon: bright teal, sun yellow (`#8FD8F0`, `#FFD84D`, `#2FB5B0`, `#F28C4E`)
  - Night: indigo, glowing fish, warm lantern (`#1B1F4B`, `#3B3F8F`, `#6FE3D0`, `#FFC46B`)
- The sky, light, and water shift through the day, with a small sun and moon arc as the clock.
- Fish rarity reads visually: common is plain, uncommon has a pattern, rare shimmers, legendary glows and sparkles.
- UI: big chunky rounded HUD with score, time left, and strikes. The collection is a shelf or aquarium where uncaught fish show as dark silhouettes.
- Game feel: splashes, ripples, floating "+$" and "-3s" text, a flash on a miss, light screen shake on a rare catch.
- All colors, fish shapes, and values sit in one block at the top of the file so the owner can tweak them.

## Art review notes (2026-11-19)
Done after the first review: redesigned fisherman (face, beard, hat, hands), water depth tint, warm light with cool shadows plus a rim light, outline weight that follows object size.
Still open from the review: bigger and more exciting fish in the main scene, set dressing (lighthouse or island, birds, boat details), vignette and color grading.

Free model candidates (searched, nothing downloaded; check each license on its page before using):
- Quaternius Universal Base Characters (CC0): generic humanoid you would have to dress and pose.
- Quaternius pirate pack (CC0, OpenGameArt): pirate characters.
- Kenney Watercraft Kit (CC0): includes a small fishing boat.
- itch.io "3d rigged character" by plewr (CC0, glb): generic character.
No free CC0 fisherman was found. Using a model would also need a glTF loader and base64 embedding to keep the single-file setup.

## Plan (about one to two weeks)
1. Art slice first: one scene per time of day with the boat, fisherman, and about 6 sample fish. Owner reviews screenshots and gives feedback before gameplay is built.
2. Core loop, the three mini games, and the time system.
3. Shop, collection, quota, strikes, Chill mode, and balancing.
4. Polish. Later: achievements, sound.

Scope tiers:
- Must have: core catch loop, 3 slots with day budget, 3 fish sets, keep or sell, shop with 3 gear upgrades, quota and lose state.
- Should have: collection screen with set bonuses and prestige, the 3 power-ups.
- Stretch: weather, rare events, achievements, sound.

## Open questions
- Chill mode: untimed rounds with no penalty, or still a timer? (Default: untimed.)
- Quota: one daily target across slots (default), or one per slot?
- Sound: leave for later (default), or include in the first build?
- Final confirmation of style: low-poly cozy (recommended) or cel-shaded.

## Notes for building
- Test in the built-in browser with screenshots before showing the owner.
- Run a review pass for bugs once the game exists.

## Career day flow (2026-12-08)
- A Career day now runs in order: morning, afternoon, night. The planner shows only the current time of day with 1, 2 and 3 minute buttons (greyed if there is not enough energy) and a Skip button. Skip moves to the next time of day and the scenery changes to match. A round uses up its minutes and then moves the day on to the next time of day.
- When the 3 minutes of energy are used up, or night is over, only End day is left. `G.phase` (0 morning, 1 afternoon, 2 night, 3 done) is saved with the Career profile and resets each day.
- Chill mode is unchanged: all three times of day, any time, no energy.
- Bug found and fixed while testing this: removing the old music engine had also cut `rollFish`, the junk fish, the fish pool and the score and miss helpers (`refreshHud`, `catchFish`, `missed`), which froze every round. They were restored from git.

## Planner: day dial (2026-12-08)
- The Career planner is now the "day dial" (picked from five mockups in `mockups/planner-mockups.html`; the logbook, dial logbook, sea chart and tackle box layouts are kept there as alternatives). A cream dial shows the day number, energy left and points toward the quota: the outer ring is energy, the inner ring is quota (red, green once met), and three dots mark morning, afternoon and night (past ones green, the current one larger).
- Lanterns are three lantern icons (lit amber with a glow, out when a strike is taken), not a number. The current time of day is a cream card with amber 1, 2 and 3 minute buttons that lift on hover and a small outlined Skip button. Bag, Fish, Shop, achievements (with the count) and Outfits are colored tiles. Switch mode and Retire run are small outlined buttons that fill on hover (Retire goes red); End day sits at the right.
- Chill mode shows no dial: three cards with Go fishing, the same tiles, and Switch mode. Narrow screens stack the dial above the card.
- Palette: deep teal panels (rgba 24,60,74), sand cards (#E9D5A8 with #C9AF78 bottom edge), coral buttons (#F08A5D), sand text on the panels, Fredoka font (loaded from Google Fonts, falls back to system rounded fonts offline). Music defaults to 1% volume (saved as `fishing-music-3`).
- Shared look: one override block in `src/template.html` (before `#labels`) restyles every other screen to match the dial: navy panels, cream cards with a tan bottom edge, chunky amber buttons, cream pill chips and HUD cells (mode select, countdown, results, shop, inventory, collection, achievements, wardrobe, toasts). The in-round canvases (`#dial`, `#lanes`) are drawn in JS and still use the old style.
