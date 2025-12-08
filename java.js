// Mensaje de confirmación oculto 
<div id="mensaje-exito" style="display:none; color:green; font-weight:bold; margin-top:15px;">
  El presupuesto se envió correctamente.
</div>


document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.querySelector(".formulario-presupuesto");
  const mensajeExito = document.getElementById("mensaje-exito");

  formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const evento = document.getElementById("evento").value;
    const descripcion = document.getElementById("descripcion").value.trim();
    const contacto = document.getElementById("contacto").value.trim();

    // Validación básica
    if (!nombre || !descripcion || !contacto) {
      alert("Por favor completa todos los campos obligatorios.");
      return;
    }

    // Mostrar mensaje de éxito
    mensajeExito.style.display = "block";

    // Limpiar formulario
    formulario.reset();
  });
});

