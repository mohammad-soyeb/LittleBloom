import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "../styles/styles.css";
import "../styles/pages.css";
import "../styles/page-navigation.css";
import "../styles/playful.css";
import "../styles/theme.css";
import "../styles/mobile.css";
import "../styles/refined.css";
import "../styles/reference-design.css";
import "../styles/type.css";
import "../styles/dark.css";
import "../styles/fonts.css";
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
