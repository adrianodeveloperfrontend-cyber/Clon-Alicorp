import { useState } from "react";

export function Inventario({ carrito, setCarrito }) {
  const [activeTab, setActiveTab] = useState("alimentos");

  const añadirCarrito = (nombre, precio, img) => {
    const index = carrito.findIndex((p) => p.nombre === nombre);

    if (index >= 0) {
      const nuevoCarrito = [...carrito];
      nuevoCarrito[index].cantidad++;
      setCarrito(nuevoCarrito);
    } else {
      const nuevo = { nombre, precio, img, cantidad: 1 };
      setCarrito([...carrito, nuevo]);
    }
  };

  const quitarCarrito = (nombre) => {
    const index = carrito.findIndex((p) => p.nombre === nombre);

    if (index >= 0) {
      const nuevoCarrito = [...carrito];

      if (nuevoCarrito[index].cantidad > 1) {
        nuevoCarrito[index].cantidad--;
        setCarrito(nuevoCarrito);
      } else {
        setCarrito(nuevoCarrito.filter((p) => p.nombre !== nombre));
      }
    }
  };

  return (
    <div className="inventario">
      <div className="inventario-content">
        <h1>Inventario</h1>
      </div>

      <div className="section-inventario">
        <a
          className={activeTab === "alimentos" ? "active" : ""}
          onClick={() => setActiveTab("alimentos")}
        >
          Alimentos
        </a>
        <a
          className={activeTab === "hogar" ? "active" : ""}
          onClick={() => setActiveTab("hogar")}
        >
          Cuidado del hogar
        </a>
        <a
          className={activeTab === "personal" ? "active" : ""}
          onClick={() => setActiveTab("personal")}
        >
          Cuidado Personal
        </a>
      </div>

      <div className="contenido-seccion">
        {activeTab === "alimentos" && (
          <div className="galeria">
            <div className="card-item">
              <img
                src="https://www.finvian.com/vista/imagen/producto/fa_1657807106366_t7ahio89fxal7up.PNG"
                alt="aceite"
              />
              <h4>
                Paquete de Aceite Primor<br></br> X 12 und
              </h4>
              <p>S/ 139.20</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Aceite Primor",
                    139.2,
                    "https://www.finvian.com/vista/imagen/producto/fa_1657807106366_t7ahio89fxal7up.PNG"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Aceite Primor")}
              ></i>
            </div>

            <div className="card-item">
              <img
                src="https://www.tiendaperuonline.com/cdn/shop/products/3_1200x1200.jpg?v=1687197940"
                alt="mayonesa"
              />
              <h4>
                Mayonesa AlaCena<br></br> X 6 und
              </h4>
              <p>S/ 57</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Mayonesa Alacena",
                    57,
                    "https://www.tiendaperuonline.com/cdn/shop/products/3_1200x1200.jpg?v=1687197940"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Mayonesa Alacena")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://dojiw2m9tvv09.cloudfront.net/53648/product/sintitulo0634.png"
                alt="cereales"
              />
              <h4>
                Cereal Copix<br></br> X 10 und
              </h4>
              <p>S/ 30</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Cereal Copix",
                    30,
                    "https://dojiw2m9tvv09.cloudfront.net/53648/product/sintitulo0634.png"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Cereal Copix")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://alem.tufacel.com/assets/uploads/7092a95c6aa666823334ebe1b8a4b14b.jpg"
                alt="galletas"
              />
              <h4>
                Galleta Casino<br></br> X 8 und
              </h4>
              <p>S/ 20 </p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Galleta Casino",
                    20,
                    "https://alem.tufacel.com/assets/uploads/7092a95c6aa666823334ebe1b8a4b14b.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Cereal Copix")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://www.rosadito.com.pe/wp-content/uploads/2020/10/DON-VITTORIO-SOPA.jpg"
                alt="fideos"
              />
              <h4>
                Fideos Don Vitorio<br></br> X 10 und
              </h4>
              <p>S/ 20</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Galleta Casino",
                    20,
                    "https://www.rosadito.com.pe/wp-content/uploads/2020/10/DON-VITTORIO-SOPA.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Fideos Don Vitorio")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://golosinasari.com/img/productos/PRODUCTO320.jpg"
                alt="fideos"
              />
              <h4>
                Paquete de Glacitas<br></br> X 6 unidades
              </h4>
              <p>S/ 25</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Galleta Glacitas",
                    25,
                    "https://golosinasari.com/img/productos/PRODUCTO320.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Galletas Glacitas")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://golosinasari.com/img/productos/PRODUCTO330.jpg"
                alt="fideos"
              />
              <h4>
                Galletas Marquesitas<br></br> X 10 und
              </h4>
              <p>S/ 12.50</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Galleta Marquesitas",
                    12.5,
                    "https://golosinasari.com/img/productos/PRODUCTO330.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Galletas Marquesitas")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://www.supermaxi.com/wp-content/uploads/2024/12/7750243054362-1.jpg"
                alt="fideos"
              />
              <h4>
                Salsa de tomate AlaCena<br></br> X 8 und
              </h4>
              <p>S/ 25.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Salsa de tomate Alacena",
                    25.9,
                    "https://www.supermaxi.com/wp-content/uploads/2024/12/7750243054362-1.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Salsa de tomate Alacena")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://golosinasari.com/img/productos/PRODUCTO318.jpg"
                alt="fideos"
              />
              <h4>
                Galletas Chomp<br></br> X 8 und
              </h4>
              <p>S/ 10.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Galletas Chomp",
                    10.9,
                    "https://golosinasari.com/img/productos/PRODUCTO318.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Galletas Chomp")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://golosinasari.com/img/productos/PRODUCTO317.jpg"
                alt="fideos"
              />
              <h4>
                Paquete ChocoBum!<br></br> X 9 und
              </h4>
              <p>S/ 15.50</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Galletas Chocobum!",
                    15.5,
                    "https://golosinasari.com/img/productos/PRODUCTO317.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Galletas Chocobum!")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://wongfood.vtexassets.com/arquivos/ids/562183-800-auto?v=637932565405070000&width=800&height=auto&aspect=true"
                alt="fideos"
              />
              <h4>
                Paquete de Harina<br></br> X 6 und
              </h4>
              <p>S/ 20.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Harina",
                    20.9,
                    "https://wongfood.vtexassets.com/arquivos/ids/562183-800-auto?v=637932565405070000&width=800&height=auto&aspect=true"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Harina")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://peruvianboxofficial.com/cdn/shop/products/image_47065c01-d7ca-41d0-9b42-2d8a02f8d71c_1200x1200.jpg?v=1616446656"
                alt="fideos"
              />
              <h4>Paquete de Galletas Tejanas X 5 und</h4>
              <p>S/ 15.50</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Galletas Tejanas",
                    15.5,
                    "https://peruvianboxofficial.com/cdn/shop/products/image_47065c01-d7ca-41d0-9b42-2d8a02f8d71c_1200x1200.jpg?v=1616446656"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Galletas Tejanas")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://golosinasari.com/img/productos/PRODUCTO461.jpg"
                alt="fideos"
              />
              <h4>
                Paquete de Panetón<br></br> X 8 und
              </h4>
              <p>S/ 40.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Panetón",
                    40.9,
                    "https://golosinasari.com/img/productos/PRODUCTO461.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Panetón")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://golosinasari.com/img/productos/PRODUCTO337.jpg"
                alt="fideos"
              />
              <h4>
                Paquete de galleta Soda<br></br> X 6 und
              </h4>
              <p>S/ 10.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Galleta Soda",
                    10.9,
                    "https://golosinasari.com/img/productos/PRODUCTO337.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Galleta Soda")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://static.wixstatic.com/media/734972_cfcca004ebc24e908067f18a65a61526.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
                alt="fideos"
              />
              <h4>
                Paquete de Mantequilla<br></br> X 4 und
              </h4>
              <p>S/ 15</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Mantequilla Manty",
                    15,
                    "https://static.wixstatic.com/media/734972_cfcca004ebc24e908067f18a65a61526.jpg/v1/fit/w_500,h_500,q_90/file.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Mantequilla Manty")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://plazavea.vteximg.com.br/arquivos/ids/30281224-512-512/20466330.jpg"
                alt="fideos"
              />
              <h4>Paquete de fideos Lavaggi X 5 und</h4>
              <p>S/ 20.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Fideos Lavaggi",
                    20.9,
                    "https://plazavea.vteximg.com.br/arquivos/ids/30281224-512-512/20466330.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Fideos Lavaggi")}
              ></i>
            </div>
          </div>
        )}
        {activeTab === "hogar" && (
          <div className="galeria">
            <div className="card-item">
              <img
                src="https://www.ofimarket.pe/cdn/shop/files/desodorante-amb-potpourri-360-ml-sapolio-sku-pr01611.jpg?v=1710348648&width=1500"
                alt="fideos"
              />
              <h4>
                Paquete Ambientador<br></br> X 8 und
              </h4>
              <p>S/ 25</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Ambientador",
                    25,
                    "https://www.ofimarket.pe/cdn/shop/files/desodorante-amb-potpourri-360-ml-sapolio-sku-pr01611.jpg?v=1710348648&width=1500"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Ambientador")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://mercury.vtexassets.com/arquivos/ids/20786937/image-7f465294609a4797a5ac2009439e6733.jpg?v=638827034315400000"
                alt="fideos"
              />
              <h4>Paquete de detergente Patito X 10 und</h4>
              <p>S/ 25</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Detergente Patito",
                    25,
                    "https://mercury.vtexassets.com/arquivos/ids/20786937/image-7f465294609a4797a5ac2009439e6733.jpg?v=638827034315400000"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Detergente Patito")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://promart.vteximg.com.br/arquivos/ids/8725249-380-380/130955.jpg?v=638785317038230000"
                alt="fideos"
              />
              <h4>Paquete de detergente Bolivar X 10 und</h4>
              <p>S/ 55.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Detergente Bolivar",
                    55.9,
                    "https://promart.vteximg.com.br/arquivos/ids/8725249-380-380/130955.jpg?v=638785317038230000"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Detergente Bolivar")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://vegaperu.vtexassets.com/arquivos/ids/166985/10081.jpg?v=638596854992100000"
                alt="fideos"
              />
              <h4>Paquete detergente Opal Ultra X 12 und</h4>
              <p>S/ 60.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Detergente Opal Ultra",
                    60.9,
                    "https://vegaperu.vtexassets.com/arquivos/ids/166985/10081.jpg?v=638596854992100000"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Detergente Opal Ultra")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://www.maryoriperu.com/wp-content/uploads/2020/05/ace-polvo-500-g.jpg"
                alt="fideos"
              />
              <h4>
                Paquete Detergente Ace<br></br> X 6 und
              </h4>
              <p>S/ 32.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Detergente Ace",
                    32.9,
                    "https://www.maryoriperu.com/wp-content/uploads/2020/05/ace-polvo-500-g.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Detergente Ace")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://metroio.vtexassets.com/arquivos/ids/609118/Detergente-en-Polvo-Marsella-Brisas-del-Norte-4kg-1-302726.jpg?v=638949477805370000"
                alt="fideos"
              />
              <h4>Paquete detergente Marsella X 8 und</h4>
              <p>S/ 22.40</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Detergente Marsella",
                    22.4,
                    "https://metroio.vtexassets.com/arquivos/ids/609118/Detergente-en-Polvo-Marsella-Brisas-del-Norte-4kg-1-302726.jpg?v=638949477805370000"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Detergente Marsella")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://ferrehuanca.limafac.pe/web/image/product.template/10985/image_1024?unique=7e5a942"
                alt="fideos"
              />
              <h4>Paquete detergente Sapolio X 5 und</h4>
              <p>S/ 19.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Detergente Sapolio",
                    19.9,
                    "https://ferrehuanca.limafac.pe/web/image/product.template/10985/image_1024?unique=7e5a942"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Detergente Sapolio")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://abarroteselprofe.com/wp-content/uploads/2023/09/DETERGENTE-TROME-AZUL-UNIDAD-130GR-scaled.jpg"
                alt="fideos"
              />
              <h4>Paquete detergente Trome X 12 und</h4>
              <p>S/ 27.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Detergente Trome",
                    27.9,
                    "https://abarroteselprofe.com/wp-content/uploads/2023/09/DETERGENTE-TROME-AZUL-UNIDAD-130GR-scaled.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Detergente Trome")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://dojiw2m9tvv09.cloudfront.net/54185/product/whatsapp-image-2022-10-09-at-3-12-01-pm3738.jpeg"
                alt="fideos"
              />
              <h4>
                Paquete jabón Jumbo<br></br> X 8 und
              </h4>
              <p>S/ 15.80</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Jabón Jumbo",
                    15.8,
                    "https://dojiw2m9tvv09.cloudfront.net/54185/product/whatsapp-image-2022-10-09-at-3-12-01-pm3738.jpeg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Jabón Jumbo")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://icnorteb2c.vteximg.com.br/arquivos/ids/156693-600-600/Suavizante-Lavanda-Amor-1900-Ml-1-656.jpg?v=637369072571470000"
                alt="fideos"
              />
              <h4>
                Paquete suavizante Amor<br></br> X 10 und
              </h4>
              <p>S/ 40.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Suavizante Amor",
                    40.9,
                    "https://icnorteb2c.vteximg.com.br/arquivos/ids/156693-600-600/Suavizante-Lavanda-Amor-1900-Ml-1-656.jpg?v=637369072571470000"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Suavizante Amor")}
              ></i>
            </div>
          </div>
        )}
        {activeTab === "personal" && (
          <div className="galeria-personal">
            <div className="card-item">
              <img
                src="https://saleor-s3.cuida.pe/products/492725-1_551dc4b7.png"
                alt="aceite"
              />
              <h4>
                Paquete dental Colgate<br></br> X 20 und
              </h4>
              <p>S/ 40.50</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Pasta dental Colgate",
                    40.5,
                    "https://saleor-s3.cuida.pe/products/492725-1_551dc4b7.png"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Pasta dental Colgate")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://corporacionliderperu.com/47490-large_default/oral-b-pasta-dental-x-70-gr-3d-white.jpg"
                alt="aceite"
              />
              <h4>
                Paquete dental Oral - B <br></br>X 10 und
              </h4>
              <p>S/ 20.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Pasta dental Oral - B",
                    20.9,
                    "https://corporacionliderperu.com/47490-large_default/oral-b-pasta-dental-x-70-gr-3d-white.jpg"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Pasta dental Oral - B")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://dojiw2m9tvv09.cloudfront.net/75518/product/01218735774.png"
                alt="aceite"
              />
              <h4>
                Paquete dental Dento<br></br> X 15 und
              </h4>
              <p>S/ 42.80</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Pasta dental Dento",
                    42.8,
                    "https://dojiw2m9tvv09.cloudfront.net/75518/product/01218735774.png"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Pasta dental Dento")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://images.ctfassets.net/tdc24j4ik3zq/4UFiVCiizhynxK3xdAvlNO/8fca4bf9bc4cae3c1bfe664f5a417755/file.png?fm=webp&q=75"
                alt="aceite"
              />
              <h4>
                Pack cepillos Oral - B<br></br> X 10 und
              </h4>
              <p>S/ 55.70</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Pack cepillos Oral - B",
                    55.7,
                    "https://dojiw2m9tvv09.cloudfront.net/75518/product/01218735774.png"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Pack cepillos Oral - B")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://plazavea.vteximg.com.br/arquivos/ids/30208165-450-450/20112734.jpg?v=638676869753500000"
                alt="aceite"
              />
              <h4>
                Paquete Shampoo H & S<br></br> X 15 und
              </h4>
              <p>S/ 50.90</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Shampoo H & S",
                    50.9,
                    "https://plazavea.vteximg.com.br/arquivos/ids/30208165-450-450/20112734.jpg?v=638676869753500000"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Shampoo H & S")}
              ></i>
            </div>
            <div className="card-item">
              <img
                src="https://amaras.pe/statics/amaras/media/shampoo-740x740.webp"
                alt="aceite"
              />
              <h4>
                Paquete shampoo hidratante sin sal<br></br> X 6 und
              </h4>
              <p>S/ 22.80</p>
              <i
                className="bi bi-plus-lg"
                onClick={() =>
                  añadirCarrito(
                    "Shampoo hidratante sin sal",
                    22.8,
                    "https://amaras.pe/statics/amaras/media/shampoo-740x740.webp"
                  )
                }
              ></i>
              <i
                className="bi bi-dash"
                onClick={() => quitarCarrito("Shampoo hidrantante sin sal")}
              ></i>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
