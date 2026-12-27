process.on("message", (message: { n: number }) => {
  process.send!({ n: message.n, square: message.n ** 2 });
});

process.send!({ ready: true });
