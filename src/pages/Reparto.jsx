import { useState } from "react";
import MenuLateral from "../components/MenuLateral";
import { usePedidos } from "../context/PedidosContext";
import { fechaHoy } from "../utils/pedidos";

function Reparto() {
  const { pedidos, actualizarPedido } = usePedidos();
  const [codigo, setCodigo] = useState("");
  const [estado, setEstado] = useState("Entregado");

  const enRuta = pedidos.filter((p) => p.estado === "En ruta");

  function marcarEntregadoRapido(cod) {
    if (!confirm(`¿Confirmas que el pedido ${cod} fue entregado al cliente?`)) return;
    actualizarPedido(cod, "Entregado", fechaHoy());
    alert(`Entrega confirmada para ${cod}.`);
  }

  function confirmarEntrega(evento) {
    evento.preventDefault();
    const cod = codigo.trim().toUpperCase();

    const existe = pedidos.some((p) => p.codigo === cod);
    if (!existe) {
      alert(`No se encontró el pedido ${cod}.`);
      return;
    }

    actualizarPedido(cod, estado, fechaHoy());
    alert(`Estado de ${cod} actualizado a "${estado}".`);
    setCodigo("");
    setEstado("Entregado");
  }

  return (
    <main>
      <div className="contenedor panel">
        <MenuLateral titulo="Repartidor" icono="fa-motorcycle" />
        <section>
          <h1>Panel de reparto</h1>
          <br />
          <form className="formulario" onSubmit={confirmarEntrega}>
            <fieldset>
              <legend>Confirmar entrega</legend>
              <div className="fila">
                <div className="campo">
                  <label htmlFor="codReparto">Código de producto</label>
                  <input
                    type="text"
                    id="codReparto"
                    name="cod"
                    placeholder="CP-10232"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    onBlur={() => setCodigo(codigo.trim().toUpperCase())}
                    required
                  />
                </div>
                <div className="campo">
                  <label htmlFor="estReparto">Nuevo estado</label>
                  <select
                    id="estReparto"
                    name="est"
                    value={estado}
                    onChange={(e) => setEstado(e.target.value)}
                  >
                    <option value="Entregado">Entregado</option>
                    <option value="En ruta">En ruta</option>
                  </select>
                </div>
              </div>
              <button className="boton morado" type="submit">
                Actualizar entrega
              </button>
            </fieldset>
          </form>
          <div className="tabla">
            <table>
              <caption>Pedidos asignados a mi ruta (En ruta)</caption>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Cliente</th>
                  <th>Distrito</th>
                  <th>Estado</th>
                  <th>Acción rápida</th>
                </tr>
              </thead>
              <tbody>
                {enRuta.map((p) => (
                  <tr key={p.codigo}>
                    <td><strong>{p.codigo}</strong></td>
                    <td>{p.cliente}</td>
                    <td>{p.distrito}</td>
                    <td><span className="estado ruta">{p.estado}</span></td>
                    <td>
                      <button
                        className="boton"
                        type="button"
                        onClick={() => marcarEntregadoRapido(p.codigo)}
                      >
                        Confirmar entrega
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={4}>Total de pedidos en ruta</td>
                  <td>{enRuta.length}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Reparto;