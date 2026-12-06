let wakeWordEnabled = true;

document.getElementById("muteToggle").addEventListener("click", () => {
  wakeWordEnabled = !wakeWordEnabled;
  document.getElementById("muteToggle").textContent = wakeWordEnabled ? "Listening" : "Muted";
});

// In checkVolume(), guard the trigger:
// if (rms > threshold && !isRecording && wakeWordEnabled) { ... }
