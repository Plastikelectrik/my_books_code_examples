const child = Bun.spawn(["bun", "child.ts"], {
  ipc(message, sender) {
    if (message.ready) {
      sender.send({ n: 12 });
    } else {
      console.log("answer:", message);
      sender.kill();
    }
  },
});

await child.exited;
console.log("child has finished");
