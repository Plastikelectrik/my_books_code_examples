socket.onclose = (event) => {
  if (!event.wasClean) {
    console.log("Connection lost, will retry on next recording");
  }
};
