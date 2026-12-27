const word = "café ☕";
const bytes = new TextEncoder().encode(word);

console.log("characters:", [...word].length);
console.log("bytes:", bytes.length);
console.log(bytes.toHex());
console.log(new TextDecoder().decode(bytes));
