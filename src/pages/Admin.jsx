import MenuLateral from "../components/MenuLateral";
import { usePedidos } from "../context/PedidosContext";
import { obtenerClaseEstado } from "../utils/pedidos";

function Admin() {
  const { pedidos, eliminarPedido, restaurarPedidos, registrarPedidoPrompt } =
    usePedidos();

  const cAlmacen = pedidos.filter((p) => p.estado === "En almacén").length;
  const cRuta = pedidos.filter((p) => p.estado === "En ruta").length;
  const cEntregado = pedidos.filter((p) => p.estado === "Entregado").length;

  function eliminar(codigo) {
    if (!confirm(`¿Seguro que deseas eliminar el pedido ${codigo}?`)) return;
    eliminarPedido(codigo);
  }

  function restaurar() {
    if (!confirm("¿Restaurar los 5 pedidos originales de prueba?")) return;
    restaurarPedidos();
  }

  return (
    <main>
      <div className="contenedor panel">
        <MenuLateral titulo="Admin" icono="fa-user-shield" />
        <section>
          <h1>Resumen Operativo General</h1>
          <br />
          <div className="tarjetas">
            <article className="tarjeta almacen">
              <h3>En almacén</h3>
              <p className="numero">{cAlmacen}</p>
            </article>
            <article className="tarjeta ruta">
              <h3>En ruta</h3>
              <p className="numero">{cRuta}</p>
            </article>
            <article className="tarjeta entregado">
              <h3>Entregados</h3>
              <p className="numero">{cEntregado}</p>
            </article>
          </div>

          <div
            style={{
              marginBottom: "15px",
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
            }}
          >
            <button className="boton morado" type="button" onClick={registrarPedidoPrompt}>
              <i className="fa-solid fa-plus"></i> Nuevo pedido (Prompt)
            </button>
            <button className="boton" type="button" onClick={restaurar}>
              <i className="fa-solid fa-rotate-left"></i> Restaurar datos base
            </button>
          </div>

          <div className="tabla">
            <table>
              <caption>Control maestro de todos los pedidos</caption>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Cliente</th>
                  <th>Producto</th>
                  <th>Distrito</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {pedidos.map((p) => (
                  <tr key={p.codigo}>
                    <td><strong>{p.codigo}</strong></td>
                    <td>{p.cliente}</td>
                    <td>{p.producto}</td>
                    <td>{p.distrito}</td>
                    <td>
                      <span className={`estado ${obtenerClaseEstado(p.estado)}`}>
                        {p.estado}
                      </span>
                    </td>
                    <td>{p.fecha}</td>
                    <td>
                      <button
                        className="boton"
                        type="button"
                        onClick={() => eliminar(p.codigo)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={6}>Total general de envíos</td>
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

export default Admin;