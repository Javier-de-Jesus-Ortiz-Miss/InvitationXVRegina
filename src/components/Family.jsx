import { img } from "../config/invitacion";

function Group({ title, names }) {
  return (
    <div className="v2-family-group">
      <h2 className="v2-smallcaps-title fade-in-opacity">{title}</h2>
      {names.map((n) => (
        <p key={n} className="v2-family-name fade-in-opacity">{n}</p>
      ))}
    </div>
  );
}

export default function Family({ padres, padrinos }) {
  return (
    <section className="v2-section v2-family">
      <img className="v2-family-lamp" src={img("farol.webp")} alt="" />
      <img className="v2-family-corner-tr" src={img("esquina.webp")} alt="" />
      <img className="v2-family-corner-bl" src={img("esquina.webp")} alt="" />
      <img className="v2-family-clock" src={img("reloj-vela.webp")} alt="" />
      <div className="v2-family-content">
        <p className="v2-family-intro fade-in-opacity">En compañía de mis</p>
        <Group title="Mis padres" names={padres} />
        <Group title="Mis padrinos" names={padrinos} />
      </div>
    </section>
  );
}
