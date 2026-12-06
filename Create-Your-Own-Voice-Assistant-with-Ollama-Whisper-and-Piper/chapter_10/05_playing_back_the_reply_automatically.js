socket.onmessage = (event) => {
  if (typeof event.data === "string") {
    const data = JSON.parse(event.data);
    if (data.type === "partial") {
      document.getElementById("transcript").textContent = data.text;
    }
  } else {
    // Binary message: the synthesized reply audio
    const audioUrl = URL.createObjectURL(event.data);
    const audio = new Audio(audioUrl);
    audio.play();
  }
};
