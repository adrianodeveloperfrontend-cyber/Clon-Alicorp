import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./header.css";
import "./content.css";
import "./bienvenida.css";
import "./noticias.css";
import "./register.css";
import "./marcas.css";
import "./negocio.css";
import "./sostenibilidad.css";
import "./section.css";
import "./slogan.css";
import "./footer.css";
import "./inventario.css";
import "./carrito.css";
import "./nosotros.css";
import "./proveedores.css";
import "./responsive.css";
import { HashRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { Content } from "./components/Content";
import { Bienvenida } from "./components/Bienvenida";
import { Noticias } from "./components/Noticias";
import { Marcas } from "./components/Marcas";
import { Register } from "./components/Register";
import { Negocios } from "./components/Negocios";
import { Sostenibilidad } from "./components/Sostenibilidad";
import { Section } from "./components/Section";
import { Slogan } from "./components/Slogan";
import { Footer } from "./components/Footer";
import { Inventario } from "./routes/Inventario";
import { Carrito } from "./routes/Carrito";
import { Nosotros } from "./routes/Nosotros";
import { Proveedores } from "./routes/Proveedores";

function App() {
  const [carrito, setCarrito] = useState([]);

  const quitarDelCarrito = (index) => {
    const copia = [...carrito];
    copia.splice(index, 1);
    setCarrito(copia);
  };

  return (
    <>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Content />
              <Bienvenida />
              <Noticias />
              <Marcas />
              <Negocios />
              <Sostenibilidad />
              <Section />
              <Slogan />
              <Footer />
            </>
          }
        />
        <Route path="/register" element={<Register />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/proveedores" element={<Proveedores />} />

        <Route
          path="/inventario"
          element={<Inventario carrito={carrito} setCarrito={setCarrito} />}
        />

        <Route
          path="/carrito"
          element={
            <Carrito carrito={carrito} quitarDelCarrito={quitarDelCarrito} />
          }
        />
      </Routes>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <HashRouter>
    <App />
  </HashRouter>
);
