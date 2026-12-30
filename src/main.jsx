import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { initTheme, shouldBoot } from "./lib/theme";

initTheme();
// Set before first paint so hero animations wait behind the intro.
if (shouldBoot()) document.documentElement.classList.add("booting");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
