import { cotizarEnvioPrompt } from "../utils/cotizador";

function ModalCotizador({ onCerrar }) {
  function iniciar() {
    if (cotizarEnvioPrompt()) onCerrar();
  }

  return (
    <div
      className="modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
    >
      <div className="modal-caja">
        <button className="modal-cerrar" type="button" onClick={onCerrar}>
          &times;
        </button>
        <h3>
          <i className="fa-solid fa-truck-fast"></i> Cotizador Rápido Lima
        </h3>
        <p>Calcula la tarifa de envío por distrito y peso usando cuadros de diálogo.</p>
        <br />
        <button className="boton morado" type="button" onClick={iniciar}>
          Iniciar cotización
        </button>
      </div>
    </div>
  );
}

export default ModalCotizador;