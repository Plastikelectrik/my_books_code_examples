declare const self: Worker;

function countPrimes(from: number, to: number) {
  let count = 0;
  for (let n = Math.max(from, 2); n < to; n++) {
    let isPrime = true;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) count++;
  }
  return count;
}

self.onmessage = (event: MessageEvent) => {
  const { from, to } = event.data;
  self.postMessage(countPrimes(from, to));
};
