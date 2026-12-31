# s1a2No1
### Local AI review build

Use synthetic cases only. Run Node 24 with npm ci in the repository directory. Download the Apache 2.0 [Qwen3 0.6B Q8_0 GGUF](https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/resolve/23749fefcc72300e3a2ad315e1317431b06b590a/Qwen3-0.6B-Q8_0.gguf) separately. Verify SHA256 9465e63a22add5354d9bb4b99e90117043c7124007664907259bd16d043bb031.

Run `node local.mjs /absolute/path/to/model.gguf` and visit http://127.0.0.1:8765/ on the same computer. Use a dedicated browser profile. Only this origin supports inference. The static build retains the explicit training workflow buttons. Free text cannot execute those commands. AI replies can be inaccurate or outside the assigned scope. No live banking access. Run `node verify.cjs` with Chromium installed and the server running to check the browser integration.

For a private copy run `node personal.mjs /private/names.private.json /private/empty-directory`. Both paths must be outside the repository. The JSON maps each ID from roles.json to a display name. Keep the entire output private, use a separate browser profile, and run npm ci and the server from that directory. Never publish generated HTML, saved cases or screenshots containing private details.

### Checks for the review branch

Run these sequentially while the local server is running. It permits one inference at a time.

- `node credit-regression.cjs` exercises calculations, CRM, portfolio totals, watchlist, KPI, memo, customer timeline separation and backup round trips with synthetic data in a fresh browser context.
- `node check-local.mjs` checks origin and input restrictions, file visibility and two routing requests.
- `node product-test.mjs` tests RB selection from three public KBank product pages and an out-of-scope question. The source URLs are in products.json. Review source pages for changes before any public deployment.
- `node verify.cjs` exercises the offline shell at two viewport sizes and invokes CA inference. A successful response verifies connectivity only. Financial meaning and role boundaries still need independent review.

Use the CRM 360° control to review a case and its last 50 referral and product events. These events are included in backups. They record the role IDs, time and matched product without storing the chat transcript. Forwarding a question to another desk requires clicking the transfer control. At RB type a synthetic customer need, then press the product search button.

- `node customer-flow.cjs` drives the RB search button and verifies the source link and CRM event at 390px.
- `node bank-test.cjs` renders all four floors, checks sprite output and routes to each NPC, then exercises Chromium touch controls.
- `node privacy-test.cjs` checks session-only restore for both JSON and encrypted backups. In this mode settings and restored data live in memory until refresh.

The training flow uses simulated approval limits. Changes to financial inputs invalidate analysis and pending endorsement. The CRM still displays existing approvals. New approvals are recorded through the training workflow. These browser-side controls do not constitute production identity or authorization.

Run `node evidence-test.mjs` to check numerical output filtering. The CA response filter can withhold unsupported figures. It cannot validate the meaning of generated prose or determine whether a financial conclusion is sound. Keep decisions in the training workflow.

The PWA installs the complete seven-file shell before retiring the previous cache. Session-only restores keep data in memory. Installation on physical phones and updating across production releases still require device testing.
