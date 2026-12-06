mkdir static
# static/index.html
<!DOCTYPE html>
<html><body>
<textarea id="msg" rows="3" cols="50"></textarea><br>
<button onclick="send()">Send</button>
<pre id="out"></pre>
<script>
async function send() {
  const msg = document.getElementById("msg").value;
  const res = await fetch("/chat", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({message: msg})
  });
  const data = await res.json();
  document.getElementById("out").textContent = data.reply;
}
</script>
</body></html>
