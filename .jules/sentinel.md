## 2025-03-08 - [Medium] Missing Input Length Limits
**Vulnerability:** User input fields (chat textarea and API key inputs) lacked `maxLength` constraints, allowing users to paste excessively large strings.
**Learning:** This exposes the application to client-side Denial of Service (DoS) risks (browser UI freezing when rendering massive text blocks) and potential backend/API rate limiting or payload rejection due to excessively large API requests sent to Gemini/ElevenLabs.
**Prevention:** Always implement `maxLength` limits on `<input>` and `<textarea>` fields, especially those bound to external API requests, to mitigate client-side DoS and control payload size.
