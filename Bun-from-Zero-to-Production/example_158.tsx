import { renderToReadableStream } from "react-dom/server";

function Page({ titles }: { titles: string[] }) {
  return (
    <html lang="en">
      <body>
        <h1>Public tasks</h1>
        <ul>
          {titles.map((title) => (
            <li key={title}>{title}</li>
          ))}
        </ul>
      </body>
    </html>
  );
}

const server = Bun.serve({
  port: 0,
  routes: {
    "/": async () => {
      const titles = ["Write", "<b>Test</b>"];
      return new Response(
        await renderToReadableStream(
          <Page titles={titles} />,
        ),
        { headers: { "Content-Type": "text/html" } },
      );
    },
  },
});

const html = await (await fetch(server.url)).text();
console.log(
  html.slice(html.indexOf("<ul>"), html.indexOf("</ul>")),
);
await server.stop();
