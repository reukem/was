## 2024-05-19 - Missing Input Length Limits
**Vulnerability:** API key inputs and chat inputs lacked length limits (`maxLength`), allowing users to paste excessively large strings.
**Learning:** This exposes the application to client-side DoS (by consuming excessive memory in React state) and risks sending massive payloads to external APIs (Gemini/ElevenLabs).
**Prevention:** Always enforce `maxLength` attributes on user-facing inputs, especially those tied to state or external API requests.
