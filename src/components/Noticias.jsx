export function Noticias() {
  return (
    <div className="container-all-noticias">
      <div className="title-noticia">
        <h1>🍃Noticias</h1>
      </div>

      <div className="cuadros-noticias">
        <div className="noticia-card">
          <img
            className="edificio-card"
            src={`${process.env.PUBLIC_URL}/img/edificio.png`}
            alt="edificio"
          />
          <p className="fecha-ali">31/10/2025</p>
          <p className="parrafooo">
            PolySteban presenta resultados financieros del tercer trimestre 2025
          </p>
        </div>

        <div className="noticia-card">
          <img
            className="edificio-card"
            src={`${process.env.PUBLIC_URL}/img/empresa.png`}
            alt="empresa"
          />
          <p className="fecha-ali">28/10/2025</p>
          <p className="parrafooo">
            BCP aprobó línea de confirming social por a PolySteban para
            fortalecer financieramente a las Pymes
          </p>
        </div>

        <div className="noticia-card">
          <img
            className="edificio-card"
            src={`${process.env.PUBLIC_URL}/img/edificio.png`}
            alt="edificio"
          />
          <p className="fecha-ali">01/10/2025</p>
          <p className="parrafooo">
            PolySteban refuerza su expansión regional con la adquisición de
            Jabonería Wilson en Ecuador
          </p>
        </div>
      </div>
    </div>
  );
}
