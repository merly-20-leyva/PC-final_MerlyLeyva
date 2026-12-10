// constantes que nunca cambian
const IVA = 0.18;               
const DESCUENTO = 0.10;         
const LIMITE_DESCUENTO = 200;   

// Función de cálculo 
function calcularPedido(nombreCliente, nombreProducto, cantidad, precioUnitario) {
  if (!nombreCliente || !nombreProducto) {
    throw new Error("El nombre del cliente y el producto son obligatorios.");
  }
  if (isNaN(cantidad) || cantidad <= 0) {
    throw new Error("La cantidad debe ser un número mayor que cero.");
  }
  if (isNaN(precioUnitario) || precioUnitario <= 0) {
    throw new Error("El precio unitario debe ser un número mayor que cero.");
  }

  const subtotal = cantidad * precioUnitario;
  const ibg = subtotal * IVA;
  let total = subtotal + ibg;
  let descuentoAplicado = 0;

  if (total > LIMITE_DESCUENTO) {
    descuentoAplicado = total * DESCUENTO;
    total -= descuentoAplicado;
  }

  return {
    cliente: nombreCliente,
    producto: nombreProducto,
    cantidad: cantidad,
    precioUnitario: precioUnitario,
    subtotal: Number(subtotal.toFixed(2)),
    ibg: Number(ibg.toFixed(2)),
    descuento: Number(descuentoAplicado.toFixed(2)),
    total: Number(total.toFixed(2))
  };
}

document.getElementById("formPedido").addEventListener("submit", (event) => {
  event.preventDefault(); 

  const resultadoDiv = document.getElementById("resultado");
  const errorDiv = document.getElementById("error");

  resultadoDiv.classList.add("d-none");
  errorDiv.classList.add("d-none");

  const cliente  = document.getElementById("cliente").value.trim();
  const producto = document.getElementById("producto").value.trim();
  const cantidad = parseFloat(document.getElementById("cantidad").value);
  const precio   = parseFloat(document.getElementById("precio").value);

  try {
    if (!cliente || !producto || isNaN(cantidad) || isNaN(precio)) {
      throw new Error("Todos los campos deben estar completos.");
    }

    const pedido = calcularPedido(cliente, producto, cantidad, precio);

    // Mostrar en pantalla
    resultadoDiv.classList.remove("d-none");
    resultadoDiv.innerHTML = `
      <h5 class="alert-heading">Pedido registrado</h5>
      <hr>
      <p class="mb-1"><strong>Cliente:</strong> ${pedido.cliente}</p>
      <p class="mb-1"><strong>Producto:</strong> ${pedido.producto}</p>
      <p class="mb-1"><strong>Cantidad:</strong> ${pedido.cantidad}</p>
      <p class="mb-1"><strong>Precio unitario:</strong> $${pedido.precioUnitario}</p>
      <p class="mb-1"><strong>Subtotal:</strong> $${pedido.subtotal}</p>
      <p class="mb-1"><strong>IBG (18%):</strong> $${pedido.ibg}</p>
      <p class="mb-1"><strong>Descuento (10%):</strong> $${pedido.descuento}</p>
      <p class="mb-0"><strong>Total: $${pedido.total}</strong></p>
    `;

    // Mostrar en consola como JSON
    console.log("Pedido registrado:");
    console.log(JSON.stringify(pedido, null, 2));
    console.log(pedido); // objeto navegable

  } catch (error) {
    errorDiv.classList.remove("d-none");
    errorDiv.textContent = " Error: " + error.message;
    console.error("Error al registrar pedido:", error.message);
  }
});