import { createContext, useContext, useEffect, useState } from "react";
import { fechaHoy } from "../utils/pedidos";

const STORAGE_PEDIDOS = "rayko_pedidos_v1";

const PEDIDOS_INICIALES = [
  { codigo: "CP-10231", cliente: "Carlos Mendoza", producto: "Audífonos Bluetooth", distrito: "Miraflores", estado: "En almacén", fecha: "10/10/2026" },
  { codigo: "CP-10232", cliente: "Lucía Torres", producto: "Zapatillas running", distrito: "San Borja", estado: "En ruta", fecha: "13/10/2026" },
  { codigo: "CP-10233", cliente: "Jorge Ramos", producto: "Cafetera eléctrica", distrito: "Surco", estado: "Entregado", fecha: "12/10/2026" },
  { codigo: "CP-10234", cliente: "Ana Quispe", producto: "Teclado mecánico", distrito: "La Molina", estado: "En almacén", fecha: "10/10/2026" },
  { codigo: "CP-10235", cliente: "Pedro Salas", producto: "Mochila impermeable", distrito: "Barranco", estado: "En ruta", fecha: "13/10/2026" },
];

function cargarPedidos() {
  try {
    const guardados = localStorage.getItem(STORAGE_PEDIDOS);
    if (guardados) return JSON.parse(guardados);
  } catch (error) {
    console.log("No se pudieron leer los pedidos guardados:", error);
  }
  return [...PEDIDOS_INICIALES];
}

const PedidosContext = createContext(null);

export function PedidosProvider({ children }) {
  const [pedidos, setPedidos] = useState(cargarPedidos);

  useEffect(() => {
    localStorage.setItem(STORAGE_PEDIDOS, JSON.stringify(pedidos));
  }, [pedidos]);

  function actualizarPedido(codigo, estado, fecha) {
    setPedidos((actuales) =>
      actuales.map((p) => (p.codigo === codigo ? { ...p, estado, fecha } : p))
    );
  }

  function eliminarPedido(codigo) {
    setPedidos((actuales) => actuales.filter((p) => p.codigo !== codigo));
  }

  function restaurarPedidos() {
    setPedidos([...PEDIDOS_INICIALES]);
  }

  function registrarPedidoPrompt() {
    const cliente = prompt("Nombre completo del cliente:");
    if (!cliente || cliente.trim() === "") return;

    const producto = prompt("Descripción del producto:");
    if (!producto || producto.trim() === "") return;

    const distrito = prompt("Distrito de destino en Lima:");
    if (!distrito || distrito.trim() === "") return;

    const numeros = pedidos.map((p) => Number(p.codigo.replace("CP-", "")));
    const nuevoNumero = pedidos.length === 0 ? 10231 : Math.max(...numeros) + 1;
    const nuevoCodigo = `CP-${nuevoNumero}`;

    const confirmar = confirm(
      `¿Registrar el pedido ${nuevoCodigo} para ${cliente.trim()} (${distrito.trim()})?`
    );
    if (!confirmar) return;

    const nuevo = {
      codigo: nuevoCodigo,
      cliente: cliente.trim(),
      producto: producto.trim(),
      distrito: distrito.trim(),
      estado: "En almacén",
      fecha: fechaHoy(),
    };
    setPedidos((actuales) => [...actuales, nuevo]);
    alert(`Pedido ${nuevoCodigo} registrado exitosamente en almacén.`);
  }

  return (
    <PedidosContext.Provider
      value={{
        pedidos,
        actualizarPedido,
        eliminarPedido,
        restaurarPedidos,
        registrarPedidoPrompt,
      }}
    >
      {children}
    </PedidosContext.Provider>
  );
}

export function usePedidos() {
  return useContext(PedidosContext);
}