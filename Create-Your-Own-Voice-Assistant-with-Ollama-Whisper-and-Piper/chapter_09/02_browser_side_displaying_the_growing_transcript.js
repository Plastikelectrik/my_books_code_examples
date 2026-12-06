socket.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === "partial") {
    document.getElementById("transcript").textContent = data.text;
  }
};
