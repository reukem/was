## 2024-05-18 - [Vite Config Secret Exposure]
**Vulnerability:** The `vite.config.ts` file was unconditionally exposing the `GEMINI_API_KEY` via `define` directive, meaning the secret would be compiled into the frontend bundle in production environments.
**Learning:** In Vite configurations where a legacy environment definition was made (`process.env.API_KEY`), simply removing the `define` key can cause applications to crash with `ReferenceError: process is not defined` if any module explicitly depends on it.
**Prevention:** Rather than fully removing `define` or exposing it unconditionally, strictly use environment condition checks (`mode === 'development' ? ... : JSON.stringify('')`) to safely supply the values only to local developers while nullifying them for production builds.
