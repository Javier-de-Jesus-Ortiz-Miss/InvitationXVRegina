export default function Footer({ texto }) {
  return (
    <footer style={{ textAlign: "center", fontFamily: "'Montserrat',sans-serif", color: "#d8a64a", fontSize: "0.82rem", margin: "2.5rem 0 1.2rem 0", opacity: 0.65 }}>
      <span>{texto}</span>
    </footer>
  );
}
