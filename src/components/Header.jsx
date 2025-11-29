import { Link } from "react-router-dom";

export function Header() {
  return (
    <div className="header">
      <div className="content-header">
        <Link to="/">
          <img
            className="logo"
            src={process.env.PUBLIC_URL + "/img/logo.png"}
            alt="logo"
          />
        </Link>

        <div className="a-nav">
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/inventario">Inventario</Link>
          <Link to="/proveedores">Operaciones Clientes</Link>

          <Link to="/register">
            <i className="bi bi-person-circle"></i>
          </Link>

          <Link to="/carrito">
            <i className="bi bi-cart2"></i>
          </Link>
        </div>
      </div>
    </div>
  );
}
