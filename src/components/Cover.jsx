export default function Cover({ portada, nombre, fecha }) {
  return (
    <div className="cover">
      <img src={portada.imagen} alt={portada.alt} className="cover-image" />
      <div className="cover-text-group">
        <div className="text-cover fade-in-opacity"><p>{portada.titulo}</p></div>
        <div className="name-cover fade-in-opacity"><p>{nombre}</p></div>
        <div className="text-date fade-in-opacity"><p>{fecha}</p></div>
      </div>
    </div>
  );
}
