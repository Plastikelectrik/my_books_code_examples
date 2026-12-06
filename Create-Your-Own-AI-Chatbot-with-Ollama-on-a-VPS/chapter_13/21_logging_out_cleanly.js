// Add to static/index.html
function logout() {
  localStorage.removeItem("token");
  token = null;
  location.reload();
}
