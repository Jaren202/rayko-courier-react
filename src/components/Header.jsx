import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import ModalCotizador from "./ModalCotizador";

function Header() {
  const [oscuro, setOscuro] = useState(
    () => localStorage.getItem("tema") === "oscuro"
  );
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [cotizadorAbierto, setCotizadorAbierto] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("oscuro", oscuro);
    localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
  }, [oscuro]);

  const clase = ({ isActive }) => (isActive ? "activo" : "");

  return (
    <>
      <header>
        <div className="contenedor">
          <Link className="logo" to="/">
            <i className="fa-solid fa-shield-halved"></i> Rayko Courier
          </Link>
          <button
            className="btn-hamburguesa"
            type="button"
            aria-label="Abrir menú"
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            <i className="fa-solid fa-bars"></i>
          </button>
          <nav
            id="navPrincipal"
            className={menuAbierto ? "abierto" : ""}
            onClick={() => setMenuAbierto(false)}
          >
            <ul>
              <li>
                <NavLink to="/" end className={clase}>Inicio</NavLink>
              </li>
              <li>
                <NavLink to="/seguimiento" className={clase}>Seguimiento</NavLink>
              </li>
              <li>
                <NavLink to="/login" className={clase}>Ingresar</NavLink>
              </li>
              <li>
                <button
                  className="btn-tema"
                  type="button"
                  onClick={() => setCotizadorAbierto(true)}
                >
                  <i className="fa-solid fa-calculator"></i> Cotizar
                </button>
              </li>
              <li>
                <button
                  className="btn-tema"
                  type="button"
                  onClick={() => setOscuro(!oscuro)}
                  aria-label={oscuro ? "Activar modo claro" : "Activar modo oscuro"}
                >
                  <i className={oscuro ? "fa-solid fa-sun" : "fa-solid fa-moon"}></i>
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {cotizadorAbierto && (
        <ModalCotizador onCerrar={() => setCotizadorAbierto(false)} />
      )}
    </>
  );
}

export default Header;