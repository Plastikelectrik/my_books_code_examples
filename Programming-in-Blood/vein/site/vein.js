export async function load(bytes) {
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const w = instance.exports;
  w.__wasm_call_ctors?.();

  // Reserves space inside the module, uses it, returns it
  function within(size, use) {
    const at = w.blood_alloc(size, 16) >>> 0;
    if (at === 0) throw new Error("not enough memory");
    try {
      return use(at);
    } finally {
      w.blood_free(at, size);
    }
  }
  // The memory may move when it grows: look for it every time
  const view = (at, size) =>
    new Uint8Array(w.memory.buffer, at, size);

  return function summarize(text) {
    const data = typeof text === "string"
      ? new TextEncoder().encode(text) : text;
    if (data.length === 0) throw new Error("the file is empty");
    return within(data.length, (from) => {
      view(from, data.length).set(data);
      let room = 16 * 1024;
      for (;;) {
        const json = within(room, (to) => {
          const size =
            w.vein_summarize(from, data.length, to, room) >>> 0;
          if (size > room) { room = size; return null; }
          return new TextDecoder().decode(view(to, size));
        });
        if (json !== null) return JSON.parse(json);
      }
    });
  };
}
