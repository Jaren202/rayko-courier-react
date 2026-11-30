const EMPRESA_NOMBRE = "Rayko Courier";
const MONEDA_LOCAL = "S/";

export function cotizarEnvioPrompt() {
  const distrito = prompt(
    "Ingresa el distrito de destino en Lima (ej. Miraflores, Surco, Villa El Salvador):"
  );
  if (!distrito || distrito.trim() === "") {
    alert("Cotización cancelada. Debes ingresar un distrito válido.");
    return false;
  }

  const pesoTexto = prompt("Ingresa el peso del paquete en kilogramos (ej. 2.5):");
  const peso = parseFloat(pesoTexto);

  if (isNaN(peso) || peso <= 0) {
    alert("Error: Ingresa un peso numérico mayor a 0 kg.");
    return false;
  }

  let tarifaBase = 12.0;
  const distNorm = distrito.trim().toLowerCase();

  if (
    distNorm === "villa el salvador" ||
    distNorm === "san juan de miraflores" ||
    distNorm === "villa maria del triunfo"
  ) {
    tarifaBase = 8.0;
  } else if (
    distNorm === "miraflores" ||
    distNorm === "san isidro" ||
    distNorm === "surco" ||
    distNorm === "san borja"
  ) {
    tarifaBase = 14.0;
  }

  const excesoKg = peso > 5 ? (peso - 5) * 2.5 : 0;
  const total = tarifaBase + excesoKg;

  const aceptar = confirm(
    `Cotización ${EMPRESA_NOMBRE}\n` +
      `Distrito: ${distrito.trim()}\n` +
      `Peso: ${peso} kg\n` +
      `Tarifa total: ${MONEDA_LOCAL} ${total.toFixed(2)}\n\n` +
      `¿Deseas confirmar esta tarifa?`
  );

  if (aceptar) {
    alert(
      `Tarifa confirmada por ${MONEDA_LOCAL} ${total.toFixed(2)}. Puedes registrar tu envío en despacho.`
    );
    return true;
  }
  return false;
}