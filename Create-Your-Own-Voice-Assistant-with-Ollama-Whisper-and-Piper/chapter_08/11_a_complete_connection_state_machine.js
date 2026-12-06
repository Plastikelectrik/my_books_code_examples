const ConnectionState = { IDLE: "idle", CONNECTING: "connecting", STREAMING: "streaming", CLOSING: "closing" };
let currentState = ConnectionState.IDLE;

async function startStreaming() {
  if (currentState !== ConnectionState.IDLE) {
    console.warn("Already connecting or streaming, ignoring");
    return;
  }
  currentState = ConnectionState.CONNECTING;
  socket = new WebSocket(`wss://${location.host}/ws/voice?token=${token}`);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = reject;
  });
  currentState = ConnectionState.STREAMING;
  // ... start MediaRecorder as before
}

function stopStreaming() {
  if (currentState !== ConnectionState.STREAMING) return;
  currentState = ConnectionState.CLOSING;
  mediaRecorder.stop();
  socket.close();
  currentState = ConnectionState.IDLE;
}
