const start = performance.now();

setTimeout(() => {
  const waited = performance.now() - start;
  console.log("timer asked for 10 ms");
  console.log(
    "it waited at least 200 ms:",
    waited >= 200,
  );
}, 10);

// Simulates 200 ms of heavy calculation
while (performance.now() - start < 200) {}
console.log("calculation finished");
