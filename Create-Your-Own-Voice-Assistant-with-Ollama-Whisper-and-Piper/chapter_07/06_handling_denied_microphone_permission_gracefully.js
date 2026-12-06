async function startRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    // ... proceed as before
  } catch (err) {
    document.getElementById("status").textContent =
      "Microphone access denied. Check your browser's site permissions.";
  }
}
