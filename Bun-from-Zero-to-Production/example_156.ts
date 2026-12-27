await Bun.write(
  "lazy/main.ts",
  `button.onclick = async () => {
     const { draw } = await import("./chart");
     draw();
   };
   declare const button: HTMLButtonElement;`,
);
await Bun.write(
  "lazy/chart.ts",
  `export const draw = () => console.log("heavy chart");`,
);

const result = await Bun.build({
  entrypoints: ["./lazy/main.ts"],
  splitting: true,
});

for (const file of result.outputs) {
  const text = await file.text();
  console.log(
    file.kind,
    "has the chart:",
    text.includes("heavy"),
  );
}
