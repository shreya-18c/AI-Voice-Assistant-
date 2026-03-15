# Browser Voice Assistant (No Backend)

This is a lightweight, browser-only voice assistant that runs entirely on the client. It uses the browser's built-in Speech Recognition and Speech Synthesis APIs, so you do not need a server or backend.

## Features
- Push-to-talk voice input
- Live transcript
- Spoken responses
- Works on desktop and mobile browsers
- One URL can open it everywhere (when hosted)

## Files
- `index.html` - UI markup
- `styles.css` - styling
- `app.js` - voice logic + simple intents
- `manifest.json` - PWA metadata
- `sw.js` - optional service worker for caching

## Run Locally
> Microphone access works only on `https` or `localhost`.

1. Open PowerShell
2. Go to the project folder:
   ```powershell
   cd "C:\Users\dell\OneDrive\Documents\New project"

# Core Technologies

- HTML5 (structure)
- CSS3 (styling)
- Vanilla JavaScript (logic)
- Browser APIs / Web Platform Features

# Web Speech API (speech-to-text):
- SpeechRecognition / webkitSpeechRecognition used in C:\Users\dell\OneDrive\Documents\New project\app.js
# Web Speech API (text-to-speech):
- speechSynthesis + SpeechSynthesisUtterance used in C:\Users\dell\OneDrive\Documents\New project\app.js
#Service Worker API (offline caching):
- navigator.serviceWorker and cache logic in C:\Users\dell\OneDrive\Documents\New project\sw.js
## Cache API (asset caching):
- caches.open, caches.match, caches.delete in C:\Users\dell\OneDrive\Documents\New project\sw.js
# Web App Manifest (PWA metadata):
_ manifest.json in C:\Users\dell\OneDrive\Documents\New project\manifest.json
# Libraries

- None. This project uses no external libraries or frameworks.
This is a client‑side voice assistant that runs fully inside the browser. It listens to your voice, converts it to text, decides what you want (intent), then speaks back a response—all without a backend server.

# Tech Stack

HTML/CSS – UI layout and styling
JavaScript – main logic and flow
Web Speech API
SpeechRecognition (speech‑to‑text)
SpeechSynthesis (text‑to‑speech)
Optional PWA pieces
manifest.json for app‑like behavior
sw.js for offline caching
End‑to‑End Flow (How it Works)

User clicks “Start Listening”

# Browser microphone permission is requested.
Speech‑to‑Text (STT)

The browser’s SpeechRecognition listens to audio.
It converts your voice into text in real‑time.
Intent Handling

The text is passed into a simple handleIntent() function.
It checks keywords like “time”, “date”, “help”.
Generate Response

Based on intent, the assistant prepares a reply.
Example: if you say “What time is it?” it uses new Date().
Text‑to‑Speech (TTS)

The response is spoken out loud using SpeechSynthesis.
UI Update

The transcript and response are shown on screen.
Data Flow Diagram (simple)

# Mic → SpeechRecognition → Text → Intent Logic → Response → SpeechSynthesis + UI

Why no backend is needed

Speech recognition and speech output are handled by the browser.
All logic stays on the device.
No API calls required.
Limitations (important)

Works best in Chrome/Edge.
Safari has limited SpeechRecognition support.
No deep system actions (like opening phone settings) unless you build a native app.
How to extend in future
If later you want app integration:

Replace handleIntent() with calls to your backend or AI model.
Use the same UI as a WebView inside a mobile app.
Add real actions (calendar, reminders, device controls).