export function Nosotros() {
  return (
    <div className="content-nosotros">
      <div className="imagen-nosotros-img">
        <img
          className="nosotros-empresa-img"
          src={`${process.env.PUBLIC_URL}/img/empresa.png`}
          alt="empresa"
        />
      </div>
      <div className="somos-alicorp">
        <h2>🍃Somos PolySteban</h2>
        <div className="card-and-text">
          <div className="first-card">
            <h2>
              Alimentamos<br></br> una mañana mejor
            </h2>
            <p>
              Porque alimentar es inspirar, mejorar, crecer; es cambiar<br></br>
              el mundo. Esta no es una declaración, es un<br></br> movimiento.
            </p>
          </div>
          <div className="second-card">
            <p>
              Empezamos en Perú como una compañía de aceite y jabones; nos
              expandimos al rubro de alimentos, cuidado del hogar y personal.
              Hoy alimentamos el crecimiento de cada país donde estamos y
              mejoramos la calidad de vida de nuestros colaboradores,
              proveedores, inversionistas, consumidores y comunidades.<br></br>
              <br></br>
              Este es el norte que seguimos y la razón que nos motiva a innovar,
              a mejorarcada acción que realizamos, en línea con nuestros valores
              y pilares estratégicos.
            </p>
          </div>
        </div>
      </div>
      <div className="botones-nosotros">
        <input type="button" value="Nuestra Historia" />
        <input type="button" value="Memoria Anual 2024" />
      </div>
      <section className="presencia">
        <div className="left">
          <h2>Presencia internacional</h2>
          <p>Tenemos operaciones comerciales en 7 países de Latinoamérica…</p>

          <button className="btn rojo">Consumo masivo</button>
          <button className="btn borde">Alicorp Soluciones - B2B</button>
          <button className="btn borde">Acuicultura</button>
        </div>

        <div className="right">
          <div className="mapa-container">
            <img
              src="https://www.alicorp.com.pe/images/nosotros/aboutus_mapa_en_consumergoods.webp"
              alt="mapa"
              className="mapa"
            />
          </div>
        </div>
      </section>
      <div className="container-all-negocios">
        <div className="title-negocios">
          <h1>🍃Negocios</h1>
        </div>

        <div className="cuadros-negocios">
          <div className="negocio-card">
            <img
              className="negocios-card"
              src="https://www.alicorp.com.pe/images/inicio/inicio_600x300_consumomasivo.webp"
              alt="negocio"
            />
            <div className="negocio-overlay">
              <h1>Consumo Masivo</h1>
              <p>Alimentos, cuidado del hogar y cuidado personal</p>
              <p></p>
            </div>
          </div>

          <div className="negocio-card">
            <img
              className="negocios-card"
              src="https://www.alicorp.com.pe/images/inicio/inicio_600x300_alicorpb2b.webp"
              alt="empresa"
            />
            <div className="negocio-overlay">
              <h1>PolySteban Soluciones - B2B</h1>
              <p>
                Ingredientes e insumos para los sectores de panificación,
                gastronomía y grandes industrias
              </p>
            </div>
          </div>

          <div className="negocio-card">
            <img
              className="negocios-card"
              src="https://www.alicorp.com.pe/images/inicio/inicio_600x300_acuicultura.webp"
              alt="negocio"
            />
            <div className="negocio-overlay">
              <h1>Acuicultura</h1>
              <p>Alimentos balanceados para camarón, salmón y peces</p>
            </div>
          </div>
        </div>
      </div>
      <section className="nuestros-valores-nosotros">
        <h1>🍃 Nuestros valores</h1>
        <div className="card-nosotros">
          <div className="card-nosotros-beetween">
            <img
              className="nosotros-imagen"
              src="https://www.alicorp.com.pe/images/nosotros/valores-alicorp-lideramos.webp"
              alt="xd"
            />
            <h4>Lideramos con pasión</h4>
            <p>
              Ponemos el corazón en todo lo que hacemos. Sentimos orgullo y
              convertimos<br></br> nuestra energía, optimismo y determinación en
              resultados que crean valor
            </p>
          </div>
          <div className="card-nosotros-beetween">
            <img
              className="nosotros-imagen"
              src="https://www.alicorp.com.pe/images/nosotros/valores-alicorp-estamos-en-la-cancha.webp"
              alt="xd"
            />
            <h4>Lideramos con pasión</h4>
            <p>
              Conocemos profundamente a nuestros consumidores y clientes, lo que
              nos permite<br></br> innovar e impactarvidas, transformando
              mercados con nuestras marcas, productos<br></br> y servicios
              diferenciados.
            </p>
          </div>
        </div>
      </section>
      <div className="full-slogaan">
        <div className="slogan">
          <div className="slogan-todo">
            <img
              className="slogan-edit"
              src={`${process.env.PUBLIC_URL}/img/slogan2.png`}
              alt="slogan"
            />
            <div className="icons-slogan">
              <a href="">
                <i class="bi bi-facebook"></i>
              </a>
              <a href="">
                <i class="bi bi-instagram"></i>
              </a>
              <a href="">
                <i class="bi bi-linkedin"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-all">
          <div className="footer-content">
            <h4>Acerca de PolySteban</h4>
            <div className="links-footer">
              <a href="">Nosotros</a>
              <a href="">Donde estamos</a>
              <a href="">Oportunidades PolySteban</a>
              <a href="">Inversionistas</a>
              <a href="">Clientes y proveedores</a>
              <a href="">Promociones</a>
              <a href="">Línea ética PolySteban</a>
            </div>
          </div>
          <div className="footer-content">
            <h4>Productos y soluciones</h4>
            <div className="links-footer">
              <a href="">Consumo masivo</a>
              <a href="">PolySteban soluciones</a>
              <a href="">Oportunidades PolySteban</a>
              <a href="">Acuicultura</a>
            </div>
          </div>
          <div className="footer-content">
            <h4>Central telefónica</h4>
            <div className="links-footer">
              <p>De lunes a sábado</p>
              <p>9:00 am - 7:00pm</p>
              <p>Lima +511 315 0800</p>
            </div>
          </div>
          <div className="footer-content">
            <h4>Servicio al cliente</h4>
            <div className="links-footer">
              <a href="">Contacto</a>
              <p>De lunes a viernes</p>
              <p>
                8:00am - 6:00pm
                <p>sábado 9:00am - 2:00pm</p>
                <p>Lima +511 708 9300</p>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
