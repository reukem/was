## 2024-03-21 - Remove Process Env Defines from Vite
**Vulnerability:** The Vite configuration was injecting `env.GEMINI_API_KEY` directly into the client bundle via `define`, potentially exposing secrets if they were loaded in the build environment.
**Learning:** Completely removing the `process.env` properties from the `define` section can cause `ReferenceError: process is not defined` crashes in downstream modules that might probe for the variable's existence. The application safely handles BYOK in `localStorage`, so removing the define would be fine if it weren't for downstream dependencies probing.
**Prevention:** Replace the define values with an empty string (`JSON.stringify('')`) rather than deleting the key entirely.
