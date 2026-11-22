# Tutorial validation — v1.6.0

Date: 22 November 2026. Guided practice added to the v1.5 animated game. Online server and game engine remain unchanged.

## Completed checks

- Eight new tutorial regression groups pass. They cover 168-card conservation and uniqueness for all 12 setups, the complete course, incorrect input and premature advancement, the real forced-draw sequence, UNO arming, Roulette for every chosen colour, exact Mercy elimination and retry/restart.
- All existing rule, customization, history, review, layout and animation checks pass.
- All 13 WebSocket acceptance groups pass. The final eight-client online hand completed in 137 accepted actions. No online rules changes were required by the tutorial.
- In the browser, all 12 lessons were played using real buttons/card controls. Colour selection, swap target selection, two-stage drawing, UNO arming, completion and transition into a normal computer match were verified.
- The Retry action returned a solved lesson to its original cards and progress. Exit returned to the ordinary lobby. Entering a computer match removed the tutorial coach and tutorial layout.
- Browser checks covered 844 x 390 and 568 x 320 layouts plus the existing sideways fallback. Instruction, Next, Retry and Exit controls remained visible. An opponent seat was moved down to keep it clear of the instruction panel.
- Browser script-error check returned no errors.
- New card-colour helper text explains the tutorial instruction inside a colour dialog. Success and completion use lesson-specific status text rather than suggesting that a paused coach is taking a normal turn.

## Boundaries

Practice scenarios are deliberately arranged and paced by the learner. They teach standard rules, not every possible custom-room variation. Bots do not take timed turns during lessons. Practice does not award match points or produce exported hand history. Refreshing or leaving loses the current lesson progress; Learn again restarts from lesson one.

Phone checks are browser viewport tests, not physical handset certification. The existing system reduced-motion preference and animation toggle apply to practice. No new physical-device, load or concurrency limit certification is claimed.

The complete archive includes the new tutorial assets, updated UI, cache version and all previous game features. It has not been uploaded or deployed during this task.
