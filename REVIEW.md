# Acceptance checks on bom-local-ai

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
| CA financial explanation | FAIL | Qwen3 0.6B made unsupported claims about cash management. A separate Qwen3 1.7B trial misinterpreted 1.13x as 100% excess. Numeric filtering cannot detect every unsupported conclusion. |
| Complete role and knowledge validation | NOT TESTED | No exhaustive review of all 17 roles, multi-agent service journeys or institutional authority |
| Visual identity and device acceptance | NOT TESTED | Sprite output checks do not verify historical appearance. Physical device installation and production update tests remain open. |

Checks were run during development across review commits. Run all README commands again on a final candidate before release. Do not merge or deploy on the strength of the smoke tests.
