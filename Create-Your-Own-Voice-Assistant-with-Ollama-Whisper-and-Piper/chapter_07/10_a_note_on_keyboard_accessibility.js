document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !e.repeat) startRecording();
});
document.addEventListener("keyup", (e) => {
  if (e.code === "Space") mediaRecorder.stop();
});
