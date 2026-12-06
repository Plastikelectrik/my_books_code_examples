// Browser side: dim low-confidence partial text
if (data.type === "partial") {
  const el = document.getElementById("transcript");
  el.textContent = data.text;
  el.style.opacity = data.confidence > -0.8 ? "1" : "0.5";
}
