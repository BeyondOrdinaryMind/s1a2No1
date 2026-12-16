# PHASE 4 CANDIDATE — fixes from Phase 3 (base: ICE's `index.html` dca12e78…)
Not merged to `main`. For ICE review → commit to `claude/character-engine`.

## Files (git blob SHA-1)
| file | bytes | SHA-1 |
|---|---|---|
| index.html | 372380 | `7d664e97ebd12d4de132ecc826b97b2618823594` |
| sw.js | 1218 | `d0f3365fcbc8f1cf7959f7d9dd781f0e9c032122` |
| manifest.json | 650 | `355585814025fb238f8de56374ded6ad30682abe` |
| icon-180.png | 9592 | `abacfe3faa4d40fd6925d8759373e07b6f8261d0` |
| icon-192.png | 9990 | `267b5d37abb9c535dde7c406aa7b59e758227c09` |
| icon-512.png | 17470 | `b6d085a81c62a2f024099efe3358b7c165156901` |
| icon-maskable-512.png | 17317 | `b25370143c8ab6937a6897cae6362417517c2158` |
`three.min.js` (r152) is unchanged from ICE's package (`9b710208dc42d1a2050576d0632791ab572c2778`).

## Changes
1. **Fix 7b**: blocked/stuck walking target now cleared (`moved` measured by real displacement). 
2. **Real `manifest.json`** + icons 180/192/512/maskable-512 (link is static; blob manifest only used if a custom icon is uploaded). `sw.js` v13 pre-caches them (still prefix `bom-s1a2no1-`, other caches untouched).
3. **Mobile HUD toggle** (☰, top-left of the playfield): mission card/floor tabs collapse; hidden by default below 600 px.

## Re-test (headless Chromium, real Three.js r152, SwiftShader GL, 390/768/1366 wide)
- 7b target behind counter: player stops, target cleared → **PASS** (was FAIL).
- 9c/9b2 manifest.json: valid JSON, `display: standalone`, icons 192/512/512 load (HTTP 200, correct pixel size) → **PASS** (was FINDING). `link[rel=manifest]` is no longer `blob:`.
- 8g HUD toggle: hidden by default on mobile, toggles on tap → **PASS**.
- Tap-to-walk through the WebGL raycast: 26/100 synthetic canvas points on mobile (29/100 desktop) set a walkable target → **PASS**. (Real finger taps on the lower playfield are often swallowed by overlays — see open items.)
- Talk animation alternates mouth over time (2 states in 1 s) → **PASS** (an earlier single-instant check read 0 by timing).
- Everything else re-run on the new package: layers, 64×64, 8 directions, 5 states, 17 NPC/4 floors under WebGL, collision (12,000 steps), joystick, offline reload with WebGL, regression of all tabs/CA Pro/saved looks → **PASS**, 0 JS errors.
- Privacy scan: 0 real names, 0 CBL/Prescreen/Smart Serve/Income Module/Internal Use, 0 API keys.

## Open items (not fixed here)
- **Walk cycle** still 3 distinct frames of 4 (Studio stride rounds to 0,2,0,-2). Needs a change inside the sprite code (leg-lift on passing frames).
- **Mobile controls overlap**: joystick, interaction/prompt/RPG buttons and toasts still cover the lower playfield; consider smaller/semi-transparent controls.
- **NOT TESTED**: real iPhone/Android (FPS, battery, Add-to-Home-Screen, real Chrome install prompt), file downloads, Gemini chat.

## ICE verification
Original SHA-256 manifest: 8/8. Inline JavaScript syntax: 16/16; service worker syntax passed. Restored matching local Three.js r152 dependency. Limited keyword scan passed; full privacy and regression review and real-device testing remain pending. Chromium invocation timed out. Not approved for public release.
