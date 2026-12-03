function EventInfo({ label, evento }) {
  return (
    <div className="v2-event-info fade-in-opacity">
      <h3 className="v2-script-title">{label}</h3>
      <p className="v2-event-data">{evento.lugar}</p>
      {evento.direccion && <p className="v2-event-address">{evento.direccion}</p>}
      <p className="v2-event-data">{evento.hora}</p>
      <a className="v2-btn-gold" href={evento.mapa} target="_blank" rel="noreferrer">Como llegar</a>
    </div>
  );
}

export default function Details({ eventos }) {
  const { misa, recepcion } = eventos;
  return (
    <section className="v2-section v2-details" id="detalles">
      <div className="v2-details-border v2-details-border-left" />
      <div className="v2-details-border v2-details-border-right" />
      <div className="v2-details-header fade-in-opacity">
        <p className="v2-details-kicker">Detalles</p>
        <h2 className="v2-details-title">¿Cuándo y dónde será?</h2>
      </div>
      <div className="v2-event-row">
        <div className="v2-event-figure v2-event-figure-misa">
          <img src={misa.imagen} alt="" />
          {misa.imagenExtra && <img className="v2-event-figure-extra" src={misa.imagenExtra} alt="" />}
        </div>
        <EventInfo label="Misa" evento={misa} />
      </div>
      <div className="v2-event-row">
        <EventInfo label="Recepción" evento={recepcion} />
        <div className="v2-event-figure v2-event-figure-recepcion">
          <img src={recepcion.imagen} alt="" />
        </div>
      </div>
    </section>
  );
}
