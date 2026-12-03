import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { obtenerInvitados, enviarConfirmacion } from "../services/rsvp";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Modal de confirmación de asistencia (flujo: teléfono → asistentes → final).
export default function ConfirmModal({ config, onClose }) {
  const cerrada = new Date() > new Date(config.fechaLimite);
  const [step, setStep] = useState(cerrada ? "cerrada" : "phone");
  const [error, setError] = useState("");
  const [loadingText, setLoadingText] = useState("");
  const [telefono, setTelefono] = useState("");
  const [max, setMax] = useState(0);
  const [cantidad, setCantidad] = useState("1");
  const [ok, setOk] = useState(true);
  const overlayRef = useRef(null);
  const phoneRef = useRef(null);

  useEffect(() => {
    document.body.classList.add("modal-open");
    overlayRef.current?.focus();
    return () => document.body.classList.remove("modal-open");
  }, []);

  useEffect(() => {
    if (step === "phone") phoneRef.current?.focus();
    if (step === "final") {
      const t = setTimeout(onClose, 1800);
      return () => clearTimeout(t);
    }
  }, [step, onClose]);

  const verificar = async () => {
    const numero = telefono.trim();
    if (!numero) {
      setError("⚠️ Ingresa un número de teléfono.");
      return;
    }
    setLoadingText("Verificando...");
    setStep("loading");
    const invitados = await obtenerInvitados(config.getUrl);
    if (invitados[numero]) {
      await wait(700);
      setTelefono(numero);
      setMax(parseInt(invitados[numero]));
      setCantidad("1");
      setStep("select");
    } else {
      await wait(900);
      setError("❌ El número no está registrado.");
      setStep("phone");
    }
  };

  const confirmar = async () => {
    setLoadingText("Enviando confirmación...");
    setStep("loading");
    try {
      enviarConfirmacion(config.postUrl, telefono, cantidad);
      setOk(true);
    } catch {
      setOk(false);
    }
    await wait(1200);
    setStep("final");
  };

  const closeBtn = (
    <button className="modal-close" type="button" title="Cerrar" onClick={onClose}>×</button>
  );

  let body;
  if (step === "cerrada") {
    body = (
      <>
        <h2>Confirmación cerrada</h2>
        <div className="modal-final modal-error">Las confirmaciones de asistencia ya han cerrado.</div>
      </>
    );
  } else if (step === "phone") {
    body = (
      <>
        <h2>Confirmar asistencia</h2>
        <div className="modal-msg modal-error" id="modal-msg">{error}</div>
        <input
          ref={phoneRef}
          type="text"
          id="modal-phone"
          placeholder="Ingresa tu número de teléfono"
          autoComplete="tel"
          maxLength={15}
          style={{ textAlign: "center" }}
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && verificar()}
        />
        <button className="modal-btn" id="modal-verificar" type="button" onClick={verificar}>Verificar</button>
      </>
    );
  } else if (step === "loading") {
    body = (
      <div className="modal-loading">
        <div className="spinner"></div>
        <div className="modal-small">{loadingText}</div>
      </div>
    );
  } else if (step === "select") {
    body = (
      <>
        <h2>Selecciona asistentes</h2>
        <div className="modal-msg" id="modal-msg2">Puedes confirmar hasta {max} persona(s).</div>
        <label htmlFor="modal-select">¿Cuántas personas asistirán?</label>
        <select id="modal-select" style={{ textAlign: "center" }} value={cantidad} onChange={(e) => setCantidad(e.target.value)}>
          <option value="0">Sin Asistencia</option>
          {Array.from({ length: max }, (_, i) => i + 1).map((i) => (
            <option key={i} value={i}>{i} persona{i > 1 ? "s" : ""}</option>
          ))}
        </select>
        <button className="modal-btn" id="modal-confirmar" type="button" onClick={confirmar}>Confirmar asistencia</button>
      </>
    );
  } else {
    body = (
      <div className={ok ? "modal-final" : "modal-final modal-error"}>
        {ok ? "¡Asistencia confirmada correctamente!✅ " : "❌ Ocurrió un error. Intenta de nuevo."}
      </div>
    );
  }

  return createPortal(
    <div className="confirm-modal-overlay" ref={overlayRef} tabIndex={-1} onKeyDown={(e) => e.key === "Escape" && onClose()}>
      <div className="confirm-modal">
        {closeBtn}
        {body}
      </div>
    </div>,
    document.body
  );
}
