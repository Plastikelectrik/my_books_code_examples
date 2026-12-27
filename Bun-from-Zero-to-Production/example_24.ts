async function slowOperation(signal: AbortSignal) {
  for (let step = 1; step <= 100; step++) {
    signal.throwIfAborted();
    await Bun.sleep(20);
  }
  return "finished";
}

try {
  const result = await slowOperation(
    AbortSignal.timeout(100),
  );
  console.log(result);
} catch (error) {
  if (
    error instanceof DOMException &&
    error.name === "TimeoutError"
  ) {
    console.log("Gave up after 100 ms");
  } else {
    throw error;
  }
}
