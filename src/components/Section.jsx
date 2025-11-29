export function Section() {
  return (
    <div className="section-doble">
      <div className="doble-mitad">
        <div className="mitad-card">
          <img
            className="section-img"
            src="https://www.alicorp.com.pe/images/inicio/inicio_480x200_oportunidades.webp"
            alt="mujeres"
          />
          <h3>Oportunidades PolySteban</h3>
          <p>
            En PolySteban buscamos talentos que cambien el mundo<br></br> ¿Estás
            listo para tu nuevo reto profesional? Encuentra todas nuestras
            <br></br>
            ofertas laborales aquí.
          </p>
        </div>

        <div className="mitad-card">
          <img
            className="section-img"
            src="https://www.alicorp.com.pe/images/inicio/inicio_480x200_inversionistas.webp"
            alt="mujeres"
          />
          <h3>Inversionistas</h3>
          <p>
            Conoce más sobre nuestros reportes financieros, gobierno corporativo
            <br></br>e información relevante de PolySteban.
          </p>
        </div>
      </div>
    </div>
  );
}
