import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [rol, setRol] = useState("/despacho");
  const navigate = useNavigate();

  function iniciarSesion(evento) {
    evento.preventDefault();
    navigate(rol);
  }

  return (
    <main>
      <div className="contenedor" style={{ maxWidth: "500px" }}>
        <h1>Acceso al Sistema</h1>
        <p>Ingresa con tu rol operativo de Rayko Courier.</p>
        <br />
        <form className="formulario" onSubmit={iniciarSesion}>
          <fieldset>
            <legend>Credenciales de personal</legend>
            <div className="campo">
              <label htmlFor="usuario">Usuario o correo</label>
              <input
                type="text"
                id="usuario"
                placeholder="ej. despachador@rayko.pe"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                onBlur={() => setUsuario(usuario.trim().toLowerCase())}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="clave">Contraseña</label>
              <input
                type="password"
                id="clave"
                placeholder="••••••••"
                value={clave}
                onChange={(e) => setClave(e.target.value)}
                required
              />
            </div>
            <div className="campo">
              <label htmlFor="rol">Panel de destino</label>
              <select id="rol" value={rol} onChange={(e) => setRol(e.target.value)}>
                <option value="/despacho">Despachador (Almacén)</option>
                <option value="/reparto">Repartidor (Ruta)</option>
                <option value="/admin">Administrador General</option>
              </select>
            </div>
            <button className="boton morado" type="submit" style={{ width: "100%" }}>
              Ingresar al panel
            </button>
          </fieldset>
        </form>
      </div>
    </main>
  );
}

export default Login;