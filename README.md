# NO MERCY v1.5.0

Unofficial browser card game with private 2–8 player rooms, computer opponents, custom rules, UNO calls, hand history, and mobile landscape play.

v1.5 adds realistic card movement: staggered dealing, face-down draws with a reveal into your hand, curved plays onto the discard pile, and smooth fan rearrangement. Card animations can be switched off from the in-game menu; system reduced-motion preferences are respected.

- [Setup and release instructions](no_mercy_multiplayer/README.md)
- [Rules and adaptations](no_mercy_multiplayer/RULES.md)
- [Animation checks and limits](no_mercy_multiplayer/ANIMATION-QA.md)
- [Earlier v1.4 review fixes](no_mercy_multiplayer/QA-REPORT.md)

## Run locally

    cd no_mercy_multiplayer
    npm install
    npm test
    npm run test:online
    npm start

Open http://localhost:3000.

## Update Render

Upload this root README.md and the whole no_mercy_multiplayer folder at the ROOT of the GitHub repository, commit, and deploy the latest commit. Render root directory: no_mercy_multiplayer. Start command: npm start. Include the new public/card-motion.js and public/card-motion.css and updated app.js, index.html and sw.js. Close old game tabs and reopen after deployment.

Online rooms and records are in memory: restarting or deploying the server clears them. A disconnected seat is reserved briefly for reconnecting. Local computer matches belong to their browser tab. Export hand records before leaving if you want to retain them.

This is a fan-made project, not affiliated with or endorsed by Mattel. Local checks do not certify all physical devices or concurrent-room capacity. Uploading the release is separate from confirming a live deployment.
