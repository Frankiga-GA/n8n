const form = document.getElementById("courseForm");
const msg = document.getElementById("formMsg");
const submitBtn = document.getElementById("submitBtn");

const SHEETS_URL =
  "https://script.google.com/macros/s/AKfycby2HYbVWfDx7vKAg_ISyJviGu4-c0Aa7hiQWtZTv6FDPSqnlza5rN4PjwH19r5O80v0Ww/exec";

// Campos obligatorios
const requiredFields = [
  "nombre",
  "correo",
  "titulo",
  "publico",
  "temas",
  "subtemas",
  "resultados",
  "restricciones",
  "orden"
];

// 👉 Verifica si todo está lleno
function checkFormCompletion() {
  const allFilled = requiredFields.every(id => {
    const el = document.getElementById(id);
    return el.value.trim() !== "";
  });

  submitBtn.disabled = !allFilled;
}

// Escuchar cambios en todos los campos
requiredFields.forEach(id => {
  document.getElementById(id).addEventListener("input", checkFormCompletion);
});

// Submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (submitBtn.disabled) return;

  msg.textContent = "⏳ Enviando información...";
  msg.style.color = "#f6c23e";

  const payload = {
    nombre: nombre.value,
    correo: correo.value,
    titulo: titulo.value,
    publico: publico.value,
    temas: temas.value,
    subtemas: subtemas.value,
    resultados: resultados.value,
    restricciones: restricciones.value,
    orden: orden.value
  };

  fetch(SHEETS_URL, {
    method: "POST",
    mode: "no-cors",
    body: JSON.stringify(payload)
  })
    .then(() => {
      msg.textContent = "✅ Información enviada correctamente";
      msg.style.color = "#3cff8f";
      form.reset();
      submitBtn.disabled = true; // vuelve a bloquear
    })
    .catch(() => {
      msg.textContent = "❌ Error al enviar la información";
      msg.style.color = "#ff6b6b";
    });
});
