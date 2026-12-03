import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";

// Visor tipo carrusel: todas las fotos están en una pista horizontal y se
// desliza entre ellas (botones, flechas del teclado o arrastrando con el dedo).
export default function GalleryModal({ images, index, onClose }) {
  const [current, setCurrent] = useState(index);
  const [closing, setClosing] = useState(false);
  const [drag, setDrag] = useState(0);
  const start = useRef(null);
  const n = images.length;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  const close = useCallback(() => {
    setClosing(true);
    setTimeout(onClose, 220);
  }, [onClose]);

  const go = useCallback((dir) => setCurrent((c) => (c + dir + n) % n), [n]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close, go]);

  const onDown = (e) => { start.current = e.clientX; };
  const onMove = (e) => { if (start.current !== null) setDrag(e.clientX - start.current); };
  const onUp = () => {
    if (start.current === null) return;
    if (drag < -50) go(1);
    else if (drag > 50) go(-1);
    start.current = null;
    setDrag(0);
  };

  return createPortal(
    <div className={`v2-viewer${closing ? " is-closing" : ""}`} role="dialog" aria-modal="true">
      <div className="v2-viewer-backdrop" onClick={close} />
      <button className="v2-viewer-btn v2-viewer-close" title="Cerrar" onClick={close}>&times;</button>
      <div className="v2-viewer-counter">{current + 1} / {n}</div>
      <div
        className="v2-viewer-stage"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}
      >
        <div
          className="v2-viewer-track"
          style={{
            transform: `translateX(calc(${-current * 100}% + ${drag}px))`,
            transition: start.current !== null ? "none" : undefined,
          }}
        >
          {images.map((src, i) => (
            <div className="v2-viewer-slide" key={i} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
              <img src={src} alt={`Galería ${i + 1}`} draggable="false" decoding="async" />
            </div>
          ))}
        </div>
      </div>
      <button className="v2-viewer-btn v2-viewer-prev" title="Anterior" onClick={() => go(-1)}>&#10094;</button>
      <button className="v2-viewer-btn v2-viewer-next" title="Siguiente" onClick={() => go(1)}>&#10095;</button>
    </div>,
    document.body
  );
}
