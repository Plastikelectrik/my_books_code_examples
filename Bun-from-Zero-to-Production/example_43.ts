const png = new Uint8Array(24);
png.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const view = new DataView(png.buffer);
view.setUint32(16, 1920); // width is stored at byte 16
view.setUint32(20, 1080); // height is stored at byte 20

console.log(png.subarray(16, 24));
console.log(
  `${view.getUint32(16)} x ${view.getUint32(20)}`,
);
