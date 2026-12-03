// Sección de confirmación con el diseño de la invitación base
// (foto de fondo + textos), usa los estilos de stylesheet.css.
export default function Confirmation({ imagen, activa = true, onConfirm, ref }) {
  return (
    <section className="confirmation" id="confirmar" ref={ref}>
      <img src={imagen} alt="Asistencia" className="attendance-bg" />
      <div className="confirmation-header-group">
        <div className="confirmation-header fade-in-opacity">Confirma tu</div>
        <div className="confirmation-header2 fade-in-opacity">asistencia</div>
      </div>
      <div className="confirmation-text-group fade-in-opacity">
        <div className="confirmation-text">¡Quiero compartir este momento tan esperado contigo!</div>
        <div className="confirmation-text">Por favor ayudanos confirmando tu asistencia.</div>
      </div>
      {activa && (
        <div className="confirmation-btn-group fade-in-opacity">
          <button className="btn-confirmar-asistencia" onClick={onConfirm}>Confirmar Asistencia</button>
        </div>
      )}
    </section>
  );
}
