const comment = '<img src=x onerror="steal()"> hi';
console.log(Bun.escapeHTML(comment));

const html = `<p>${Bun.escapeHTML(comment)}</p>`;
const page = new Response(html, {
  headers: {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy":
      "default-src 'self'; frame-ancestors 'none'",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "same-origin",
  },
});
console.log([...page.headers.keys()].length, "headers");
