import React from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./index.css";

import PaginaPrincipal from "./PaginaPrincipal";
import Generador from "./pages/Generador";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <BrowserRouter>

    <Routes>

      {/* INVITACIÓN PRINCIPAL */}

      <Route
        path="/"
        element={<PaginaPrincipal />}
      />

      {/* GENERADOR DE INVITACIONES */}

      <Route
        path="/generador"
        element={<Generador />}
      />

    </Routes>

  </BrowserRouter>
);