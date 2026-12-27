async function* exportCsv() {
  yield "id,title\n";
  for (let id = 1; id <= 3; id++) {
    await Bun.sleep(5); // pretend to query a database
    yield `${id},Task ${id}\n`;
  }
}

const response = new Response(exportCsv());
for await (const chunk of response.body!) {
  console.log(
    JSON.stringify(new TextDecoder().decode(chunk)),
  );
}
