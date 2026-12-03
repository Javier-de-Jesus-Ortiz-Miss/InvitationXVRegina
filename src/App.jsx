import { useCallback, useEffect, useRef, useState } from "react";
import config from "./config/invitacion";
import useFadeIn from "./hooks/useFadeIn";
import useIsDesktop from "./hooks/useIsDesktop";
import { RSVP_IFRAME_NAME } from "./services/rsvp";
import Loader from "./components/Loader";
import SwipeIndicator from "./components/SwipeIndicator";
import Cover from "./components/Cover";
import Intro from "./components/Intro";
import Family from "./components/Family";
import Countdown from "./components/Countdown";
import Details from "./components/Details";
import DressCode from "./components/DressCode";
import Confirmation from "./components/Confirmation";
import Gift from "./components/Gift";
import ConfirmModal from "./components/ConfirmModal";
import Gallery from "./components/Gallery";
import FloatingNavbar from "./components/FloatingNavbar";
import Footer from "./components/Footer";

export default function App() {
  const isDesktop = useIsDesktop();

  // Siempre empezar arriba (el navegador restauraba la posición anterior)
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.getElementById("mobile-simulator")?.scrollTo(0, 0);
  }, []);
  const [ready, setReady] = useState(false);
  const [navVisible, setNavVisible] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const confirmationRef = useRef(null);
  const galleryRef = useRef(null);
  const audioRef = useRef(null);

  useFadeIn();

  // En escritorio se muestra como "simulador de teléfono".
  useEffect(() => {
    document.body.style.overflow = isDesktop ? "hidden" : "";
  }, [isDesktop]);

  // Navbar: aparece a los 2s; se oculta en galería y reaparece en confirmación.
  useEffect(() => {
    const t = setTimeout(() => setNavVisible(true), 2000);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === galleryRef.current) setNavVisible(false);
          if (entry.target === confirmationRef.current) setNavVisible(true);
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(galleryRef.current);
    observer.observe(confirmationRef.current);
    return () => {
      clearTimeout(t);
      observer.disconnect();
    };
  }, []);

  const openConfirm = () => {
    setNavVisible(false);
    setConfirmOpen(true);
  };
  const closeConfirm = useCallback(() => {
    setConfirmOpen(false);
    setNavVisible(true);
  }, []);
  const onLoaderDone = useCallback(() => setReady(true), []);

  const scrollTo = (selector) =>
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <>
      <Loader onDone={onLoaderDone} />
      <div id="mobile-simulator" style={{ height: isDesktop ? "800px" : "auto", opacity: ready ? 1 : undefined }}>
        <SwipeIndicator />
        <Cover portada={config.portada} nombre={config.quinceanera} fecha={config.fechaTexto} />
        <div className="content1 v2">
          <Intro texto={config.introduccion} />
          <Family padres={config.padres} padrinos={config.padrinos} />
          <Countdown fecha={config.fechaEvento} {...config.cuentaRegresiva} />
          <Details eventos={config.eventos} />
          <DressCode texto={config.vestimenta.texto} />
          <Confirmation ref={confirmationRef} imagen={config.confirmacion.imagen} activa={config.confirmacion.activa} onConfirm={openConfirm} />
          <Gift {...config.regalo} />
          <Gallery ref={galleryRef} images={config.galeria} visibles={config.galeriaVisibles} />
        </div>
        {/* Iframe invisible para envío de confirmación */}
        <iframe name={RSVP_IFRAME_NAME} id={RSVP_IFRAME_NAME} style={{ display: "none" }} title="rsvp" />
        <FloatingNavbar
          visible={navVisible}
          audioRef={audioRef}
          onUbicacion={() => scrollTo("#detalles")}
          onConfirmar={() => scrollTo("#confirmar")}
          mostrarConfirmar={config.confirmacion.activa}
        />
        <audio ref={audioRef} id="bg-music-xv" src={config.musica} loop autoPlay={!import.meta.env.DEV} />
        <Footer texto={config.creditos} />
      </div>
      {confirmOpen && <ConfirmModal config={config.confirmacion} onClose={closeConfirm} />}
    </>
  );
}
