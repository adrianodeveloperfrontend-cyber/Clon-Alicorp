import { useState } from "react";

export function Register() {
  const [registrado, setRegistrado] = useState(false);
  const [datos, setDatos] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    dni: "",
    direccion: "",
    postal: "",
    password: "",
  });

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const respuesta = await fetch("http://localhost/backend/registrar.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });

    const resultado = await respuesta.json();

    if (resultado.status === "ok") {
      setRegistrado(true);
    } else {
      alert("Error al registrar: " + resultado.mensaje);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        {!registrado ? (
          <>
            <h2>Registrarse</h2>

            <form onSubmit={handleSubmit}>
              <label>Nombre</label>
              <input
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                required
                onChange={handleChange}
              />

              <label>Apellido</label>
              <input
                type="text"
                name="apellido"
                placeholder="Tu apellido"
                required
                onChange={handleChange}
              />

              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="@gmail.com"
                required
                onChange={handleChange}
              />

              <label>Teléfono</label>
              <input
                type="number"
                name="telefono"
                placeholder="+51 ..."
                required
                onChange={handleChange}
              />

              <label>DNI</label>
              <input
                type="text"
                name="dni"
                placeholder="********"
                required
                onChange={handleChange}
              />

              <label>Dirección</label>
              <input
                type="text"
                name="direccion"
                placeholder="Tu dirección"
                required
                onChange={handleChange}
              />

              <label>Código Postal</label>
              <input
                type="number"
                name="postal"
                placeholder="Código Postal"
                required
                onChange={handleChange}
              />

              <label>Contraseña</label>
              <input
                type="password"
                name="password"
                placeholder="********"
                required
                onChange={handleChange}
              />

              <button type="submit">Registrarse</button>
            </form>
          </>
        ) : (
          <>
            <h2>Datos Registrados</h2>

            <p>
              <strong>Nombre:</strong> {datos.nombre}
            </p>
            <p>
              <strong>Apellido:</strong> {datos.apellido}
            </p>
            <p>
              <strong>Email:</strong> {datos.email}
            </p>
            <p>
              <strong>Teléfono:</strong> {datos.telefono}
            </p>
            <p>
              <strong>DNI:</strong> {datos.dni}
            </p>
            <p>
              <strong>Dirección:</strong> {datos.direccion}
            </p>
            <p>
              <strong>Código Postal:</strong> {datos.postal}
            </p>

            <p style={{ marginTop: "20px", fontWeight: "bold" }}>
              ✔ Registro completado correctamente
            </p>
          </>
        )}
      </div>
    </div>
  );
}
