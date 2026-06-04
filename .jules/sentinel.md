## 2026-06-04 - [Critical Vite Config Secret Leak]
**Vulnerability:** The `vite.config.ts` was reading `.env` variables and injecting `GEMINI_API_KEY` into the client-side bundle using the `define` directive, effectively exposing the secret API key to the frontend.
**Learning:** Never inject server-side secrets into the client-side bundle via Vite's `define` directive.
**Prevention:** When removing exposed secrets from Vite's `define` configuration, replace the value with an empty string (`JSON.stringify('')`) rather than completely deleting the key. This prevents potential `ReferenceError: process is not defined` crashes in downstream modules that might probe for the variable's existence.
