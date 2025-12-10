document.addEventListener("DOMContentLoaded", () => {
  const precios = {
    pastel: 250,
    cupcakes: 180,
    macarons: 150,
    croissants: 55,
    torta: 230,
    surtida: 270
  };

  let total = 0;

  const productoSelect = document.getElementById("producto");
  const cantidadInput = document.getElementById("cantidad");
  const precioInput = document.getElementById("precio");
  const formulario = document.querySelector(".formulario-pedido");
  const presupuestoDiv = document.getElementById("presupuesto-total");
  const btnEnviarFinal = document.getElementById("btnEnviarFinal");
  const mensajeConfirmacion = document.getElementById("mensaje-confirmacion");

  // Actualizar precio calculado
  function actualizarPrecio() {
    const producto = productoSelect.value;
    const cantidad = parseInt(cantidadInput.value);

    if (producto && !isNaN(cantidad) && cantidad > 0) {
      const precioUnitario = precios[producto];
      const precioTotal = precioUnitario * cantidad;
      precioInput.value = "Bs " + precioTotal;
    } else {
      precioInput.value = "";
    }
  }

  productoSelect.addEventListener("change", actualizarPrecio);
  cantidadInput.addEventListener("input", actualizarPrecio);

  // Al enviar el formulario, sumar al total
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const producto = productoSelect.value;
    const cantidad = parseInt(cantidadInput.value);

    if (producto && !isNaN(cantidad) && cantidad > 0) {
      const precioUnitario = precios[producto];
      const precioTotal = precioUnitario * cantidad;
      total += precioTotal;

      presupuestoDiv.textContent = `Presupuesto Total: Bs ${total}`;
      alert(`Se agregó ${cantidad} ${producto}(s). Precio: Bs ${precioTotal}`);

      formulario.reset();
      precioInput.value = "";
    } else {
      alert("Por favor selecciona un producto y cantidad válida.");
    }
  });

  // Botón de envío final
  btnEnviarFinal.addEventListener("click", () => {
    if (total > 0) {
      mensajeConfirmacion.textContent = " Pedido enviado correctamente";
      presupuestoDiv.textContent = "Presupuesto Total: Bs 0";
      formulario.reset();
      precioInput.value = "";
      total = 0;

      // Ocultar mensaje después de 4 segundos
      setTimeout(() => {
        mensajeConfirmacion.textContent = "";
      }, 4000);
    } else {
      mensajeConfirmacion.textContent = " No has agregado ningún producto al pedido.";
      setTimeout(() => {
        mensajeConfirmacion.textContent = "";
      }, 4000);
    }
  });
});
