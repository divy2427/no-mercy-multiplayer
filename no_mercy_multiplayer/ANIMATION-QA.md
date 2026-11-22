# Animation validation — v1.5.0

Date: 22 November 2026. Adds visual effects to the v1.4.0 application; game rules and server protocol remain the same.

Implemented: staggered opening deal, curved lift/tilt/settle movement, face-down-to-face-up own arrivals, face-down opponent draws, public opponent plays, local Discard All extras, and retained-card fan repositioning. Draw/penalty counts are authoritative and update immediately. Long draws show up to 12 flight cards and fade additional own arrivals. Hand exchanges refresh/fade rather than inventing deck draws.

Checks completed:

- Existing 16 rule, 12 custom/history and 9 review regression groups passed, including seeded complete-game simulations and conservation checks.
- Existing layout bounds checks passed.
- Eight new animation regression groups passed: initial deal versus resume; revision gaps; final-card play actor; draw gains and UNO penalties; Mercy boundary; hand exchanges versus draws; rotated coordinates; exact flight endpoints. Planning does not mutate game state.
- All 13 isolated-server WebSocket acceptance groups passed. Final online test hand used eight clients and completed in 47 accepted actions. No server or rules changes were required for motion.
- Browser: initial solo deal created 28 flight cards, including seven private face reveals and only backs for opponents. Played 0 animated exactly one public card and did not invent deck draws after the hand pass.
- Browser: turning animations Off created all seven hand cards with zero ghosts and zero hidden arrivals. Turning On and taking a 16-card penalty produced 12 flight visuals and the exact 23-card hand. No browser script errors were reported.
- Browser: portrait fallback used the correct 390 x 844 rotated stage; resize cleanup left zero ghosts and zero hidden arrivals. Landscape viewport 844 x 390 was also checked.
- The online browser deal check was interrupted by a closed test tab; network reliability evidence is the separate passing WebSocket suite. No completed online browser match is claimed for this release.

The system reduced-motion branch is implemented but the OS preference was not changed during testing. A physical handset performance benchmark was not conducted. Screenshots capture individual animation frames, not a video.

Deploy the complete archive, close old tabs and reopen. The release has not been pushed to GitHub or deployed to Render during this task.
