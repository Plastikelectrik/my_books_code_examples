// From a Node.js script, or browser code on the server’s own localhost:
const res = await fetch("http://127.0.0.1:11434/api/chat", {
  method: "POST",
  body: JSON.stringify({
    model: "llama3.1:8b",
    messages: [{role: "user", content: "hello"}],
    stream: false,
  }),
});
const data = await res.json();
console.log(data.message.content);
