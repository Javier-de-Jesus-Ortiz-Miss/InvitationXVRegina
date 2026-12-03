// Comunicación con el Google Apps Script de confirmaciones.

export const RSVP_IFRAME_NAME = "hidden-frame-confirm";

// Devuelve { "telefono": maxInvitados, ... }
export async function obtenerInvitados(getUrl) {
  try {
    const res = await fetch(getUrl);
    return await res.json();
  } catch {
    return {};
  }
}

// Envía la confirmación con un formulario oculto hacia un iframe invisible
// (evita problemas de CORS con Apps Script).
export function enviarConfirmacion(postUrl, telefono, confirmados) {
  const form = document.createElement("form");
  form.action = postUrl;
  form.method = "POST";
  form.target = RSVP_IFRAME_NAME;
  form.style.display = "none";
  for (const [name, value] of Object.entries({ telefono, confirmados })) {
    const input = document.createElement("input");
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }
  document.body.appendChild(form);
  form.submit();
  form.remove();
}
