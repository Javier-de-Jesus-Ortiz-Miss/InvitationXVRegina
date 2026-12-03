import { useState } from "react";
import { img } from "../config/invitacion";
import GalleryModal from "./GalleryModal";

// Filas que aparecen al pulsar "Ver más": hacen el mismo fundido que el resto
const aparecer = (el) => {
  if (el) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("visible")));
};

export default function Gallery({ images, visibles = 6, ref }) {
  const [open, setOpen] = useState(null);
  const [expandida, setExpandida] = useState(false);
  // El visor (modal) siempre recorre todas las fotos; la cuadrícula muestra solo algunas
  const mostradas = expandida ? images : images.slice(0, visibles);
  const rows = [];
  for (let i = 0; i < mostradas.length; i += 2)
    rows.push(mostradas.slice(i, i + 2).map((src, j) => ({ src, i: i + j })));
  return (
    <section className="v2-section v2-gallery" ref={ref}>
      <div className="v2-gallery-header">
        <img src={img("ornamento-galeria.webp")} alt="" />
        <h2 className="v2-script-title v2-gallery-title">Galería</h2>
        <img className="v2-flip-x" src={img("ornamento-galeria.webp")} alt="" />
      </div>
      {/* Fotos en filas de 2, igual que la invitación base */}
      <div className="galery-images">
        {rows.map((row, r) => (
          <div
            key={r}
            className="galery-img-row fade-in-opacity"
            ref={r * 2 >= visibles ? aparecer : undefined}
          >
            {row.map(({ src, i }) => (
              <div key={i} className="galery-img galery-img-photo" onClick={() => setOpen(i)}>
                <img src={src} alt={`Galería ${i + 1}`} />
              </div>
            ))}
          </div>
        ))}
      </div>
      {images.length > visibles && (
        <button className="v2-btn-gold v2-gallery-more" onClick={() => setExpandida((v) => !v)}>
          {expandida ? "Ver menos" : "Ver más"}
        </button>
      )}
      {open !== null && <GalleryModal images={images} index={open} onClose={() => setOpen(null)} />}
      <p className="v2-gallery-text fade-in-opacity">¡Los mejores momentos de la vida merecen ser compartidos!</p>
      <p className="v2-gallery-thanks fade-in-opacity">Gracias por acompañarme</p>
    </section>
  );
}
