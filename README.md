# NO MERCY v1.6.0

Dark card-table game with mobile landscape play, custom rooms, local computer opponents and completed-hand records.

## Upload this release

1. Extract the ZIP. It contains a root `README.md` and the `no_mercy_multiplayer` folder.
2. Open the ROOT of your GitHub repository. Choose **Add file > Upload files** and upload BOTH the root README.md and that entire folder.
3. Commit the upload, then use **Render > Manual Deploy > Deploy latest commit**.
4. Once Live, close old game tabs, reopen the site and create a NEW room.

Keep the path `no_mercy_multiplayer/public/index.html`; do not create a second nested `no_mercy_multiplayer` directory.

Upload the whole folder, including **server.js**, **public/engine.js**, **public/room-tools.js**, the NEW **public/table.css** and **public/table-layout.js**, and the existing **public/fonts/** folder. Updating only the stylesheet will not enable custom online rules or history. Matching files are replaced and new files are added; no manual deletion is required.

The archive contains one README.md and a separate RULES.md. Do not restore an old README.txt.

## Learn to play (v1.6)

Choose **New here? Learn to play** from the lobby. No name or room code is required. This opens 12 guided practice lessons on the existing animated table:

1. Match a colour.
2. Match a number across colours.
3. Draw through a mismatch and play the specific card found.
4. Skip the opponent.
5. Stack a higher draw penalty.
6. Play a Wild and choose a colour.
7. Use Discard All on your own matching cards.
8. Play a 7 and choose a hand to swap.
9. Play a 0 and pass every active hand.
10. Choose a Roulette colour and keep every revealed card.
11. Call UNO before playing from two cards.
12. See Mercy stop drawing exactly at 25 cards.

The coach highlights the required control, explains the result and waits for **Next**. **Retry** resets the current lesson; **Exit** returns to the lobby. Completion offers **Play computer match** or **Learn again**. Practice uses the standard rules, ignores the custom-room settings and uses the same rules engine as real games. It runs locally; no online room or practice hand record is created. Progress is kept only while this practice session remains open; refreshing or exiting restarts it.

Upload the new **public/tutorial.js** and **public/tutorial.css** with the updated app.js, index.html and sw.js, or replace all files using the complete archive. See TUTORIAL-QA.md for the validation record.

## Realistic card motion (v1.5)

Cards lift from the deck, turn face up into your hand, and settle into the sorted fan. Playing a card moves it from its actual hand position onto the discard pile. Opponents draw face-down cards; only their publicly played card is shown face up. The opening deal is staggered around the table. Retained cards slide into their new positions, and Discard All gathers matching cards into the pile.

Open the in-game menu and choose **Card animations: On/Off** to save your preference on this browser. System reduced-motion preferences disable flights. Resizing, leaving, reconnecting or hiding the tab cancels in-flight visuals cleanly. Animations never authorize or delay a server move. Long penalties use a short burst of up to 12 flying cards, while the actual hand and count remain exact; remaining arrivals fade in. A 0-pass or 7-swap refreshes the received hand rather than pretending it came from the deck.

Upload the new **public/card-motion.js** and **public/card-motion.css** along with the updated app.js, index.html and sw.js. The full archive includes all required files and the existing v1.4 server/rules fixes. Close old game tabs after deployment.

## Mobile landscape

Gameplay fills one landscape screen: opponents around the table, discard in the center, and a sorted, overlapping card fan across the bottom. Cards are grouped by colour and value. Every corner label remains exposed without dragging; larger hands use balanced fans with smaller cards. Next hand appears above the cards. The small menu at the top right contains Rules, History and Leave room.

Turn the phone sideways to play. If auto-rotate is disabled, the game itself turns sideways so you can still hold the phone in landscape. The lobby stays upright. The fullscreen icon requests fullscreen and landscape orientation where supported; browser support varies.

Checked at browser viewport sizes 844 x 390, 568 x 320 and 390 x 844, including eight-player seating and the sideways history dialog. These are browser checks, not physical-device testing.

## Customize a room or computer match

Enter a name, expand **Customize rules**, and choose settings before creating the room or pressing **Play vs computer**.

- Enable or exclude each number type (0-9).
- Enable or exclude Draw 2, Draw 4, Skip, Reverse, Discard All and Skip Everyone.
- Set total copies of EACH wild type from 0 to 20: Wild Reverse +4, Wild +6, Wild +10 and Color Roulette. Zero removes that type.
- Deal 3-12 cards per player.
- Set the Mercy threshold from 10 to 50 cards; it must exceed the starting hand size.
- Toggle draw stacking, 7 swaps and 0 passes independently. A 7 or 0 remains an ordinary number when its special rule is off.
- Use **Reset standard rules** to restore the standard 168-card configuration.

The deck preview shows its size, starting-hand size and player capacity. At least one number type must be enabled. A number is reserved for the opening discard, so a custom deck cannot accidentally deal all its number cards into hands.

A valid deck must support at least two players. Its maximum capacity is the smaller of 8 or `floor((deck size - 1) / starting cards)`. A smaller deck may therefore support fewer than eight players. The app rejects invalid settings and too many computer opponents; the server also enforces the room limit.

Settings are fixed for that room and are shared with guests and reconnecting players. The in-room **Rules** button shows the exact active configuration above the standard-rule reference. Create a new room to use different settings.

Number copies and enabled colored-action copy counts keep their standard distribution. Wild counts are adjustable individually. The standard inventory and rules are in RULES.md.

## Hand record and chart

Open **History** from the room bar. A completed hand records its hand number, winner, points earned, victory type, match number and completion time.

The chart shows the most recent 12 completed hands, colored by winner. The table keeps the latest 100 records, newest first. Points are recorded even when the optional 1000-point victory mode is off; they are hand statistics in that mode, not a different win condition.

Use **Download CSV** to keep all stored records. Exported completion times are UTC. Starting another hand keeps the history. Starting a new scored match resets live match scores but keeps earlier hand records with their match numbers.

Mercy bonuses remain counted if an eliminated player leaves before the hand ends. A win caused by another active player leaving is recorded as **Last standing**, rather than incorrectly claiming a Mercy elimination.

## Online and computer play

Online rooms support 2-8 players with the standard deck. The host shares a six-character room code and deals once enough players have joined. Reconnection restores the same seat, hand, rules and records while the server still retains that room.

Computer matches support 1-7 opponents, subject to the selected deck's capacity. They run in the browser using the same rules engine and do not need a game-server connection after the assets load. The installed app cache can also reload those assets after a successful online visit.

UNO calling, missed-call catching, all No Mercy actions, optional scoring and next-hand play remain available.

## Run locally

From `no_mercy_multiplayer/`:

    npm install
    npm test
    npm start

Open http://localhost:3000. Do not open index.html directly. No new npm dependencies or API keys are required for this release.

## Review fixes and validation

See QA-REPORT.md for findings, changes, evidence and remaining limits.

Run `npm test` for deterministic engine, customization, history, fan-layout and review regressions. Run `npm run test:online` for real WebSocket clients against an isolated local server (the test starts and stops it automatically). No new dependencies are needed.

This release clarifies Color Roulette, Discard All and scoring, including a worked 579-point example. It also adds secure random room codes, shared name validation, duplicate-name rejection, stale-action rejection and expiring disconnected seats. A replacement guest can join between completed hands. The existing card fan remains.

Upload the WHOLE folder including server.js, engine.js, app.js, room-tools.js, the new hand-csv.js and sw.js. The online protocol now checks the table revision on actions; old game tabs must be closed and reopened after deployment. Do not mix old and new files.

## Record lifetime and deployment limits

Online rooms and their records are stored in server memory. A server restart or deployment clears them. A browser refresh can resume an online room if it still exists and the two-minute reconnect reservation has not expired. Explicit departures release a seat immediately.

Computer matches and their records belong to the current tab session. Refreshing the page or starting a different room resets them. Export the CSV before leaving or refreshing if you want to retain the records. This release does not add a database or cloud history.

The ZIP is a tested release package, not confirmation of a live deployment. Upload and deploy it to update your Render site.
