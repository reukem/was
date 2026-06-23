## 2025-02-14 - Fix Vite Secret Injection

**Vulnerability:** The application was inadvertently injecting secrets (GEMINI_API_KEY) directly into the client-side bundle via the `define` directive in `vite.config.ts`. This exposed the API key to anyone who inspected the client-side JavaScript bundle, allowing an attacker to scrape and misuse the secret.

**Learning:** When using Vite's `define` configuration, it blindly replaces any references (like `process.env.API_KEY`) in the source code with the stringified value during the build process. If sensitive environment variables are used in `define`, they become publicly accessible in the final client-side bundle.

**Prevention:** Never inject server-side secrets into the client-side bundle via Vite's `define` directive. Use a Bring Your Own Key (BYOK) pattern (`localStorage.getItem('gemini_api_key')`) for APIs like Gemini and ElevenLabs. If you must remove an existing `define` key that exposes secrets, set its value to an empty string (`JSON.stringify('')`) rather than completely deleting it, preventing potential `ReferenceError: process is not defined` crashes in downstream modules that might probe for the variable's existence.
