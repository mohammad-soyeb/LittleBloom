import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";
import "./pages/pages.css";
import "./page-navigation.css";
import "./playful.css";
import "./theme.css";
import "./mobile.css";
import "./refined.css";
import "./reference-design.css";
import "./type.css";
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
