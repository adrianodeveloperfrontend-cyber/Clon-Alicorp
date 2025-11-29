import React, { useState } from "react";

export function Carrito({ carrito = [], quitarDelCarrito }) {
  const [metodoPago, setMetodoPago] = useState("tarjeta");
  const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );
  const [mostrarPago, setMostrarPago] = useState(false);

  const textoBoton = {
    tarjeta: "Pagar con Tarjeta 💳",
    yape: "Pagar con Yape 📱",
    plin: "Pagar con Plin 💸",
    efectivo: "Pagar en Efectivo 💰",
  }[metodoPago];

  return (
    <div className="carrito-container">
      <h2>🛒 Mi Carrito</h2>

      {carrito.length === 0 ? (
        <p className="vacio">No tienes productos en el carrito</p>
      ) : (
        <div className="carrito-layout">
          <div className="productos">
            {carrito.map((item, index) => (
              <div className="producto-card" key={index}>
                <img src={item.img} alt={item.nombre} />
                <div className="info">
                  <h4>{item.nombre}</h4>
                  <p>S/ {item.precio}</p>
                  <p>Cantidad: {item.cantidad}</p>
                  <button onClick={() => quitarDelCarrito(index)}>
                    Quitar ❌
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="resumen">
            <h3>Resumen de compra</h3>
            <p>
              Total: <strong>S/ {total.toFixed(2)}</strong>
            </p>

            <div className="metodo-pago">
              <label>Método de pago:</label>
              <select
                value={metodoPago}
                onChange={(e) => setMetodoPago(e.target.value)}
              >
                <option value="tarjeta">💳 Tarjeta</option>
                <option value="yape">📱 Yape</option>
                <option value="plin">💸 Plin</option>
                <option value="efectivo">💰 Efectivo</option>
              </select>
            </div>

            <button
              className="btn-comprar"
              onClick={() => setMostrarPago(true)}
            >
              {textoBoton}
            </button>
            {mostrarPago && (
              <div className="apartado-pago">
                {metodoPago === "tarjeta" && (
                  <>
                    <h4>💳 Pago con tarjeta</h4>
                    <input
                      className="input"
                      type="text"
                      placeholder="Número de tarjeta"
                    />
                    <input className="input" type="text" placeholder="MM/AA" />
                    <input className="input" type="text" placeholder="CVV" />
                    <button className="btn-confirmar">Confirmar pago</button>
                  </>
                )}

                {metodoPago === "yape" && (
                  <>
                    <h4>📱 Yape</h4>
                    <p>Escanea el QR o ingresa tu número</p>
                    <img
                      src="/img/yape-qr.png"
                      alt="QR Yape"
                      style={{
                        width: "200px",
                        margin: "15px auto",
                        display: "block",
                        borderRadius: "12px",
                      }}
                    />
                    <input
                      className="input"
                      type="text"
                      placeholder="Número Yape"
                    />
                    <button className="btn-confirmar">Confirmar pago</button>
                  </>
                )}

                {metodoPago === "plin" && (
                  <>
                    <h4>💸 Plin</h4>
                    <input className="input" placeholder="Número Plin" />
                    <button className="btn-confirmar">Confirmar pago</button>
                  </>
                )}

                {metodoPago === "efectivo" && (
                  <>
                    <h4>💰 Pago en efectivo</h4>
                    <p>Tu pedido se paga al momento de entrega</p>
                    <button className="btn-confirmar">Confirmar pedido</button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
