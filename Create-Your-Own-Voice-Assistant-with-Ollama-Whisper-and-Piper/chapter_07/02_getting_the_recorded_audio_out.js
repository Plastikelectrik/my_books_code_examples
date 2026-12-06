mediaRecorder.onstop = () => {
  const audioBlob = new Blob(audioChunks, { type: "audio/webm" });
  sendToServer(audioBlob);
};

async function sendToServer(audioBlob) {
  const formData = new FormData();
  formData.append("audio", audioBlob, "recording.webm");
  const response = await fetch("/api/voice", {
    method: "POST",
    body: formData,
  });
  const data = await response.json();
  console.log("Transcript:", data.transcript);
}
