function goToForm() {
  window.location.href = "dashboard.html";
}

function logout() {
  localStorage.clear();
  sessionStorage.clear();
  window.location.href = "index.html";
}
