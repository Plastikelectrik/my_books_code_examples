console.log("1: start");

setTimeout(() => console.log("5: timer"), 0);

Promise.resolve().then(() => console.log("3: promise"));

queueMicrotask(() => console.log("4: microtask"));

console.log("2: end");
