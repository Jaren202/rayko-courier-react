export function obtenerClaseEstado(estado) {
  if (estado === "En almacén") return "almacen";
  if (estado === "En ruta") return "ruta";
  return "entregado";
}

export function fechaHoy() {
  return new Date().toLocaleDateString("es-PE");
}