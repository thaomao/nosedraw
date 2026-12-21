# Nose Draw 👃

A hands-free drawing prototype: your nose is the pen, your face and body are the controls.

Two pages:
- **`index.html` — Solo drawing** (plain mode): your nose is the pen.
- **`game.html` — Nose Draw Party**: a 2–4 player game, joined by link.

## Run

**Option 1 — VS Code Live Server (recommended)**
Right-click `index.html` (the one in the top folder) → **Open with Live Server**, or click **Go Live** in the bottom-right of VS Code.
The browser reloads automatically whenever a file changes. Finished drawings are downloaded as PNG.

**Option 2 — Flask**
```bash
pip3 install -r requirements.txt
python3 app.py
```
Open http://127.0.0.1:5000 in Chrome. Finished drawings are saved into `drawings/`.
(If the page is open in Live Server while Flask is also running, drawings are saved into `drawings/` too.)

The camera only works on 127.0.0.1 / localhost. An internet connection is needed to load the tracking models.

## Nose Draw Party (game.html)

1. One player opens `game.html`, types a name and presses **Create a room**. The **How to play** popup shows an invite link — send it to up to 3 friends.
2. Everyone reads How to play and presses **Got it — Start!**. The game starts when everyone in the room is ready (a host alone can use *Start alone (test)*).
3. **Pen points**: every player gets a different random body part (shoulder, eye, ear, mouth, tongue, forehead, chin, top of the head). It's shown on your face tile and next to your cursor on the canvas.
4. **Activate**: everyone points their index finger at their own pen point. When all players are pointing, a 3-2-1 countdown runs (it restarts if someone lets go; after 20 s the game starts anyway).
5. **Draw — 60 s** on the shared canvas with your pen point. The pen starts ON; **touch your pen point with your index finger to turn the pen OFF / ON** (lift it to move to a new spot). Drawing pauses while your finger is near the pen point. Open your mouth for thicker lines; point at something in your room and hold to pick its color.
6. **Eat — 10 s**: open and close your mouth to bite the drawing. Bigger bites eat more. What you eat turns into your player color, and each bite shows "+N px".
7. **Podium**: 1st, 2nd and 3rd by pixels eaten. The host can press **Play again**.

Test timings with URL parameters, e.g. `game.html?draw=20&eat=5` (the invite link keeps them).

How it connects: browser-to-browser (WebRTC) through the free PeerJS connection service, so it also works from GitHub Pages — no game server needed. The room creator's browser is the "host" that runs the clock and counts pixels; if the host leaves, the room ends. Most home/office networks work; some strict networks (some university or corporate Wi-Fi) block direct connections — then try another network or a phone hotspot.

## Gestures (solo drawing)

| Function | Gesture | Behavior |
|---|---|---|
| Pen ON/OFF | Touch your nose with your index finger | First touch starts ("ping!"). Each touch after that turns the pen on/off. Touching while the eraser is on turns the eraser off and the pen on |
| Pen size | Open your mouth | The wider you open, the thicker the line |
| Color | Point at anything in the room and hold | A circle appears just beyond your fingertip showing the camera color there. Hold still until the ring fills → that becomes your pen color. Drawing pauses while you point |
| Undo | Shrug (shoulders up and down) | Removes the last stroke or bite. Your shoulders need to be visible to the camera |
| Eraser | Stay still, then blink twice quickly | Switches pen ↔ eraser. Blinks while moving/drawing are ignored. Open and close your mouth to "eat" the drawing — the wider the bite, the more it erases. When everything is eaten, the pen turns ON automatically |
| Done | Thumbs up with both hands 👍👍 (hold 0.9 s) | Shows the finished screen and saves the PNG. Buttons there can be pressed by pointing and holding |

## 🧪 Nose Draw: Control Testing Lab (start page)

Opening the prototype (`index.html`, Live Server, Flask `/` or GitHub Pages) lands straight in the lab. The earlier solo mode is `solo.html`, the party game `game.html` (not linked from the lab). A welcome message explains the idea; press **Start testing** (or Enter). Every test round starts with **all functions off** — "Switch on a function on the left to start" stays in the lower third until you switch the first one on (also after "Draw again").

**Every function has its own switch** in the panel (mouse). Only what is switched on reacts. Where a control has variants **a / b / c, only one can be on** — switching one on turns the others off. Color picking and the texture brush exclude each other, and so do the texture brush and the palm eraser (both use the flat hand). Switched-on rows show **ON**, a green **LIVE** badge shows what is being triggered right now, switched-off tools are greyed out in the toolbar. "All on" turns on the first variant of each control.

**Current controls / Show all:** a switch at the top of the panel. "Current controls" (default) shows only what the group decided on, numbered 1–7: open your mouth to draw · change color · eat your drawing · cover your eyes to clear all · two thumbs up to submit · blow to move the drawing · save image (frame your artwork, a: drawing only / b: drawing + camera), plus playful-notes sound, all gimmicks, the texture brush and the display options (tool icon, toolbar at the bottom — off by default). Only under "Show all": the other variants, nose-tap fill, pixel brush, distance = transparency and the switch for the help button "?". After "Draw again" the standard controls (1–7, 7a) are switched on again. "Show all" brings back every variant with the old numbers (1a/1b, 3, 4b, 5a/5b, 6a/6c, sound b).

| # | Function | How |
|---|---|---|
| 1a | Start drawing: open your mouth | Mouth open = drawing (plays the same "pen on" sound as the tap), wider = thicker; talking pauses the pen |
| 1b | Start drawing: tap your nose | Tap = pen on/off, mouth opening = stroke width |
| 2 | Change color | Stretch out your index finger → the picker appears a little beyond your fingertip; hold 1.5 s → "✓ locked in". Open your mouth = bigger circle, the color is the average of it. On your drawing it takes that exact color; from the room a slightly lighter, more saturated version; light, barely colored (also yellowish) areas count as white |
| 3 | Fill an area | Pen on, nose inside a closed shape, mouth a little open, tongue out ~0.4 s → filled with a random contrasting color. The tongue is found by color (below the lower lip / inside the mouth, clearly redder than your cheeks); live value on the "tongue" bars |
| 3b/3c | Fill: tap your nose | Nose inside a closed shape + nose tap → filled with the outline's main color (b) or a random color (c); not together with 1b |
| 4a | Erase: eat your drawing | Chew "mampf mampf" (two quick bites) = eraser; keep chewing to erase; mouth calm ~1 s → pen again |
| 4b | Erase: palm eraser | Palm to the camera = eraser right away, fixed medium size; keeps erasing through fast moves and short tracking gaps |
| 5a | Clear all: tongue out 3 s | Keep the tongue out; a thin ring around the mouth fills, then everything is cleared (a short tongue only fills) |
| 5b | Clear all: push it away | Hand edge to the camera → hint "clear all: push across the screen" appears; the bar fills while you push |
| 5c | Clear all: cover your eyes | Two hands, one hand or the whole face → screen fades to black, canvas cleared; show your eyes → it sparkles back in |
| 6a/b/c | Submit | One thumb up / two thumbs up / OK sign → "All done! Here is your masterpiece" on a floating card with confetti, buttons "Draw again" (fresh canvas) and "Download PNG" |
| 8a/b | Save image: frame your artwork | L with thumb + index finger of both hands around a part of the picture, hold 3 s → "Your masterpiece has been saved to the gallery" (wiggly purple frame + sparkles). a: drawing only, b: drawing + camera. On the masterpiece card the session's saved pictures appear small in golden, wiggly frames with glitter |
| 7 | Move your drawing: blow | Pursed lips (mouth closed, not right after a stroke), hold ~1 s, keep blowing → the drawing drifts where you blow (turn / nod to steer, straight = up), with glitter; Z undoes |
| ♪ a/b | Stroke sounds | a: playful notes (faster = higher, color = pitch) · b: pencil scratch (louder when faster) |
| 😉 | Wink | One wink (works without looking at the camera): party hat → top hat → princess crown → heart glasses → sunglasses → reading glasses → nothing |
| 🌈 | Big toothy smile | While drawing (mouth open is fine): "You smiled! Rainbow pen activated", fine rainbow with a quiet sparkle; fades back to the chosen color |
| 💞 | Multiplayer simulation | "Player two" draws along; touching pens → hearts |
| 🟪 | Pixel brush | Lines made of square pixel blocks on a grid |
| 📏 | Distance = transparency | Position when switched on = 100 %; lean back a little → more transparent (10 % smaller face ≈ 50 %) |
| 🖕 | Middle finger | Middle finger to the camera → pixelated |
| 🔥 a/b/c | Hot strokes | Fast strokes glow like fire / embers and cool down to your color in ~3.5 s; a gentle (only very fast), b medium, c sensitive |
| 💀 | 67 | Both hands like scales, up and down in turns → black screen "YOU DIED", canvas cleared, fades back |
| ? | Help button | Top right; **mouse only** — click → **How to play** card (see below). Close: click Close or press Esc |
| ✨ | Wiggle magic | Wiggle the fingers of both hands → all lines start to boil/wiggle (WigglyPaint style); again = calm |
| 🖼️ | Texture brush (experimental) | Flat hand, palm to the camera → a square appears a little beyond the middle finger (always clear of the hand); hold 1.5 s to pick that piece of your room (open mouth = bigger area) → paint with it as a pattern. Every new texture is a layer on top of the earlier ones (soft shadow); old strokes keep their texture |
| Display | Tool icon next to the pen | One small icon of the tool in use |

Progress indicators are small and on the camera image. Cleared by mistake? **Z** brings it back.

**Tracking notes:** hats and glasses are turned by the chin → forehead direction, so they are always the right way up. The tongue and teeth are found in the camera image around the mouth (compared with your normal closed mouth); winks also use the shape of each eye; palm vs. hand edge is told apart by how wide the hand looks. Meters for all of this are in the **D** panel.

Test keys: Space nose tap · E eraser · F fill · X clear · Z undo · W wink · R rainbow · H hearts · M wiggle · S submit · T hide panel · D meters. All thresholds are in `CFG` at the top of `static/lab.js`.

## “?” → How to play

The card behind the **?** (mouse only) lists the moves in four groups — the same groups the game modes use:

| Group | Moves | On the card |
|---|---|---|
| **Core mechanics** — all modes | Draw (open mouth) · Stroke width (open wider/less) · Eat to erase · Clear all (cover eyes) · Pick a color (point) · Done (two thumbs up) · Save image (frame it) | Explained (“explained in the tutorial”) |
| **Hidden mechanics** — Collab & Free | Wiggly strokes (wiggle fingers) · Move your painting (blow) | A **?** (“Not discovered yet”) until found |
| **Gimmicks** — all modes (Competitive: only 😉) | Kiss (touch another pen while drawing) · Rainbow pen (toothy smile) · Wink | A **?** until found |
| **Experimental** — Free mode only | Hot strokes · 67 · Middle finger · Texture brush · 💧 Snot strings · 😢 Tears · 🧣 Magic scarf · 🐙 Octopus paint | Explained, marked “Free mode only” |

The first time a hidden mechanic or gimmick happens, a note pops up under the ? (“Hidden move discovered!” / “New secret unlocked!”), the ? gets a red dot until the card is opened, and from then on the card explains that move. **Nothing is remembered:** every time the page opens, all hidden mechanics and gimmicks are covered again (and no mode is picked). **Reset** in the lab panel (Display) covers them again without reloading.

**Mode switch (for testing): 🏆 Competitive · 🤝 Collab · 🤪 Free** at the top of the card. Picking a mode switches the lab to exactly that mode's functions and fades out on the card what isn't part of it:
- Competitive: core + 😉 wink
- Collab: core + hidden mechanics + all gimmicks (the kiss is tested with the multiplayer simulation “player two”; it only counts as found when *you* were drawing when the pens touched)
- Free: everything above + experimental (hot strokes b, 67, middle finger, all four body FX). The **texture brush** stays an opt-in switch in the lab panel, because it replaces picking a color.

Hover over a move with the mouse (or Tab to it) → a bubble with a short looping animation of the move. **Real GIFs:** save a clip as `static/help/<name>.gif` and add it to `GIFS` at the top of `static/help.js` (names: draw width eat clear color submit save · wiggle blow · kiss smile wink · hot died67 middle texture snot tears scarf octopus). Texts and groups are in `CORE` / `HIDDEN` / `GIMMICKS` / `EXPERIMENTAL`, the modes in `MODES` (help.js) and `MODE_FT` (lab.js).

## Body FX (experimental, taken over from the Body FX version)

| Function | How |
|---|---|
| 💧 Snot strings | Index fingertip on a nostril and pull → a snot string follows the finger; hold still ~1.5 s → that's the end. It swings with your head (rope physics), headbang → pinwheel; wipe sideways under the nose → swept away |
| 😢 Tears | Same from just under an eye, drawn as a wavy line; wipe across it with your hand → gone |
| 🧣 Magic scarf | Open mouth → a cloth corner peeks out; pinch it near the lips and pull → rainbow scarves keep coming; open hand → it flutters away |
| 🐙 Octopus paint | One hand at each ear + puffed cheeks → paint sprays from your mouth in the pen color (turn your head to aim); splats are part of the drawing (undo / clear work) |

Test key **G** = pinwheel spin. Thresholds: the “body FX” block in `CFG` (`static/lab.js`); meters “headbang / puff / ears” in the **D** panel.

## Tuning

- Press **D** for a panel with live tracking values (mouth, blink, motion, pucker, color pick, thumbs, shoulders…) and their thresholds (red marks).
- Face tracking points are hidden by default; you can turn them on in the panel.
- **C** = recenter cursor. Test keys: Space (nose touch), E (eraser), Z (undo).
- All thresholds live in `CFG` at the top of `static/main.js` (solo) and `static/game.js` (game).

## Structure

```
index.html            Solo drawing page — the file Live Server opens
game.html             Nose Draw Party (multiplayer game)
app.py                Flask server (serves both pages + save API)
static/core.js        Shared: MediaPipe tracking, gesture helpers, body points, eyedropper, sounds
static/main.js        Solo drawing logic
static/game.js        Party game: rooms, phases, shared canvas, eating & scoring
static/game.css       Party game styles
static/style.css      Styles
drawings/             Finished drawings (Flask mode)
```

Solo layers: mirrored live camera (bottom) → drawing → cursor & color picker → toolbar → finger pointer.
The pen tip sits on your nose in the mirror; the eraser sits on your mouth. (Switch to "Amplified" in the D panel to draw far with small movements.)

Tracking runs in the browser with Google MediaPipe (Face / Hand / Pose Landmarker).
No video is sent to the server, so it reacts in real time; the Python server only serves the page and saves drawings.
