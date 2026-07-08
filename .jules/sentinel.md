## 2024-05-15 - [Exposed Secrets in Vite Configuration]
**Vulnerability:** Hardcoded or environment variables containing secrets like API keys were being globally injected into the client bundle via Vite's `define` configuration, leading to exposure of secrets in the production build.
**Learning:** When modifying Vite's `define` configuration to hide exposed secrets (e.g., `process.env.API_KEY`), simply removing the key can cause `ReferenceError: process is not defined` crashes in downstream modules that expect it.
**Prevention:** Replace the value conditionally (`mode === 'development' ? JSON.stringify(env.KEY) : JSON.stringify('')`) to prevent crashes while securing production builds.
