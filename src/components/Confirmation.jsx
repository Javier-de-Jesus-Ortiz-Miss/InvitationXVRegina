// Sección de confirmación con el diseño de la invitación base
// (foto de fondo + textos), usa los estilos de stylesheet.css.
export default function Confirmation({ imagen, activa = true, onConfirm, ref }) {
  return (
    <section className="confirmation" id="confirmar" ref={ref}>
      <img src={imagen} alt="Asistencia" className="attendance-bg" />
      <div className="confirmation-text-group fade-in-opacity">
        <div className="confirmation-text">Espero contar con tu asistencia para hacer la noche más especial</div>
      </div>
      {activa && (
        <div className="confirmation-btn-group fade-in-opacity">
          <button className="btn-confirmar-asistencia" onClick={onConfirm}>Confirmar Asistencia</button>
        </div>
      )}
    </section>
  );
}
