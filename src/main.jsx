import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // ← use "./App" instead of "@/App" for now to be safe
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
