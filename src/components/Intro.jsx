import { img } from "../config/invitacion";

export default function Intro({ texto }) {
  return (
    <section className="v2-section v2-intro">
      <img className="v2-intro-locket" src={img("relicario.webp")} alt="" />
      <img className="v2-intro-bookmark" src={img("separador-libro.webp")} alt="" />
      <img className="v2-ornament" src={img("ornamento-divisor.webp")} alt="" />
      <p className="v2-intro-text fade-in-opacity">{texto}</p>
      <img className="v2-ornament" src={img("ornamento-divisor.webp")} alt="" />
    </section>
  );
}
