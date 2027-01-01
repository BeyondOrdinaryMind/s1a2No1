# Acceptance checks on bom-semantic-desks

The branch remains in draft. Use synthetic data only. This review covers Chromium on Linux with the local server. It does not establish readiness for real banking data.

| Check | Result | Scope |
| --- | --- | --- |
| credit-regression.cjs | PASS | 27 assertions including CRM deletion and creation, financial calculations, backup round trips and simulated review limits |
| bank-test.cjs | PASS | 17 different configurations, 680 nonempty sprite renderings, navigation to all NPCs across four Three.js floors, emulated touch joystick and camera drag |
| privacy-test.cjs | PASS | Session-only JSON and encrypted restores, preferences, no observed localStorage calls and reset on reload |
| check-local.mjs | PASS | Local file allowlist, origin, role and input checks, two support referrals |
| product-test.mjs | PASS | Three public KBank product matches, one unrelated request and a role restriction |
| customer-flow.cjs | PASS | Mobile Chromium product search and Customer 360 event |
| evidence-test.mjs | PASS | Numeric filtering unit checks including a false percentage generated during evaluation |
| verify.cjs | PASS | Offline index.html session reload at 390px and 1366px, seven cached assets, 17 roles and CA inference without case mutation |
| npm audit | PASS | Zero reported dependency vulnerabilities at review time |
| analyst-test.mjs and handoff-test.cjs | PASS | Semantic selection of DSCR, LTV, D/E and a deposit referral. For synthetic DSCR 1.13x the calculator reports 13% excess. Under stress at 0.8814x it reports 11.86% shortfall. |
| context-test.mjs | PASS | Typed case summaries, missing denominators, break-even and zero coverage |
| routing-test.mjs | PASS | 64 cross-role requests across four service topics. Destination only, no cross-role advice in these requests. |
| scope-test.mjs with live inference | PASS | 17 sample topics selected the expected role and returned a tool result or generated text. These examples were used during development. |
| Free-form advisory quality | FAIL | Some general responses restate the question or omit useful facts. The previous generative CA responses also misinterpreted ratios. CA now displays model-selected calculations separately from generation. |
| loan-test.mjs | PASS | Four working-capital and investment queries ranked public OD and Term Loan materials by their stated purpose. This does not test eligibility. |
| service-test.cjs | PASS | Missing map destination, map navigation, local training appointment and cash counting |
| private-test.cjs | PASS | Private build rendered the 17 expected headings on floors 1–4 and produced 17 distinct front-facing sprite images |
| Complete role and knowledge validation | NOT TESTED | Institutional approval authority, unseen question coverage and all multi-agent journeys remain unverified. The server runs on loopback and does not authenticate employees. |
| Visual identity and device acceptance | NOT TESTED | Sprite output checks do not verify historical appearance. Physical device installation and production update tests remain open. |

Checks were run during development across review commits. Run all README commands again on a final candidate before release. Do not merge or deploy on the strength of the smoke tests.
