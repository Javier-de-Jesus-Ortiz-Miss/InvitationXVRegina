// Imagen decorativa posicionada por su clase CSS.
export default function Decor({ className, src, alt = "image" }) {
  return (
    <div className={className}>
      <img src={src} alt={alt} />
    </div>
  );
}
