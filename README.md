# Invitación XV años — React

Migración a React (Vite) de la invitación original en HTML/CSS/JS.

## Uso

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # genera /dist listo para publicar
```

## Estructura

```
public/img, public/audio   Imágenes y música de la invitación
src/config/invitacion.js   ← Todos los datos: nombres, fechas, lugares, URLs del Apps Script
src/components/            Una sección = un componente
src/hooks/                 Cuenta regresiva, animaciones fade-in, detección de escritorio
src/services/rsvp.js       Comunicación con Google Apps Script
src/styles/stylesheet.css  Estilos (idénticos al original)
```

## Nueva invitación

1. Reemplaza las imágenes en `public/img` y la música en `public/audio`.
2. Edita `src/config/invitacion.js`.
3. Si hay un Apps Script nuevo, cambia `confirmacion.getUrl` y `confirmacion.postUrl`.
