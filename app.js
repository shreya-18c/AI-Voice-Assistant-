(() => {
  const toggleBtn = document.getElementById("toggleBtn");
  const speakBtn = document.getElementById("speakBtn");
  const statusEl = document.getElementById("status");
  const transcriptEl = document.getElementById("transcript");
  const replyEl = document.getElementById("reply");

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;
  let listening = false;
  let lastReply = "";

  const setStatus = (text) => {
    statusEl.textContent = text;
  };

  const speak = (text) => {
    if (!window.speechSynthesis) {
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    utter.pitch = 1;
    window.speechSynthesis.speak(utter);
  };

  const handleIntent = (input) => {
    const text = input.toLowerCase();
    if (text.includes("time")) {
      const now = new Date();
      return `It is ${now.toLocaleTimeString()}.`;
    }
    if (text.includes("date") || text.includes("today")) {
      const now = new Date();
      return `Today is ${now.toLocaleDateString()}.`;
    }
    if (text.includes("help")) {
      return "You can ask about the time, date, or say open settings.";
    }
    if (text.includes("open settings")) {
      return "Opening settings isn't available in the browser yet, but I can guide you.";
    }
    return "I heard you. Try asking the time or date.";
  };

  const startListening = () => {
    if (!recognition) {
      setStatus("Speech recognition not supported in this browser.");
      return;
    }
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.start();
    listening = true;
    toggleBtn.textContent = "Stop Listening";
    setStatus("Listening...");
  };

  const stopListening = () => {
    if (recognition && listening) {
      recognition.stop();
    }
    listening = false;
    toggleBtn.textContent = "Start Listening";
    setStatus("Idle");
  };

  if (recognition) {
    recognition.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const chunk = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          const finalText = chunk.trim();
          transcriptEl.textContent = finalText;
          const response = handleIntent(finalText);
          replyEl.textContent = response;
          lastReply = response;
          speak(response);
        } else {
          interim += chunk;
          transcriptEl.textContent = interim.trim();
        }
      }
    };

    recognition.onerror = (event) => {
      setStatus(`Error: ${event.error}`);
      stopListening();
    };

    recognition.onend = () => {
      if (listening) {
        listening = false;
        toggleBtn.textContent = "Start Listening";
        setStatus("Idle");
      }
    };
  } else {
    setStatus("Speech recognition not supported in this browser.");
  }

  toggleBtn.addEventListener("click", () => {
    if (listening) {
      stopListening();
    } else {
      startListening();
    }
  });

  speakBtn.addEventListener("click", () => {
    if (lastReply) {
      speak(lastReply);
    }
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Service worker registration is optional for this demo.
      });
    });
  }
})();