import { useEffect, useState } from "react";

// Pantalla de carga; avisa con onDone cuando termina de ocultarse.
export default function Loader({ onDone }) {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let timer;
    const finish = () => {
      setFading(true);
      timer = setTimeout(() => {
        setHidden(true);
        onDone?.();
      }, 1600);
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(timer);
    };
  }, [onDone]);

  return (
    <div id="loader-xv" style={{ opacity: fading ? 0 : undefined, display: hidden ? "none" : undefined }}>
      <div className="loader-content">
        <div className="loader-spinner"></div>
        <div className="loader-text">Recibiendo invitación...</div>
      </div>
    </div>
  );
}
