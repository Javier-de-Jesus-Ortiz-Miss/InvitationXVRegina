import { useEffect, useState } from "react";

// Pantalla de carga; avisa con onDone cuando termina de ocultarse.
export default function Loader({ onDone }) {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);
  // El contenido espera a la tipografía para no mostrar el salto de tamaño
  const [fontsOk, setFontsOk] = useState(false);

  useEffect(() => {
    let vivo = true;
    const ok = () => vivo && setFontsOk(true);
    Promise.race([
      Promise.all([
        document.fonts.load('1em "MonteCarlo"'),
        document.fonts.load('1em "Montserrat"'),
      ]),
      new Promise((r) => setTimeout(r, 1500)),
    ]).then(ok, ok);
    return () => { vivo = false; };
  }, []);

  useEffect(() => {
    let timer;
    const inicio = Date.now();
    const MINIMO = 1500; // el loading se ve al menos este tiempo (ms)
    const finish = () => {
      const falta = MINIMO - (Date.now() - inicio);
      if (falta > 0) { timer = setTimeout(finish, falta); return; }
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
      <div className={`loader-content${fontsOk ? " is-ready" : ""}`}>
        <div className="loader-monogram">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle className="loader-ring-bg" cx="50" cy="50" r="46" />
            <circle className="loader-ring" cx="50" cy="50" r="46" />
          </svg>
          <span>R</span>
        </div>
        <div className="loader-name" aria-label="Regina">
          {"Regina".split("").map((c, i) => (
            <span key={i} style={{ animationDelay: `${0.3 + i * 0.16}s` }}>{c}</span>
          ))}
        </div>
        <div className="loader-text">Recibiendo invitación</div>
        <div className="loader-dots"><i></i><i></i><i></i></div>
      </div>
    </div>
  );
}
