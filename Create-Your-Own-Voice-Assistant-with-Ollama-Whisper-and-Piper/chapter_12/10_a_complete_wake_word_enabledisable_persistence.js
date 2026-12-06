// Persist the user's wake-word preference across page reloads
// using an in-memory variable synced from a server-side setting,
// since this book avoids localStorage for artifact compatibility
// but a real deployment can use it safely outside the artifact context:

async function loadWakeWordPreference() {
  const res = await fetch("/api/settings/wake-word");
  const data = await res.json();
  wakeWordEnabled = data.enabled;
}

async function saveWakeWordPreference(enabled) {
  await fetch("/api/settings/wake-word", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ enabled }),
  });
}
