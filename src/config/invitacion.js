// ============================================================
//  CONFIGURACIÓN DE LA INVITACIÓN
//  Para una nueva invitación: cambia este archivo y las
//  imágenes/audio dentro de /public.
// ============================================================

const base = import.meta.env.BASE_URL;
export const img = (name) => `${base}img/${name}`;
export const audio = (name) => `${base}audio/${name}`;

const invitacion = {
  quinceanera: "Regina",
  fechaTexto: "26 de diciembre del 2026",
  // Fecha objetivo de la cuenta regresiva
  fechaEvento: "2026-12-26T00:00:00",

  portada: {
    imagen: img("portada-regina.webp"),
    alt: "XV Regina",
    titulo: "MIS XV AÑOS",
  },

  // Texto de la sección de introducción
  introduccion:
    "Agradezco a Dios por cada bendición en mi vida y a mis padres, por su amor y por hacer posible este sueño, acompañándome en cada momento. Hoy inicia un nuevo camino, lleno de retos y esperanzas, una etapa que marca el comienzo de grandes ilusiones. Este día tan especial e inolvidable ha llegado, y queremos compartirlo con ustedes.",

  padres: ["Sra. Alba Fabiola Ku Ceh", "Sr. Bardo Antonio May Lopez"],
  padrinos: ["Sra. Cecilia Mercedes Ku Ceh", "Sr. Julio César Koh May"],

  cuentaRegresiva: {
    imagen: img("countdown-regina.webp"),
    mensaje: "Para este día tan especial",
    mensajeFinal: "¡Es el gran día!",
  },

  eventos: {
    misa: {
      lugar: "Iglesia San Miguel Arcángel",
      direccion: "Calle 22 x 23 y 21, Centro",
      hora: "7:30pm",
      mapa: "https://maps.google.com/?q=20.583494,-90.002274",
      imagen: img("edificio.webp"),
      imagenExtra: img("reloj-bolsillo.webp"),
    },
    recepcion: {
      lugar: "Terraza Ventura",
      direccion: "Calle 20 x 23 y 25",
      hora: "A partir de las 9:00pm",
      mapa: "https://maps.google.com/?q=20.581648,-90.000748",
      imagen: img("espejo-jarron.webp"),
    },
  },

  vestimenta: { texto: "DE GALA" },
  regalo: {
    titulo: "¡Gracias por formar parte de este día!",
    texto:
      "Si deseas obsequiarme un pequeño detalle, un sobre será una bonita forma de demostrarme tu cariño.",
  },

  confirmacion: {
    imagen: img("confirmacion-regina.webp"),
    // false = oculta el botón "Confirmar asistencia" (modo pruebas)
    activa: false,
    fechaLimite: "2026-12-25T23:59:00",
    // URLs del Apps Script (GET: lista de invitados, POST: registrar)
    getUrl:
      "https://script.google.com/macros/s/AKfycbxCEPfzR5pvwSVoRQoA9ThLPBBsGU-eAgYWVP4dVToTPqcuyt96gASkvMPG-VLJLgPW/exec",
    postUrl:
      "https://script.google.com/macros/s/AKfycbz5B-i-NxmBcuZg5y2CLKZPrbwGd7JpUfwX-jZ55XdVDw5cBU_F5blXZG85cgpMuwD3/exec",
  },

  // Se muestran las primeras `galeriaVisibles` y el botón "Ver más" revela el resto
  galeria: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => img(`galeria-regina-${n}.webp`)),
  galeriaVisibles: 6,

  musica: audio("enchanted.mp3"),

  creditos:
    "Desarrollo web por Javier Ortiz Miss  |  Diseño por Fernanda Perera Barrera",
};

export default invitacion;
