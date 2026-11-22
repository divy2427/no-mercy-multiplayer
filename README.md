# NO MERCY v1.6.0

Unofficial browser card game with private 2–8 player rooms, computer opponents, custom rules, UNO calls, animated cards, hand history and mobile landscape play.

New in v1.6: **Learn to play** opens a 12-lesson guided practice game. Players learn by making real moves, with highlighted controls, feedback, Retry and Exit. Completion leads into a computer match. No name or online room is required for practice.

- [Setup, tutorial and release instructions](no_mercy_multiplayer/README.md)
- [Rules and adaptations](no_mercy_multiplayer/RULES.md)
- [Tutorial validation](no_mercy_multiplayer/TUTORIAL-QA.md)
- [Animation validation](no_mercy_multiplayer/ANIMATION-QA.md)
- [Earlier QA fixes](no_mercy_multiplayer/QA-REPORT.md)

## Run locally

    cd no_mercy_multiplayer
    npm install
    npm test
    npm run test:online
    npm start

Open http://localhost:3000.

## Update Render

Upload this README.md AND the complete no_mercy_multiplayer folder at the ROOT of your GitHub repository, commit and deploy the latest commit. Render root directory: no_mercy_multiplayer. Start command: npm start. Include public/tutorial.js, public/tutorial.css and the updated app.js, index.html and sw.js. Close old tabs and reopen after deployment.

Rooms and records remain in server memory; restarting or deploying clears them. Local games and tutorial progress belong to the current browser session. Export hand records before leaving if needed. Practice lessons do not create hand records.

This is a fan-made project, not affiliated with or endorsed by Mattel. The supplied QA files distinguish local test evidence from device and deployment limits.
