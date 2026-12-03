import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";

// Visor de imágenes con animaciones de apertura, cierre y deslizamiento.
export default function GalleryModal({ images, index, onClose }) {
  const [current, setCurrent] = useState(index);
  const [modalAnim, setModalAnim] = useState("galery-modal-open-anim");
  const [imgAnim, setImgAnim] = useState("galery-img-fadein");
  const animating = useRef(false);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  const close = useCallback(() => {
    setModalAnim("galery-modal-close-anim");
    setImgAnim("galery-img-fadeout");
    setTimeout(onClose, 250);
  }, [onClose]);

  const change = useCallback((dir) => {
    if (animating.current) return;
    animating.current = true;
    setImgAnim(dir > 0 ? "galery-img-slideout-left" : "galery-img-slideout-right");
    setTimeout(() => {
      setCurrent((c) => (c + dir + images.length) % images.length);
      setImgAnim(dir > 0 ? "galery-img-slidein-right" : "galery-img-slidein-left");
      setTimeout(() => {
        setImgAnim("");
        animating.current = false;
      }, 300);
    }, 300);
  }, [images.length]);

  useEffect(() => {
    const onKey = (e) => {
      if (animating.current) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") change(-1);
      if (e.key === "ArrowRight") change(1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close, change]);

  return createPortal(
    <div id="galery-modal" className={modalAnim} style={{ display: "flex" }}>
      <div className="galery-modal-overlay" onClick={close}></div>
      <div className="galery-modal-content">
        <button className="galery-modal-close" title="Cerrar" onClick={close}>&times;</button>
        <button className="galery-modal-prev" title="Anterior" onClick={(e) => { e.stopPropagation(); change(-1); }}>&#10094;</button>
        <img className={`galery-modal-img ${imgAnim}`} src={images[current]} alt={`Galería ${current + 1}`} />
        <button className="galery-modal-next" title="Siguiente" onClick={(e) => { e.stopPropagation(); change(1); }}>&#10095;</button>
      </div>
    </div>,
    document.body
  );
}
