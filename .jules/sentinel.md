## 2024-07-01 - [Critical] Fix API Key exposure in Vite configuration
**Vulnerability:** The `define` block in `vite.config.ts` was inappropriately injecting server-side secrets (`GEMINI_API_KEY`) into the client-side bundle via `process.env`.
**Learning:** This exposes sensitive API keys to the browser.
**Prevention:** Rather than simply deleting the key, replacing it with an empty string (`JSON.stringify('')`) mitigates the risk while preventing potential `ReferenceError: process is not defined` errors from downstream modules that might probe for the variable's existence.
