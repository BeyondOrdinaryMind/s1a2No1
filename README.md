# s1a2No1
### Local AI review build

Use synthetic cases only. Use Node 24.5 or later in the Node 24 series. On Linux x64, run `npm ci --ignore-scripts`, `npm run models`, then `npm start`. See START-TH.md. For manual setup, download the Apache 2.0 [Qwen3 0.6B Q8_0 GGUF](https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/resolve/23749fefcc72300e3a2ad315e1317431b06b590a/Qwen3-0.6B-Q8_0.gguf) separately. Verify SHA256 9465e63a22add5354d9bb4b99e90117043c7124007664907259bd16d043bb031.

Run `node setup-model.mjs` to download the pinned [multilingual E5 small](https://huggingface.co/Xenova/multilingual-e5-small/tree/761b726dd34fb83930e26aab4e9ac3899aa1fa78) ONNX model and tokenizer. The installer verifies all three SHA-256 digests before use. For networks with an environment proxy, use `node --use-env-proxy setup-model.mjs` on Node 24. Keep .models and GGUF weights outside Git. Once downloaded, inference runs locally. You can also pass a prepared E5 directory as the second argument after the GGUF path.

Run `node local.mjs /absolute/path/to/model.gguf` and visit http://127.0.0.1:8765/ on the same computer. Use a dedicated browser profile. Only this origin supports inference. The static build retains the explicit training workflow buttons. Free text cannot execute those commands. AI replies can be inaccurate or outside the assigned scope. No live banking access. Run `node verify.cjs` with Chromium installed and the server running to check the browser integration.

For a private copy run `node personal.mjs /private/names.private.json /private/empty-directory`. Both paths must be outside the repository. The JSON maps each ID from roles.json to a display name. Keep the entire output private, use a separate browser profile, and run npm ci, the model setup script and the server from that directory. Never publish generated HTML, saved cases or screenshots containing private details.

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

Run `node evidence-test.mjs` to check numerical output filtering. Numeric checks can withhold unsupported figures in generated prose. CA uses model-selected, read-only calculations with no generated credit decision. It cannot validate the meaning of generated prose or determine whether a financial conclusion is sound. Keep decisions in the training workflow.

The PWA installs the complete seven-file shell before retiring the previous cache. Session-only restores keep data in memory. Installation on physical phones and updating across production releases still require device testing.


### Local inference and service tools

E5 compares the Thai question with the capability descriptions, map labels and loan product descriptions. The highest scoring topic selects the responsible desk, with a minimum cosine similarity of 0.80. This is a development setting, not a calibrated probability. A referral sends the current question only after the user clicks the transfer button. The local server checks permitted case-summary fields independently of the UI. Qwen3 generates free-form replies for general questions and performs constrained digital product selection. Quantitative results, appointment controls, navigation and public product descriptions are displayed as tool output. An appointment stays in the training case.

Run `node scope-test.mjs .models/e5 --live` to exercise the 17 example topics and inspect actual replies. A response alone does not demonstrate quality. Also run `node analyst-test.mjs`, `node routing-test.mjs`, `node context-test.mjs`, `node loan-test.mjs`, `node handoff-test.cjs` and `node service-test.cjs`. The loan comparison uses public KBank descriptions linked in loans.json. It does not determine borrower eligibility.

The private renderer restores role-specific appearance settings from the earlier roster on the current 64 px engine. Run `node private-test.cjs /private/names.private.json /private/build` to check the 17 dialogue headings and sprite outputs. Run `node private-scan.mjs /private/names.private.json` to compare the staged tree with the roster without printing the names. The scan checks literal text in non-binary files. It cannot replace manual review of media, backups or Git history.
