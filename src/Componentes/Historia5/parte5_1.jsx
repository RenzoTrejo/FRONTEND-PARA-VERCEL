import React from 'react';
import { Link } from 'react-router-dom';
import './diseno5_1.css'; 

export default function Parte5() {
  const acuerdo = {
    comprador: 'Andrés Castillo ',
    compradorDetalle: 'Ing. Industrial · 4.9 ★',
    compradorTelefono: '676 767 676',
    producto: 'Cálculo de una variable — Stewart, 8.ª ed.',
    categoria: 'Libros de texto · Cálculo I · Muy buen estado',
    montoAcordado: '88.00',
    precioPedido: '95.00',
    codigoAcuerdo: 'A–2314',
    fechaGenerado: '31/08/2026'
  };

  return (
    <div className="card-trato-cerrado">
      <div className="icono-check-circulo">
        <svg className="check-svg" viewBox="0 0 24 24">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>

      <h1>¡Trato cerrado!</h1>
      <p className="subtitulo-trato">
        Aceptaste la oferta de {acuerdo.comprador}. Ahora propongan un punto y un horario de encuentro dentro del campus.
      </p>

      
      <div className="caja-producto-acordado">
        <div className="foto-placeholder"></div>
        <div className="info-prod">
          <h3>{acuerdo.producto}</h3>
          <p className="cat-prod">{acuerdo.categoria}</p>
          <div className="monto-linea">
            <strong>S/ {acuerdo.montoAcordado}</strong>
            <span>monto acordado (precio pedido S/ {acuerdo.precioPedido})</span>
          </div>
        </div>
      </div>

      
      <div className="grid-detalles-acuerdo">
        <div className="col-detalle">
          <span className="label-seccion">COMPRADOR</span>
          <p className="valor-principal">{acuerdo.comprador}</p>
          <p className="valor-sub">{acuerdo.compradorDetalle}</p>
          <p className="valor-sub">{acuerdo.compradorTelefono}</p>
        </div>

        <div className="col-detalle">
          <span className="label-seccion">CÓDIGO DEL ACUERDO</span>
          <p className="valor-principal">{acuerdo.codigoAcuerdo}</p>
          <p className="valor-sub">Generado el {acuerdo.fechaGenerado}</p>
        </div>

        <div className="col-detalle">
          <span className="label-seccion">SIGUIENTE PASO</span>
          <p className="valor-principal">Coordinar el encuentro</p>
          <p className="valor-sub">Tienen 48 horas para acordarlo</p>
        </div>
      </div>

      <div className="banner-alerta-reserva">
        Las otras 67 ofertas de este aviso se rechazaron automáticamente y el aviso quedó reservado hasta la entrega
      </div>

      
      <div className="fila-acciones-trato">
        <Link to="/coordinar-encuentro" className="btn-terracota-primario" style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>
          Proponer punto y horario
        </Link>
        <Link to="/mis-acuerdos" className="btn-borde-secundario" style={{ textDecoration: 'none', display: 'inline-block', textAlign: 'center' }}>
          Ver mis acuerdos
        </Link>
      </div>
    </div>
  );
}