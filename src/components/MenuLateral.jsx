import { Link, NavLink } from "react-router-dom";

function MenuLateral({ titulo, icono }) {
  const clase = ({ isActive }) => (isActive ? "activo" : "");

  return (
    <aside className="menu-lateral">
      <h2>
        <i className={`fa-solid ${icono}`}></i> {titulo}
      </h2>
      <nav>
        <ul>
          <li><NavLink to="/despacho" className={clase}>Despacho</NavLink></li>
          <li><NavLink to="/reparto" className={clase}>Reparto</NavLink></li>
          <li><NavLink to="/admin" className={clase}>Administrador</NavLink></li>
          <li><Link to="/login">Cerrar sesión</Link></li>
        </ul>
      </nav>
    </aside>
  );
}

export default MenuLateral;