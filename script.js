// ⚠️ REEMPLAZÁ ESTE NÚMERO POR EL TUYO
// Formato: código país + 9 + código área + número (sin +, sin espacios)
const WHATSAPP_NUMERO = "5491112345678";

// --- PEDIDOS ---
document.getElementById("form-pedido").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("pedido-nombre").value.trim();
  const detalle = document.getElementById("pedido-detalle").value.trim();
  const tipo = document.getElementById("pedido-tipo").value;
  const direccion = document.getElementById("pedido-direccion").value.trim();

  let mensaje = `Hola Lo de Pepe! Quiero hacer un pedido.%0A%0A`;
  mensaje += `*Nombre:* ${nombre}%0A`;
  mensaje += `*Pedido:* ${detalle}%0A`;
  mensaje += `*Tipo:* ${tipo}%0A`;
  if (direccion) {
    mensaje += `*Dirección:* ${direccion}%0A`;
  }

  const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensaje}`;
  window.open(url, "_blank");
});

// --- RESERVAS ---
document.getElementById("form-reserva").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("reserva-nombre").value.trim();
  const fecha = document.getElementById("reserva-fecha").value;
  const hora = document.getElementById("reserva-hora").value;
  const personas = document.getElementById("reserva-personas").value;
  const notas = document.getElementById("reserva-notas").value.trim();

  let mensaje = `Hola Lo de Pepe! Quiero reservar una mesa.%0A%0A`;
  mensaje += `*Nombre:* ${nombre}%0A`;
  mensaje += `*Fecha:* ${fecha}%0A`;
  mensaje += `*Hora:* ${hora}%0A`;
  mensaje += `*Personas:* ${personas}%0A`;
  if (notas) {
    mensaje += `*Notas:* ${notas}%0A`;
  }

  const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensaje}`;
  window.open(url, "_blank");
});