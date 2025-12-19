console.log("SCRIPT LOGIN CARGADO");

// Credenciales demo
const VALID_USER = {
  email: "atraining@atypax.edu",
  password: "123456@@@"
};

// Elementos
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const rememberCheckbox = document.getElementById("remember");
const loginBtn = document.getElementById("loginBtn");
const errorMsg = document.getElementById("errorMsg");

// Validar correo institucional
function isInstitutionalEmail(email) {
  return /^[^\s@]+@atypax\.edu$/.test(email);
}

// Click del botón (NO submit)
loginBtn.addEventListener("click", () => {
  errorMsg.textContent = "";

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const remember = rememberCheckbox.checked;

  if (!email || !password) {
    errorMsg.textContent = "Completa todos los campos.";
    return;
  }

  if (!isInstitutionalEmail(email)) {
    errorMsg.textContent = "Usa tu correo institucional (@atypax.edu).";
    return;
  }

  loginBtn.disabled = true;
  loginBtn.textContent = "Verificando...";

  setTimeout(() => {
    if (
      email === VALID_USER.email &&
      password === VALID_USER.password
    ) {
      const storage = remember ? localStorage : sessionStorage;
      storage.setItem("auth", "true");

      window.location.href = "menu.html";
    } else {
      errorMsg.textContent = "Credenciales incorrectas.";
      loginBtn.disabled = false;
      loginBtn.textContent = "ACCEDER AL SISTEMA";
    }
  }, 800);
});

