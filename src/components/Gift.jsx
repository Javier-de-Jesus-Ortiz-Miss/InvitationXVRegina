import { img } from "../config/invitacion";

export default function Gift({ titulo, texto }) {
  return (
    <section className="v2-section v2-gift">
      <img className="v2-ornament" src={img("ornamento-divisor.webp")} alt="" />
      <div className="v2-gift-row">
        <img className="v2-gift-box" src={img("joyero.webp")} alt="" />
        <div className="v2-gift-text fade-in-opacity">
          <p className="v2-gift-title">{titulo}</p>
          <p>{texto}</p>
        </div>
      </div>
      <img className="v2-gift-feather" src={img("pluma.webp")} alt="" />
      <img className="v2-ornament" src={img("ornamento-divisor.webp")} alt="" />
    </section>
  );
}
