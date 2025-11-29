export function Bienvenida() {
  return (
    <div className="container-bienvenida">
      <div className="lado-izq">
        <h1>🍃Bienvenidos a</h1>
        <h1 className="text-decoration">PolySteban</h1>
        <input type="button" value="Quienes somos" />
      </div>

      <div className="lado-der">
        <p className="parrafo">
          Empezamos como una compañía de aceite y jabones, nos expandimos al
          rubro de alimentos, cuidado del hogar y personal. Hoy alimentamos el
          crecimiento de cada país donde estamos y mejoramos la calidad de vida
          de nuestros colaboradores, proveedores, inversionistas, consumidores y
          comunidades.
        </p>
      </div>
    </div>
  );
}
