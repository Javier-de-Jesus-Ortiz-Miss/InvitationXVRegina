import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/stylesheet.css";
import "./styles/react-root.css";
import "./styles/v2.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
