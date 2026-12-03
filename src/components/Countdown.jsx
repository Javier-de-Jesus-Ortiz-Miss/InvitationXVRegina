import useCountdown from "../hooks/useCountdown";

export default function Countdown({ fecha, imagen, mensaje, mensajeFinal }) {
  const t = useCountdown(fecha);
  return (
    <section className="countdown">
      <img src={imagen} alt="Cuenta regresiva" className="countdown-bg" />
      <div className="countdown-header fade-in-opacity">Tan solo faltan</div>
      <div className="v2-cd fade-in-opacity">
        {[
          [t.days, "DÍAS"],
          [t.hours, "HORAS"],
          [t.minutes, "MINUTOS"],
          [t.seconds, "SEGUNDOS"],
        ].map(([valor, etiqueta]) => (
          <div className="v2-cd-item" key={etiqueta}>
            <span className="v2-cd-num">{valor}</span>
            <span className="v2-cd-label">{etiqueta}</span>
          </div>
        ))}
      </div>
      <div id="countdown-message">{t.done ? mensajeFinal : mensaje}</div>
    </section>
  );
}
