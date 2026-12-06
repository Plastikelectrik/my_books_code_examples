let conversationId = null;

async function getOrCreateConversation() {
  if (conversationId) return conversationId;
  const res = await fetch("/api/conversations", { method: "POST" });
  const data = await res.json();
  conversationId = data.conversation_id;
  return conversationId;
}

function startNewConversation() {
  conversationId = null;
  document.getElementById("transcript").textContent = "";
}
