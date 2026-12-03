import { img } from "../config/invitacion";

export default function DressCode({ texto }) {
  return (
    <section className="v2-section v2-dress">
      <div className="v2-dress-scroll fade-in-opacity">
        <img className="v2-dress-scroll-img" src={img("pergamino.webp")} alt="" />
        <div className="v2-dress-text">
          <p className="v2-dress-title">Código de vestimenta</p>
          <p className="v2-dress-value">{texto}</p>
        </div>
        <img className="v2-dress-cameo" src={img("camafeo.webp")} alt="" />
      </div>
    </section>
  );
}
