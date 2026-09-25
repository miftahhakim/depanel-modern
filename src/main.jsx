import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Bootstrap hanya sebagai dasar grid/layout
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Icons
import "bootstrap-icons/font/bootstrap-icons.css";

// Custom CSS kita (akan dibuat di step berikutnya)
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
