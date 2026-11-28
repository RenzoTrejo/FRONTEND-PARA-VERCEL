import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './diseno5_3.css';

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1'}/acuerdos`;
export default function MisAcuerdos() {
  const [acuerdos, setAcuerdos] = useState([]);
  const [filtroActivo, setFiltroActivo] = useState('todos');

  const cargarAcuerdos = async () => {
    try {
      const res = await fetch(API_URL);
      const json = await res.json();
      if (json.status === 'ok') {
        setAcuerdos(json.data);
      }
    } catch (error) {
      console.error('Error al cargar acuerdos:', error);
    }
  };

  useEffect(() => {
    cargarAcuerdos();
  }, []);

  const confirmarDesdeLista = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}/estado`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ estadoBd: 'entregado' }),
      });
      if (res.ok) {
        cargarAcuerdos();
      }
    } catch (error) {
      console.error('Error al confirmar entrega:', error);
    }
  };

  const renderizarUI = (estado_bd, id) => {
    switch (estado_bd) {
      case 'esperando':
        return { seccion: 'en_curso', label: 'Esperando respuesta', clase: 'badge-azul', boton: <Link to={`/coordinar-encuentro/${id}`} className="btn-terracota-solido">Coordinar</Link> };
      case 'propuesta':
        return { seccion: 'en_curso', label: 'Propuesta recibida', clase: 'badge-amarillo', boton: <Link to={`/coordinar-encuentro/${id}`} className="btn-terracota-solido">Responder</Link> };
      case 'acordado':
        return { seccion: 'en_curso', label: 'Acordado', clase: 'badge-verde-claro', boton: <button className="btn-verde-solido" onClick={() => confirmarDesdeLista(id)}>Confirmar entrega</button> };
      case 'entregado':
        return { seccion: 'cerrados', label: 'Entregado', clase: 'badge-verde-claro', boton: <button className="btn-borde-terracota">Calificar</button> };
      case 'cancelado':
        return { seccion: 'cerrados', label: 'Cancelado', clase: 'badge-rojo', boton: null };
      default:
        return { seccion: 'cerrados', label: 'Desconocido', clase: 'badge-gris', boton: null };
    }
  };

  const acuerdosEnCurso = acuerdos.filter((a) => renderizarUI(a.estado_bd).seccion === 'en_curso');
  const acuerdosCerrados = acuerdos.filter((a) => renderizarUI(a.estado_bd).seccion === 'cerrados');

  return (
    <div className="mis-acuerdos-contenedor">
      <div className="cabecera-acuerdos">
        <div className="titulos-cabecera">
          <h1>Mis acuerdos</h1>
          <p className="subtitulo-gris">{acuerdos.length} acuerdos · {acuerdosEnCurso.length} en curso</p>
        </div>

        <div className="filtros-estado">
          <button className={`chip-filtro ${filtroActivo === 'todos' ? 'activo' : ''}`} onClick={() => setFiltroActivo('todos')}>
            Todos · {acuerdos.length}
          </button>
          <button className={`chip-filtro ${filtroActivo === 'en_curso' ? 'activo' : ''}`} onClick={() => setFiltroActivo('en_curso')}>
            En curso · {acuerdosEnCurso.length}
          </button>
          <button className={`chip-filtro ${filtroActivo === 'cerrados' ? 'activo' : ''}`} onClick={() => setFiltroActivo('cerrados')}>
            Cerrados · {acuerdosCerrados.length}
          </button>
        </div>
      </div>

      {(filtroActivo === 'todos' || filtroActivo === 'en_curso') && acuerdosEnCurso.length > 0 && (
        <>
          <h3 className="titulo-seccion-lista">EN CURSO</h3>
          <div className="lista-tarjetas">
            {acuerdosEnCurso.map((acuerdo) => {
              const ui = renderizarUI(acuerdo.estado_bd, acuerdo.id);
              return (
                <div className="tarjeta-acuerdo" key={acuerdo.id}>
                  <img src={acuerdo.imagen} alt={acuerdo.titulo} className="imagen-tarjeta-acuerdo" />
                  <div className="info-tarjeta">
                    <h4>{acuerdo.titulo}</h4>
                    <p className="detalle-secundario">{acuerdo.id} · {acuerdo.detalle}</p>
                    <p className={`detalle-encuentro ${ui.label === 'Acordado' ? 'resaltado' : ''}`}>{acuerdo.encuentro}</p>
                  </div>
                  <div className="precio-tarjeta"><h3>S/ {acuerdo.precio}</h3></div>
                  <div className="estado-tarjeta"><span className={`badge-estado ${ui.clase}`}>{ui.label}</span></div>
                  <div className="accion-tarjeta">
                    {ui.boton}
                    <Link to={`/detalle-acuerdo/${acuerdo.id}`} className="btn-borde-gris">Ver detalle</Link>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {(filtroActivo === 'todos' || filtroActivo === 'cerrados') && acuerdosCerrados.length > 0 && (
        <>
          <h3 className="titulo-seccion-lista">CERRADOS</h3>
          <div className="lista-tarjetas">
            {acuerdosCerrados.map((acuerdo) => {
              const ui = renderizarUI(acuerdo.estado_bd, acuerdo.id);
              return (
                <div className="tarjeta-acuerdo" key={acuerdo.id}>
                  <img src={acuerdo.imagen} alt={acuerdo.titulo} className="imagen-tarjeta-acuerdo" />
                  <div className="info-tarjeta">
                    <h4>{acuerdo.titulo}</h4>
                    <p className="detalle-secundario">{acuerdo.id} · {acuerdo.detalle}</p>
                    <p className="detalle-encuentro">{acuerdo.encuentro}</p>
                  </div>
                  <div className="precio-tarjeta"><h3>S/ {acuerdo.precio}</h3></div>
                  <div className="estado-tarjeta"><span className={`badge-estado ${ui.clase}`}>{ui.label}</span></div>
                  <div className="accion-tarjeta">
                    {ui.boton}
                    {acuerdo.estado_bd === 'cancelado' && <Link to={`/detalle-acuerdo/${acuerdo.id}`} className="btn-borde-gris">Ver detalle</Link>}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}