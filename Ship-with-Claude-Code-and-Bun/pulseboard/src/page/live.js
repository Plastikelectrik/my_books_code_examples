const board = document.getElementById("board");
const connection = document.getElementById("connection");

const source = new EventSource("/live");

source.addEventListener("board", (event) => {
  // The server escapes all data before sending it
  board.innerHTML = JSON.parse(event.data);
});
source.addEventListener("open", () => {
  connection.textContent = "Live";
});
source.addEventListener("error", () => {
  // EventSource reconnects by itself
  connection.textContent =
    "Connection lost, trying again…";
});
