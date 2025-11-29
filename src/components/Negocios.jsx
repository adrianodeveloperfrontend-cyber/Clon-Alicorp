export function Negocios() {
  return (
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
  );
}
