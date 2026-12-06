const audioQueue = [];
let isPlaying = false;

function enqueueAudio(blob) {
  audioQueue.push(blob);
  if (!isPlaying) playNext();
}

function playNext() {
  if (audioQueue.length === 0) {
    isPlaying = false;
    return;
  }
  isPlaying = true;
  const blob = audioQueue.shift();
  const audio = new Audio(URL.createObjectURL(blob));
  audio.onended = playNext;
  audio.play();
}

// In the WebSocket onmessage handler:
socket.onmessage = (event) => {
  if (typeof event.data !== "string") {
    enqueueAudio(event.data);
  }
  // ... JSON handling for partial transcripts unchanged
};
