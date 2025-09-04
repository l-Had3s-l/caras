document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("subscriptionForm");
  const nombre = document.getElementById("nombre");
  const email = document.getElementById("email");
  const nombreError = document.getElementById("nombreError");
  const emailError = document.getElementById("emailError");
  const formMessage = document.getElementById("formMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    // Limpiar mensajes previos
    nombreError.textContent = "";
    emailError.textContent = "";
    formMessage.textContent = "";
    formMessage.className = "";

    // Validar nombre
    if (nombre.value.trim() === "") {
      nombreError.textContent = "Por favor, ingresa tu nombre.";
      nombre.classList.add("invalid");
      nombre.classList.remove("valid");
      isValid = false;
    } else {
      nombre.classList.add("valid");
      nombre.classList.remove("invalid");
    }

    // Validar email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      emailError.textContent = "Ingresa un correo electrónico válido.";
      email.classList.add("invalid");
      email.classList.remove("valid");
      isValid = false;
    } else {
      email.classList.add("valid");
      email.classList.remove("invalid");
    }

    // Mostrar resultado
    if (isValid) {
      formMessage.textContent = "Suscripción exitosa. ¡Gracias por registrarte!";
      formMessage.classList.add("success", "show");
      form.reset();
      nombre.classList.remove("valid", "invalid");
      email.classList.remove("valid", "invalid");
    } else {
      formMessage.textContent = "Corrige los errores antes de continuar.";
      formMessage.classList.add("error", "show");
    }
  });
});