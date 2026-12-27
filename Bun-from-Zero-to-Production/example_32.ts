await Bun.write("note.txt", "Buy milk\nCall Ana\n");

const note = Bun.file("note.txt");
console.log(note.size, "bytes");
console.log(note.type);
console.log(await note.exists());

const text = await note.text();
console.log(text.trim().split("\n"));

const missing = Bun.file("nope.txt");
console.log(await missing.exists(), missing.size);
