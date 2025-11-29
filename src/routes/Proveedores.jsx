export function Proveedores() {
  return (
    <div className="content-nosotros">
      <div className="imagen-nosotros-img">
        <img
          className="nosotros-empresa-img"
          src="/img/empresa.png"
          alt="empresa"
        />
      </div>
      <div className="proveedores-clientes">
        <h1>🍃 Proveedores y Clientes </h1>
        <div className="bm2">
          <h1>🍃 Acceso a proveedores</h1>
          <div className="centro-b2m">
            <div className="card-b2m">
              <h2>B2M</h2>
              <p>
                - Realiza el pre-registro de tu factura (paso obligatorio para
                el pago de tu factura).
              </p>
              <p> - Visualiza el estado de la factura.</p>
              <p> - Descarga de comprobantes de retención.</p>
              <button className="ebiz"> Acceder a eBIZ</button>
            </div>
            <div className="text-download">
              <a href="">
                <i class="bi bi-download"> ¿Quieres ser un nuevo proveedor?</i>
              </a>
              <a href="">
                <i class="bi bi-download"> Descarga de manuales</i>
              </a>
              <a href="">
                <i class="bi bi-download">
                  Política Integrada de los Sistemas de Gestión
                </i>
              </a>
            </div>
            <div className="card-b2m-2">
              <h2>Plataforma de mesa de servicios</h2>
              <p>- Conoce el detalle de tu pago</p>
              <p>
                - Consulta la diferencia de importe entre lo facturado y lo
                publicado.
              </p>
              <p> - Solicita un comprobante de pago.</p>
              <p>- Otras consultas relacionadas con el pago de tu documento.</p>
              <button className="ebiz-2"> Acceder</button>
            </div>
            <div className="text-download-2">
              <a href="">
                <i class="bi bi-download"> Guía de compromisos éticos</i>
              </a>
              <a href="">
                <i class="bi bi-download">
                  Cláusula informativa sobre el tratamiento de datos personales
                  al usar trato
                </i>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="acceso-clientes-content">
        <h1>🍃 Acceso a clientes</h1>
        <div className="clientes-medio">
          <img
            className="señor-pan"
            src="https://www.alicorp.com.pe/images/proveedores/proveedores_480x200.webp"
            alt="señor"
          />
          <div className="text-clientes">
            <h2>¿Ya conoces nuestra plataforma insuma?</h2>
            <p>
              Con ella puedes acceder a más de 800 productos de diferentes
              categorías<br></br> y marcas, para realizar tus pedidos y
              abastecer tu negocio según<br></br> tus tiempos y necesidades.
            </p>
            <p>Haz tu pedido aquí</p>
            <button className="insuma">Acceder a Insuma</button>
          </div>
        </div>
      </div>
      <div className="slogan-todo-all">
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
