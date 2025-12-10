document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.querySelector(".formulario-presupuesto");
  const mensajeConfirmacion = document.getElementById("mensaje-confirmacion");

  formulario.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita que se recargue la página

    // Validar que todos los campos requeridos estén completos
    if (formulario.checkValidity()) {
      mensajeConfirmacion.textContent = " Se envió correctamente. Nos comunicaremos pronto contigo.";
      formulario.reset();

      // Ocultar mensaje después de 4 segundos
      setTimeout(() => {
        mensajeConfirmacion.textContent = "";
      }, 4000);
    } else {
      mensajeConfirmacion.textContent = " Por favor completa todos los campos obligatorios.";
      setTimeout(() => {
        mensajeConfirmacion.textContent = "";
      }, 4000);
    }
  });
});
