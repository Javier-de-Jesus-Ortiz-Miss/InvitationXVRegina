import { useEffect, useState } from "react";

export default function FloatingNavbar({ visible, onUbicacion, onConfirmar, mostrarConfirmar = true, audioRef }) {
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const sync = () => setPaused(audio.paused);
    sync();
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    return () => {
      audio.removeEventListener("play", sync);
      audio.removeEventListener("pause", sync);
    };
  }, [audioRef]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play();
    else audio.pause();
  };

  return (
    <nav className={`floating-navbar-xv${visible ? " visible" : ""}`}>
      <button className="floating-btn-xv" id="btn-ubicacion-xv" title="Ubicación" onClick={onUbicacion}>
        <i className="fas fa-map-marker-alt"></i>
      </button>
      {mostrarConfirmar && (
        <button className="floating-btn-xv" id="btn-confirmar-xv" title="Confirmar asistencia" onClick={onConfirmar}>
          <i className="fas fa-calendar-check"></i>
        </button>
      )}
      <button
        className={`floating-btn-xv${paused ? " music-paused" : ""}`}
        id="btn-music-xv"
        title={paused ? "Reproducir música" : "Pausar música"}
        onClick={toggleMusic}
      >
        <i className={paused ? "fas fa-volume-mute" : "fas fa-music"}></i>
      </button>
    </nav>
  );
}
