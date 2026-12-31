# s1a2No1
### Local AI review build

Use synthetic cases only. Run Node 24 with npm ci in the repository directory. Download the Apache 2.0 [Qwen3 0.6B Q8_0 GGUF](https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/resolve/23749fefcc72300e3a2ad315e1317431b06b590a/Qwen3-0.6B-Q8_0.gguf) separately. Verify SHA256 9465e63a22add5354d9bb4b99e90117043c7124007664907259bd16d043bb031.

Run `node local.mjs /absolute/path/to/model.gguf` and visit http://127.0.0.1:8765/ on the same computer. Use a dedicated browser profile. Only this origin supports inference. The static build retains the explicit training workflow buttons. Free text cannot execute those commands. AI replies can be inaccurate or outside the assigned scope. No live banking access. Run `node verify.cjs` with Chromium installed and the server running to check the browser integration.

For a private copy run `node personal.mjs /private/names.private.json /private/empty-directory`. Both paths must be outside the repository. The JSON maps each ID from roles.json to a display name. Keep the entire output private, use a separate browser profile, and run npm ci and the server from that directory. Never publish generated HTML, saved cases or screenshots containing private details.
