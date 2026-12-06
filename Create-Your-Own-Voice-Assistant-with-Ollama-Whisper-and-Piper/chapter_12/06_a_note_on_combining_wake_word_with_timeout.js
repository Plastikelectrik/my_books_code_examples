function onWakeWordHeard() {
  startStreaming();
  setTimeout(() => {
    if (currentState === "streaming") stopStreaming();
  }, 15000);  // hard cap at 15 seconds per utterance
}
