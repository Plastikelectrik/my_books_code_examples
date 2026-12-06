<script>
let token = localStorage.getItem("token");

async function login() {
  const res = await fetch("/login", {
    method: "POST", headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: document.getElementById("u").value,
      password: document.getElementById("p").value,
    }),
  });
  const data = await res.json();
  token = data.token;
  localStorage.setItem("token", token);
}

async function send() {
  const res = await fetch("/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token,
    },
    body: JSON.stringify({message: document.getElementById("msg").value}),
  });
  // ...rest unchanged from Chapter 9
}
</script>
