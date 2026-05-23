
## 2024-05-23 - Add Input Length Limits to Prevent Client-Side DoS
**Vulnerability:** User inputs for API keys (`SettingsModal.tsx`) and the chat feature (`App.tsx`) lacked maximum length constraints (`maxLength`).
**Learning:** Without length restrictions, users (or malicious scripts) could paste massive amounts of text into these fields. This can cause severe client-side performance issues (UI freezing, excessive memory usage), lead to excessively large payloads sent to external APIs (like Gemini), and result in high token usage or outright request rejection.
**Prevention:** Always enforce strict validation and reasonable length limits (`maxLength` for HTML inputs/textareas) on any client-facing inputs that process data locally or forward it to backend/external services.
