import { useState } from "react";
import { href } from "react-router-dom";

export function Content() {
  const [current, setCurrent] = useState(0);
  const slides = [
    {
      title:
        "Reporte integrado 2024: Nuestra estrategia de negocio y sostenibilidad",
      subtitle:
        "Descubre nuestros resultados y desempeño alineado con nuestro propósito de Alimentar un mañana mejor.",
      img: process.env.PUBLIC_URL + "/img/edificio.png",

      alt: "imagen-edificio",
    },
    {
      title: '"Somos el motor", la canción del emprendedor',
      subtitle:
        "Junto a los Hermanos Yaipén, realizamos este homenaje a los miles de emprendedores que hacen crecer esta país.",
      img: process.env.PUBLIC_URL + "/img/yaipen.png",

      alt: "slide2",
    },
    {
      title: "Tú eres el motor y nosotros tu aliado para seguir creciendo",
      subtitle:
        "En PolySteban, hemos acompañado a la fecha a más de 160 mil clientes en todo el país a través de asesorías y herramientas para fortalecer sus negocios.",
      img: process.env.PUBLIC_URL + "/img/distribuidora.png",

      alt: "slide3",
    },
  ];

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  return (
    <div className="content-carousel">
      <button className="arrow left" onClick={prevSlide}>
        &lt;
      </button>
      <button className="arrow right" onClick={nextSlide}>
        &gt;
      </button>

      <ul
        className="slider-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <li key={index}>
            <div className="content">
              <div className="content-all">
                <div className="letters">
                  <h1>{slide.title}</h1>
                  <h3>{slide.subtitle}</h3>
                  <input type="button" value="Ver más" />
                </div>
                <div className="imagen-costado">
                  <img
                    className="edificio-img"
                    src={slide.img}
                    alt={slide.alt}
                  />
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
