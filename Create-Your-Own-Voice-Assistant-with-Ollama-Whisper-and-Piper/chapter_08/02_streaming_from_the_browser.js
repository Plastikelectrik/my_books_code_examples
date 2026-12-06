let socket;

async function startStreaming() {
  socket = new WebSocket("wss://" + location.host + "/ws/voice");
  await new Promise((resolve) => socket.onopen = resolve);

  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  mediaRecorder = new MediaRecorder(stream, { mimeType: "audio/webm;codecs=opus" });
  mediaRecorder.ondataavailable = (e) => {
    if (e.data.size > 0 && socket.readyState === WebSocket.OPEN) {
      socket.send(e.data);
    }
  };
  mediaRecorder.start(250);  // fire ondataavailable every 250ms
}

function stopStreaming() {
  mediaRecorder.stop();
  socket.close();
}
