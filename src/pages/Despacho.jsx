import { useState } from "react";
import MenuLateral from "../components/MenuLateral";
import { usePedidos } from "../context/PedidosContext";
import { obtenerClaseEstado } from "../utils/pedidos";

function Despacho() {
  const { pedidos, actualizarPedido, registrarPedidoPrompt } = usePedidos();
  const [codigo, setCodigo] = useState("");
  const [fecha, setFecha] = useState("");
  const [estado, setEstado] = useState("En almacén");

  function actualizar(evento) {
    evento.preventDefault();
    const cod = codigo.trim().toUpperCase();

    const existe = pedidos.some((p) => p.codigo === cod);
    if (!existe) {
      alert(`El código ${cod} no existe en el sistema.`);
      return;
    }

    const partes = fecha.split("-");
    const fechaFormateada =
      partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : fecha;

    actualizarPedido(cod, estado, fechaFormateada);
    alert(`Pedido ${cod} actualizado a "${estado}".`);
    setCodigo("");
    setFecha("");
    setEstado("En almacén");
  }

  return (
    <main>
      <div className="contenedor panel">
        <MenuLateral titulo="Despachador" icono="fa-boxes-packing" />
        <section>
          <h1>Panel de despacho</h1>
          <br />
          <form className="formulario" onSubmit={actualizar}>
            <fieldset>
              <legend>Registro y actualización de pedidos despachados</legend>
              <div className="fila fila-unica">
                <div className="campo">
                  <label htmlFor="codDespacho">Código de pedido</label>
                  <input
                    type="text"
                    id="codDespacho"
                    name="cod"
                    placeholder="CP-10231"
                    value={codigo}
                    onChange={(e) => setCodigo(e.target.value)}
                    onBlur={() => setCodigo(codigo.trim().toUpperCase())}
                    required
                  />
                </div>
              </div>
              <div className="fila">
                <div className="campo">
                  <label htmlFor="fecDespacho">Fecha de estado</label>
                  <input
                    type="date"
                    id="fecDespacho"
                    name="fec"
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                    required
                  />
                </div>
                <div className="campo">
                  <label htmlFor="estDespacho">Estado del pedido</label>
                  <select
                    id="estDespacho"
                    name="est"
                    value={estado}
                    onChange={(e) => setEstado(e.target.value)}
                  >
                    <option value="En almacén">En almacén</option>
                    <option value="En ruta">En ruta</option>
                  </select>
                </div>
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button className="boton morado" type="submit">
                  Actualizar estado
                </button>
                <button className="boton" type="button" onClick={registrarPedidoPrompt}>
                  + Nuevo pedido (Prompt)
                </button>
              </div>
            </fieldset>
          </form>
          <div className="tabla">
            <table>
              <caption>Pedidos en gestión</caption>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Cliente</th>
                  <th>Distrito</th>
                  <th>Estado</th>
                  <th>Fecha de estado</th>
                </tr>
              </thead>
              <tbody>
                {pedidos.map((p) => (
                  <tr key={p.codigo}>
                    <td><strong>{p.codigo}</strong></td>
                    <td>{p.cliente}</td>
                    <td>{p.distrito}</td>
                    <td>
                      <span className={`estado ${obtenerClaseEstado(p.estado)}`}>
                        {p.estado}
                      </span>
                    </td>
                    <td>{p.fecha}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={4}>Total de pedidos</td>
                  <td>{pedidos.length}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Despacho;