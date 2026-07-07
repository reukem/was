## 2025-03-08 - [Vite Config Empty String Secret Pattern]
**Vulnerability:** The `vite.config.ts` was leaking the backend `GEMINI_API_KEY` into the frontend build.
**Learning:** In Vite configurations, unconditionally removing or hiding secrets by deleting them from the `define` object can cause downstream modules referencing `process.env` to fail with a `ReferenceError: process is not defined`. This project has this specific pattern where `process.env` strings need to be present to prevent crashes but empty string to prevent secret leaks in production.
**Prevention:** Always conditionally replace secret values with empty strings (`mode === 'development' ? JSON.stringify(env.KEY) : JSON.stringify('')`) rather than completely removing the definition in Vite's `define` config.
