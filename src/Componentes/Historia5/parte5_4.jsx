import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import ModalConfirmar from './parte5_5modalConfirmar';
import ModalCancelar from './parte5_5modalCancelar';
import './diseno5_4.css';

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1'}/acuerdos`;
export default function DetalleAcuerdo() {
  const [datosAcuerdo, setDatosAcuerdo] = useState(null);
  const [modalCancelarAbierto, setModalCancelarAbierto] = useState(false);
  const [modalConfirmarAbierto, setModalConfirmarAbierto] = useState(false);
  const { idAcuerdo } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const cargarAcuerdo = async () => {
      try {
        const res = await fetch(`${API_URL}/${idAcuerdo}`);
        const json = await res.json();
        if (json.status === 'ok') {
          setDatosAcuerdo(json.data);
        }
      } catch (error) {
        console.error('Error al obtener detalle:', error);
      }
    };
    cargarAcuerdo();
  }, [idAcuerdo]);

  const ejecutarConfirmacion = async () => {
    try {
      const res = await fetch(`${API_URL}/${idAcuerdo}/estado`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estadoBd: 'entregado' }),
      });
      if (res.ok) {
        setModalConfirmarAbierto(false);
        navigate('/acuerdos');
      }
    } catch (error) {
      console.error('Error al confirmar entrega:', error);
    }
  };

  const ejecutarCancelacion = async (motivoCancelacion, comentarioCancelacion) => {
    try {
      const res = await fetch(`${API_URL}/${idAcuerdo}/estado`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          estadoBd: 'cancelado',
          motivoCancelacion,
          comentarioCancelacion,
        }),
      });
      if (res.ok) {
        setModalCancelarAbierto(false);
        navigate('/acuerdos');
      }
    } catch (error) {
      console.error('Error al cancelar acuerdo:', error);
    }
  };

  if (!datosAcuerdo) {
    return (
      <div className="detalle-acuerdo-contenedor">
        <h2>Cargando acuerdo...</h2>
        <Link to="/acuerdos">Volver a mis acuerdos</Link>
      </div>
    );
  }

  return (
    <div className="detalle-acuerdo-contenedor">
      <div className="breadcrumb-linea">
        <Link to="/acuerdos" className="link-crumb">Mis acuerdos</Link>
        <span className="separador-crumb">›</span>
        <strong>{datosAcuerdo.id}</strong>
      </div>

      <div className="cabecera-detalle">
        <div className="titulo-badge">
          <h1>Acuerdo {datosAcuerdo.id}</h1>
          <span className="badge-estado badge-verde-claro">{datosAcuerdo.estado}</span>
        </div>
        <button className="btn-link-rojo">Reportar a la contraparte</button>
      </div>

      <div className="card-producto-resumen">
        <img src={datosAcuerdo.producto.imagen} alt={datosAcuerdo.producto.titulo} className="imagen-producto-detalle" />
        <div className="info-prod-detalle">
          <h2>{datosAcuerdo.producto.titulo}</h2>
          <p className="cat-prod">{datosAcuerdo.producto.detalles}</p>
          <div className="precio-prod-detalle">
            <h3>S/ {datosAcuerdo.producto.precioFinal}</h3>
            <span>acordado sobre S/ {datosAcuerdo.producto.precioOriginal} pedidos</span>
          </div>
        </div>
        <Link to="/op1" className="btn-link-terracota">Ver el aviso</Link>
      </div>

      <div className="grid-detalle-principal">
        <div className="columna-datos-izq">
          <section className="card-bloque">
            <h3 className="titulo-seccion-bloque">Datos del encuentro</h3>
            <div className="grid-3-encuentro">
              <div>
                <span className="label-campo">PUNTO DE ENCUENTRO</span>
                <p className="valor-campo">{datosAcuerdo.encuentroDetalle.lugar}</p>
              </div>
              <div>
                <span className="label-campo">FECHA</span>
                <p className="valor-campo">{datosAcuerdo.encuentroDetalle.fecha}</p>
              </div>
              <div>
                <span className="label-campo">FRANJA HORARIA</span>
                <p className="valor-campo">{datosAcuerdo.encuentroDetalle.hora}</p>
              </div>
            </div>

            <div className="grid-2-usuarios">
              <div>
                <span className="label-campo">COMPRADORA</span>
                <div className="perfil-usuario-detalle">
                  <div className="avatar-circulo beige">{datosAcuerdo.usuarios.compradora.iniciales}</div>
                  <div>
                    <p className="nombre-usu">{datosAcuerdo.usuarios.compradora.nombre}</p>
                    <p className="stats-usu">{datosAcuerdo.usuarios.compradora.rating} ★ · {datosAcuerdo.usuarios.compradora.telefono}</p>
                  </div>
                </div>
              </div>
              <div>
                <span className="label-campo">VENDEDORA</span>
                <div className="perfil-usuario-detalle">
                  <div className="avatar-circulo terracota">{datosAcuerdo.usuarios.vendedora.iniciales}</div>
                  <div>
                    <p className="nombre-usu">{datosAcuerdo.usuarios.vendedora.nombre}</p>
                    <p className="stats-usu">{datosAcuerdo.usuarios.vendedora.rating} ★ · {datosAcuerdo.usuarios.vendedora.telefono}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="alerta-privacidad">
              Los teléfonos solo se muestran a las dos partes de este acuerdo.
            </div>
          </section>

          <section className="card-bloque">
            <h3 className="titulo-seccion-bloque">Trazabilidad</h3>
            <ul className="timeline-trazabilidad">
              {datosAcuerdo.historial.map((h) => (
                <li key={h.id}>
                  <span className={`dot ${h.tipoDot}`}>●</span>
                  <div>
                    <p><strong>{h.descripcion}</strong></p>
                    <span>{h.fechaTexto} · {h.actor}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="columna-acciones-der">
          <div className="card-codigo-entrega">
            <span className="label-verde-centro">CÓDIGO DE ENTREGA</span>
            <h2 className="codigo-gigante">{datosAcuerdo.encuentroDetalle.codigo}</h2>
            <p className="nota-codigo">
              Compártelo solo al momento del encuentro. Sirve para verificar que ambos están en el trato correcto.
            </p>
          </div>

          {datosAcuerdo.estado_bd !== 'cancelado' && datosAcuerdo.estado_bd !== 'entregado' && (
            <>
              <div className="card-confirmacion">
                <span className="label-gris">CONFIRMACIÓN DE ENTREGA</span>
                <div className="caja-estado-confirmacion confirmado">
                  <span className="check-icon">✓</span> Contraparte confirmó
                </div>
                <div className="caja-estado-confirmacion pendiente">
                  <span className="circle-icon">○</span> Tú aún no confirmas
                </div>

                <button className="btn-verde-solido-full" onClick={() => setModalConfirmarAbierto(true)}>Confirmar entrega</button>
                <p className="nota-confirmacion">Al confirmar ambos, el aviso pasa a vendido y se abre la calificación.</p>
              </div>

              <div className="card-acciones-finales">
                <div className="acciones-secundarias-vstack">
                  <Link to={`/coordinar-encuentro/${datosAcuerdo.id}`} className="btn-borde-terracota-full">Modificar punto y horario</Link>
                  <button className="btn-borde-rojo-claro-full" onClick={() => setModalCancelarAbierto(true)}>Cancelar el acuerdo</button>
                </div>
              </div>
            </>
          )}
        </aside>
      </div>

      <ModalConfirmar
        isOpen={modalConfirmarAbierto}
        acuerdo={datosAcuerdo}
        onClose={() => setModalConfirmarAbierto(false)}
        onConfirm={ejecutarConfirmacion}
      />

      <ModalCancelar
        isOpen={modalCancelarAbierto}
        codigoAcuerdo={datosAcuerdo.id}
        onClose={() => setModalCancelarAbierto(false)}
        onConfirm={ejecutarCancelacion}
      />
    </div>
  );
}