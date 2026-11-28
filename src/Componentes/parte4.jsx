import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Diseño4.css';
import imgCalculo from '../imagenes/calculo_stewart.jpg';
import imgCalculadora from '../imagenes/calculadora.jpg';
import imgEscuadras from '../imagenes/escalimetro.jpg';
import imgQuimica from '../imagenes/quimica.jpg';
import imgEstuche from '../imagenes/estuche.jpg';
import imgLarson from '../imagenes/larson.jpg';
import imgMochila from '../imagenes/mochila.jpg';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';
const API_OFERTAS = `${API_BASE}/ofertas`;

function getAuthHeaders() {
  try {
    const rawSesion = localStorage.getItem('usuario_activo');
    const sesion = rawSesion ? JSON.parse(rawSesion) : null;
    const token = sesion?.token || localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  } catch {
    return { 'Content-Type': 'application/json' };
  }
}

export const Parte4 = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [vistaActual, setVistaActual] = useState('lista');
  const [hiloSeleccionado, setHiloSeleccionado] = useState(null);

  const [pestanaActiva, setPestanaActiva] = useState('enviadas');
  const [filtroEstado, setFiltroEstado] = useState('Todas');

  const [tipoModal, setTipoModal] = useState(null);
  const [avisoOfertaActiva, setAvisoOfertaActiva] = useState(null);
  const [ofertaEnModal, setOfertaEnModal] = useState(null);
  const [montoOfertaModal, setMontoOfertaModal] = useState('82.00');
  const [mensajeOfertaModal, setMensajeOfertaModal] = useState('');
  const [montoContraModal, setMontoContraModal] = useState('84.00');
  const [mensajeContraModal, setMensajeContraModal] = useState('');
  const [notificacionExito, setNotificacionExito] = useState(
    'Tu oferta de S/ 72.00 se envió. Te avisaremos cuando el vendedor responda.'
  );
  const [notificacionSecundaria, setNotificacionSecundaria] = useState(
    'Puedes enviar una nueva cuando quieras.'
  );

  const [ofertasRecibidasMock, setOfertasRecibidasMock] = useState([
    {
      idAviso: 'aviso-01',
      tituloAviso: 'Cálculo de una variable — Stewart, 8.ª ed.',
      imagenUrl: imgCalculo,
      precioPedido: 95.0,
      minimoAceptado: 70.0,
      totalOfertas: 3,
      mejorOferta: 88.0,
      ofertas: [
        {
          idOferta: 'off-101',
          comprador: 'Andrés Castillo Paredes',
          carrera: 'Ing. Industrial',
          reputacion: '4.9 ★',
          fecha: '30/08/2026',
          mensaje: 'Puedo recogerlo mañana en la Puerta 1.',
          monto: 88.0,
          estado: 'Enviada',
          avatarCodigo: 'AC',
          esMejorOferta: true,
        },
        {
          idOferta: 'off-102',
          comprador: 'Lucía Ramírez Ccahuana',
          carrera: 'Derecho',
          reputacion: '4.7 ★',
          fecha: '28/08/2026',
          mensaje: 'tu contraoferta de S/ 84.00 está pendiente',
          monto: 80.0,
          estado: 'Contraofertada',
          avatarCodigo: 'LR',
        },
        {
          idOferta: 'off-103',
          comprador: 'Sebastián Ochoa Núñez',
          carrera: 'Economía',
          reputacion: '4.2 ★',
          fecha: '27/08/2026',
          mensaje: '¿Aceptas S/ 60? por debajo del mínimo',
          monto: 60.0,
          estado: 'Rechazada',
          avatarCodigo: 'SO',
        },
      ],
    },
    {
      idAviso: 'aviso-02',
      tituloAviso: 'Calculadora científica ClassWiz fx-991',
      imagenUrl: imgCalculadora,
      precioPedido: 120.0,
      minimoAceptado: 95.0,
      totalOfertas: 2,
      mejorOferta: 110.0,
      ofertas: [
        {
          idOferta: 'off-201',
          comprador: 'Milagros Flores Ttito',
          carrera: 'Ing. de Sistemas',
          reputacion: '5.0 ★',
          fecha: '31/08/2026',
          mensaje: 'La necesito para el parcial del viernes.',
          monto: 110.0,
          estado: 'Enviada',
          avatarCodigo: 'MF',
          esMejorOferta: true,
        },
        {
          idOferta: 'off-202',
          comprador: 'Joaquín Tapia Salazar',
          carrera: 'Arquitectura',
          reputacion: '4.5 ★',
          fecha: '24/08/2026',
          mensaje: 'venció por falta de respuesta a los 7 días',
          monto: 98.0,
          estado: 'Vencida',
          avatarCodigo: 'JT',
        },
      ],
    },
    {
      idAviso: 'aviso-03',
      tituloAviso: 'Juego de escuadras y escalímetro Faber',
      imagenUrl: imgEscuadras,
      precioPedido: 38.0,
      minimoAceptado: 30.0,
      totalOfertas: 1,
      mejorOferta: 34.0,
      acuerdoGenerado: 'Acuerdo A-2201 generado',
      ofertas: [
        {
          idOferta: 'off-301',
          comprador: 'Carla Huamaní Bravo',
          carrera: 'Arquitectura',
          reputacion: '4.8 ★',
          fecha: '26/08/2026',
          mensaje: 'aceptada el 27/08/2026',
          monto: 34.0,
          estado: 'Aceptada',
          avatarCodigo: 'CH',
        },
      ],
    },
  ]);

  const [ofertasEnviadasMock, setOfertasEnviadasMock] = useState([
    {
      idOferta: 'env-01',
      tituloAviso: 'Química General — Chang, 11.ª ed.',
      imagenUrl: imgQuimica,
      vendedor: 'Marco Antonio Loayza Pinto',
      reputacionVendedor: '4.3 ★',
      fechaOferta: '30/08/2026',
      montoOferta: 72.0,
      precioPedido: 85.0,
      estado: 'Enviada',
    },
    {
      idOferta: 'env-02',
      tituloAviso: 'Estuche de dibujo técnico Staedtler',
      imagenUrl: imgEstuche,
      vendedor: 'Paola Zegarra Ibáñez',
      reputacionVendedor: '4.4 ★',
      fechaOferta: '29/08/2026',
      montoOferta: 42.0,
      contraoferta: 48.0,
      estado: 'Contraofertada',
    },
    {
      idOferta: 'env-03',
      tituloAviso: 'Cálculo — Larson, tomo I',
      imagenUrl: imgLarson,
      vendedor: 'Iván Palomino Rojas',
      reputacionVendedor: '4.5 ★',
      fechaOferta: '28/08/2026',
      montoOferta: 70.0,
      precioPedido: 78.0,
      estado: 'Aceptada',
    },
    {
      idOferta: 'env-04',
      tituloAviso: 'Mochila para laptop 15" acolchada',
      imagenUrl: imgMochila,
      vendedor: 'Alejandra Cornejo Ríos',
      reputacionVendedor: null,
      fechaOferta: '25/08/2026',
      montoOferta: 40.0,
      precioPedido: 65.0,
      estado: 'Rechazada',
    },
  ]);

  const cargarOfertasDesdeBackend = async (estadoActual = filtroEstado) => {
    try {
      const query = `?estado=${encodeURIComponent(estadoActual)}`;
      const [resRecibidas, resEnviadas] = await Promise.all([
        fetch(`${API_OFERTAS}/recibidas${query}`, { headers: getAuthHeaders() }),
        fetch(`${API_OFERTAS}/enviadas${query}`, { headers: getAuthHeaders() }),
      ]);

      if (resRecibidas.ok) {
        const dataRec = await resRecibidas.json();
        const listaRec = Array.isArray(dataRec) ? dataRec : dataRec?.data;
        if (Array.isArray(listaRec) && listaRec.length > 0) {
          setOfertasRecibidasMock(listaRec);
        }
      }

      if (resEnviadas.ok) {
        const dataEnv = await resEnviadas.json();
        const listaEnv = Array.isArray(dataEnv) ? dataEnv : dataEnv?.data;
        if (Array.isArray(listaEnv) && listaEnv.length > 0) {
          setOfertasEnviadasMock(listaEnv);
        }
      }
    } catch {
      // Mantiene el estado actual/mock si el backend aún no está levantado
    }
  };

  useEffect(() => {
    cargarOfertasDesdeBackend(filtroEstado);
  }, [filtroEstado]);

  // Recibe el aviso cuando el usuario viene desde Detalle (Historia 3)
  useEffect(() => {
    const state = location.state;
    if (state?.aviso) {
      const avisoRecibido = state.aviso;
      setAvisoOfertaActiva(avisoRecibido);
      if (avisoRecibido.precio) {
        setMontoOfertaModal(String(Number(avisoRecibido.precio).toFixed(2)));
      }
      if (state.abrirModalOferta) {
        setPestanaActiva('enviadas');
        setTipoModal('enviar');
      }
    }
  }, [location.state]);

  const abrirHilo = async (oferta, tituloAviso) => {
    const baseHilo = {
      ...oferta,
      tituloAviso: tituloAviso || oferta?.tituloAviso || 'Cálculo de una variable — Stewart, 8.ª ed.',
    };
    setHiloSeleccionado(baseHilo);
    setVistaActual('hilo');

    if (!oferta?.idOferta) return;
    try {
      const res = await fetch(`${API_OFERTAS}/${oferta.idOferta}/hilo`, {
        headers: getAuthHeaders(),
      });
      if (res.ok) {
        const detalleHilo = await res.json();
        setHiloSeleccionado((prev) => ({ ...prev, ...(detalleHilo?.data || detalleHilo) }));
      }
    } catch {
      // Conserva el hilo local si el endpoint aún no responde
    }
  };

  const retirarOfertaEnviada = async (idOferta) => {
    try {
      await fetch(`${API_OFERTAS}/${idOferta}/retirar`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
    } catch {
      // Actualiza estado local si aún no hay conexión
    }
    setOfertasEnviadasMock((prev) => prev.filter((item) => item.idOferta !== idOferta));
    setNotificacionSecundaria('Oferta retirada. Puedes enviar una nueva cuando quieras.');
  };

  const aceptarOfertaHandler = async (oferta, tituloAviso) => {
    const id = oferta?.idOferta;
    if (id) {
      try {
        await fetch(`${API_OFERTAS}/${id}/aceptar`, {
          method: 'POST',
          headers: getAuthHeaders(),
        });
      } catch {
        // Continúa actualizando la vista
      }
    }
    setNotificacionExito(
      `Oferta aceptada para «${tituloAviso || oferta?.tituloAviso || 'el aviso'}». Se generó el acuerdo.`
    );
  };

  const rechazarOfertaHandler = async (oferta) => {
    const id = oferta?.idOferta;
    if (id) {
      try {
        await fetch(`${API_OFERTAS}/${id}/rechazar`, {
          method: 'POST',
          headers: getAuthHeaders(),
        });
      } catch {
        // Continúa actualizando la vista
      }
    }
    setNotificacionSecundaria('Oferta rechazada.');
  };

  const enviarOfertaHandler = async (e) => {
    e.preventDefault();
    const avisoModal = avisoOfertaActiva || {
      id: 'aviso-01',
      titulo: 'Cálculo de una variable — Stewart, 8.ª ed.',
      precio: 95.0,
      minimoAceptado: 70.0,
      imagen: imgCalculo,
      vendedor: 'Rosa María Quispe Ríos',
      calificacion: 4.8,
    };
    const minimo = Number(avisoModal.minimoAceptado ?? 70);
    const montoNum = Number(montoOfertaModal);

    if (Number.isNaN(montoNum) || montoNum < minimo) return;

    const nuevaOferta = {
      idOferta: `env-${Date.now()}`,
      tituloAviso: avisoModal.titulo || avisoModal.tituloAviso,
      imagenUrl: avisoModal.imagen || avisoModal.imagenUrl || imgCalculo,
      vendedor: avisoModal.vendedor || 'Vendedor ULima',
      reputacionVendedor: avisoModal.calificacion ? `${avisoModal.calificacion} ★` : null,
      fechaOferta: new Date().toLocaleDateString('es-PE'),
      montoOferta: montoNum,
      precioPedido: Number(avisoModal.precio ?? 95),
      estado: 'Enviada',
    };

    try {
      const res = await fetch(API_OFERTAS, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          avisoId: avisoModal.id || avisoModal.idAviso,
          monto: montoNum,
          mensaje: mensajeOfertaModal.trim(),
        }),
      });
      if (res.ok) {
        await cargarOfertasDesdeBackend(filtroEstado);
      } else {
        setOfertasEnviadasMock((prev) => [nuevaOferta, ...prev]);
      }
    } catch {
      setOfertasEnviadasMock((prev) => [nuevaOferta, ...prev]);
    }

    setNotificacionExito(
      `Tu oferta de S/ ${montoNum.toFixed(2)} se envió. Te avisaremos cuando el vendedor responda.`
    );
    setMensajeOfertaModal('');
    setTipoModal(null);
  };

  const enviarContraofertaHandler = async (e) => {
    e.preventDefault();
    const montoNum = Number(montoContraModal);
    if (Number.isNaN(montoNum) || montoNum <= 0) return;

    const id = ofertaEnModal?.idOferta || hiloSeleccionado?.idOferta;
    if (id) {
      try {
        await fetch(`${API_OFERTAS}/${id}/contraofertar`, {
          method: 'POST',
          headers: getAuthHeaders(),
          body: JSON.stringify({
            monto: montoNum,
            mensaje: mensajeContraModal.trim(),
          }),
        });
      } catch {
        // Continúa actualizando la vista
      }
    }

    setNotificacionExito(`Contraoferta de S/ ${montoNum.toFixed(2)} enviada.`);
    setMensajeContraModal('');
    setOfertaEnModal(null);
    setTipoModal(null);
  };

  const coincideFiltro = (estadoItem, filtro) => {
    if (filtro === 'Todas') return true;
    const est = (estadoItem || '').trim().toLowerCase();
    const fil = filtro.trim().toLowerCase();

    if (fil === 'enviadas' && est === 'enviada') return true;
    if (fil === 'contraofertadas' && (est === 'contraoferta' || est === 'contraofertada')) return true;
    if (fil === 'aceptadas' && (est === 'aceptada' || est === 'aceptadas')) return true;
    if (fil === 'rechazadas' && (est === 'rechazada' || est === 'rechazadas')) return true;

    return est === fil;
  };

  const ofertasEnviadasFiltradas = ofertasEnviadasMock.filter((item) =>
    coincideFiltro(item.estado, filtroEstado)
  );

  const ofertasRecibidasFiltradas = ofertasRecibidasMock
    .map((aviso) => {
      const ofertasFiltradas = (aviso.ofertas || []).filter((oferta) =>
        coincideFiltro(oferta.estado, filtroEstado)
      );
      return { ...aviso, ofertas: ofertasFiltradas };
    })
    .filter((aviso) => aviso.ofertas.length > 0);

  const getConteoFiltro = (filtroLabel) => {
    if (filtroLabel === 'Todas') {
      if (pestanaActiva === 'enviadas') return ofertasEnviadasMock.length;
      return ofertasRecibidasMock.reduce((acc, curr) => acc + (curr.ofertas?.length || 0), 0);
    }
    if (pestanaActiva === 'enviadas') {
      return ofertasEnviadasMock.filter((i) => coincideFiltro(i.estado, filtroLabel)).length;
    }
    let total = 0;
    ofertasRecibidasMock.forEach((aviso) => {
      total += (aviso.ofertas || []).filter((o) => coincideFiltro(o.estado, filtroLabel)).length;
    });
    return total;
  };

  const renderModales = () => {
    if (tipoModal === 'enviar') {
      const avisoModal = avisoOfertaActiva || {
        titulo: 'Cálculo de una variable — Stewart, 8.ª ed.',
        estado: 'Muy buen estado',
        curso: 'Cálculo I',
        precio: 95.0,
        minimoAceptado: 70.0,
        imagen: imgCalculo,
      };
      const precioPedido = Number(avisoModal.precio ?? avisoModal.precioPedido ?? 95);
      const minimoAceptado = Number(avisoModal.minimoAceptado ?? 70);
      const montoNum = Number(montoOfertaModal);
      const montoInvalido = Number.isNaN(montoNum) || montoNum < minimoAceptado;

      return (
        <div className="modal-overlay">
          <form className="modal-content-box" onSubmit={enviarOfertaHandler}>
            <button type="button" onClick={() => setTipoModal(null)} className="modal-btn-cerrar">
              ✕
            </button>

            <h3 style={{ marginTop: 0, fontSize: '18px', color: '#29231f' }}>Enviar una oferta</h3>

            <div className="modal-caja-aviso" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img
                src={avisoModal.imagen || avisoModal.imagenUrl || imgCalculo}
                alt={avisoModal.titulo || avisoModal.tituloAviso}
                style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '4px' }}
              />
              <div>
                <strong style={{ fontSize: '13px', color: '#29231f', display: 'block' }}>
                  {avisoModal.titulo || avisoModal.tituloAviso}
                </strong>
                <div style={{ fontSize: '12px', color: '#756d67' }}>
                  {avisoModal.estado || 'Muy buen estado'} • {avisoModal.curso || 'Cálculo I'}
                </div>
              </div>
            </div>

            <div className="modal-precios-flex">
              <span>
                Precio pedido: <strong>S/ {precioPedido.toFixed(2)}</strong>
              </span>
              <span>
                Monto mínimo aceptado: <strong>S/ {minimoAceptado.toFixed(2)}</strong>
              </span>
            </div>

            <label className="modal-label-input">MONTO DE TU OFERTA</label>
            <input
              type="number"
              step="0.01"
              value={montoOfertaModal}
              onChange={(e) => setMontoOfertaModal(e.target.value)}
              className={`modal-input-base ${montoInvalido ? 'modal-input-error' : ''}`}
            />

            {montoInvalido ? (
              <div>
                <span className="modal-texto-error">
                  El vendedor no acepta ofertas por debajo de S/ {minimoAceptado.toFixed(2)}.
                </span>
                <div className="modal-alerta-roja">
                  <strong>Corrige el monto.</strong> Sube tu oferta a S/ {minimoAceptado.toFixed(2)} o más para poder enviarla.
                </div>
              </div>
            ) : (
              <span style={{ fontSize: '11px', color: '#756d67', display: 'block', marginTop: '4px' }}>
                Entre S/ {minimoAceptado.toFixed(2)} y S/ {precioPedido.toFixed(2)}.
              </span>
            )}

            <label className="modal-label-input">MENSAJE (OPCIONAL)</label>
            <textarea
              value={mensajeOfertaModal}
              onChange={(e) => setMensajeOfertaModal(e.target.value)}
              placeholder="Hola, ¿podrías entregarlo en la Biblioteca esta semana?"
              rows="3"
              className="modal-textarea-base"
            />

            {!montoInvalido && (
              <div className="modal-alerta-naranja">
                Solo puedes tener una oferta activa por aviso. Podrás retirarla mientras el vendedor no responda.
              </div>
            )}

            <div
              className="modal-botones-footer"
              style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '14px' }}
            >
              <button type="button" onClick={() => setTipoModal(null)} className="btn-secundario">
                Cancelar
              </button>
              <button type="submit" disabled={montoInvalido} className="btn-aceptar">
                Enviar oferta
              </button>
            </div>
          </form>
        </div>
      );
    }

    if (tipoModal === 'contraoferta') {
      const ofertaBase = ofertaEnModal || hiloSeleccionado || {};
      return (
        <div className="modal-overlay">
          <form className="modal-content-box" onSubmit={enviarContraofertaHandler}>
            <button
              type="button"
              onClick={() => {
                setOfertaEnModal(null);
                setTipoModal(null);
              }}
              className="modal-btn-cerrar"
            >
              ✕
            </button>

            <h3 style={{ marginTop: 0, fontSize: '18px', color: '#29231f' }}>Enviar contraoferta</h3>
            <p style={{ fontSize: '13px', color: '#756d67', marginTop: 0 }}>
              {ofertaBase.tituloAviso || 'Cálculo de una variable — Stewart, 8.ª ed.'}
            </p>

            <label className="modal-label-input">MONTO QUE PROPONES</label>
            <input
              type="number"
              step="0.01"
              value={montoContraModal}
              onChange={(e) => setMontoContraModal(e.target.value)}
              className="modal-input-base"
            />

            <label className="modal-label-input">MENSAJE (OPCIONAL)</label>
            <textarea
              value={mensajeContraModal}
              onChange={(e) => setMensajeContraModal(e.target.value)}
              placeholder="Cerramos en este monto dentro del campus..."
              rows="3"
              className="modal-textarea-base"
            />

            <div
              className="modal-botones-footer"
              style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '14px' }}
            >
              <button
                type="button"
                onClick={() => {
                  setOfertaEnModal(null);
                  setTipoModal(null);
                }}
                className="btn-secundario"
              >
                Cancelar
              </button>
              <button type="submit" className="btn-contraofertar">
                Enviar contraoferta
              </button>
            </div>
          </form>
        </div>
      );
    }

    return null;
  };

  if (vistaActual === 'hilo') {
    const oferta = hiloSeleccionado;
    const nombreUsuario = oferta?.comprador || oferta?.vendedor || 'Lucía Ramírez Ccahuana';
    const primerNombre = nombreUsuario.split(' ')[0];

    const imagenNegociacion =
      oferta?.idAviso === 'aviso-02'
        ? imgCalculadora
        : oferta?.idAviso === 'aviso-03'
        ? imgEscuadras
        : imgCalculo;

    return (
      <div className="ofertas-container">
        <div className="hilo-breadcrumb-texto">
          <button onClick={() => setVistaActual('lista')} className="breadcrumb-btn-volver">
            ← Volver a ofertas
          </button>
          <span>›</span>
          <span>{oferta?.tituloAviso}</span>
          <span>›</span>
          <span className="hilo-breadcrumb-final">{nombreUsuario}</span>
        </div>

        <div className="hilo-grid-layout">
          <div className="hilo-chat-box">
            <div className="hilo-header-interno">
              <div>
                <h2 className="hilo-titulo-negociacion">Negociación con {nombreUsuario}</h2>
                <p className="hilo-subtitulo-fecha">Iniciada el 27/08/2026 · 4 movimientos</p>
              </div>
              <span className="hilo-estado-badge">Contraofertada — esperando al comprador</span>
            </div>
            <div className="chat-mensajes-lista">
              <div className="mensaje-fila izquierda">
                <div className="avatar-chat recibido">{oferta?.avatarCodigo || 'LR'}</div>
                <div className="burbuja-mensaje recibido">
                  <div className="mensaje-cabecera-fila">
                    <div className="mensaje-info-izquierda">
                      <strong className="mensaje-nombre-usuario">{nombreUsuario}</strong>
                      <span className="badge-tipo-enviada">Oferta enviada</span>
                    </div>
                    <span className="mensaje-hora">27/08/2026 · 14:20</span>
                  </div>
                  <div className="mensaje-monto-grande">
                    S/ 75.00 <span className="mensaje-monto-subtext">sobre S/ 95.00 pedidos</span>
                  </div>
                  <p className="mensaje-texto-cuerpo">
                    «Hola, ¿aceptarías S/ 75? Puedo recogerlo hoy mismo en la Biblioteca.»
                  </p>
                </div>
              </div>
              <div className="mensaje-fila derecha">
                <div className="burbuja-mensaje propio">
                  <div className="mensaje-cabecera-fila">
                    <div className="mensaje-info-izquierda">
                      <strong className="mensaje-nombre-usuario">Tú (vendedora)</strong>
                      <span className="badge-tipo-contraoferta">Contraoferta</span>
                    </div>
                    <span className="mensaje-hora">27/08/2026 · 19:05</span>
                  </div>
                  <div className="mensaje-monto-grande">
                    S/ 88.00 <span className="mensaje-monto-subtext">rechazada la oferta de S/ 75.00</span>
                  </div>
                  <p className="mensaje-texto-cuerpo">
                    «Puedo dejarlo en S/ 88 e incluyo la tabla de derivadas.»
                  </p>
                </div>
                <div className="avatar-chat propio">RQ</div>
              </div>
              <div className="mensaje-fila izquierda">
                <div className="avatar-chat recibido">{oferta?.avatarCodigo || 'LR'}</div>
                <div className="burbuja-mensaje recibido">
                  <div className="mensaje-cabecera-fila">
                    <div className="mensaje-info-izquierda">
                      <strong className="mensaje-nombre-usuario">{nombreUsuario}</strong>
                      <span className="badge-tipo-contraoferta">Contraoferta</span>
                    </div>
                    <span className="mensaje-hora">28/08/2026 · 09:12</span>
                  </div>
                  <div className="mensaje-monto-grande">
                    S/ 80.00 <span className="mensaje-monto-subtext">última propuesta del comprador</span>
                  </div>
                  <p className="mensaje-texto-cuerpo">«¿S/ 80 y lo recojo mañana temprano?»</p>
                </div>
              </div>
              <div className="mensaje-fila derecha">
                <div className="burbuja-mensaje vigente">
                  <div className="mensaje-cabecera-fila">
                    <div className="mensaje-info-izquierda">
                      <strong className="mensaje-nombre-usuario">Tú (vendedora)</strong>
                      <span className="badge-tipo-contraoferta">Estado actual</span>
                    </div>
                    <span className="mensaje-hora">28/08/2026 · 12:40</span>
                  </div>
                  <div className="mensaje-monto-grande">
                    S/ 84.00 <span className="mensaje-monto-subtext">esperando respuesta de {primerNombre}</span>
                  </div>
                  <p className="mensaje-texto-cuerpo" style={{ margin: '0 0 6px 0' }}>
                    «Cerramos en S/ 84 en la Biblioteca a las 10:00.»
                  </p>
                  <span className="mensaje-hora">La contraoferta vence el 04/09/2026.</span>
                </div>
                <div className="avatar-chat propio">RQ</div>
              </div>
            </div>
            <div className="hilo-footer-acciones">
              <span className="hilo-footer-leyenda">
                Acciones disponibles como vendedora mientras la contraoferta esté vigente.
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn-accion-verde" onClick={() => aceptarOfertaHandler(oferta)}>
                  Aceptar S/ 80.00
                </button>
                <button
                  onClick={() => {
                    setOfertaEnModal(oferta);
                    setTipoModal('contraoferta');
                  }}
                  className="btn-accion-contraoferta"
                >
                  Nueva contraoferta
                </button>
                <button className="btn-accion-rojo" onClick={() => rechazarOfertaHandler(oferta)}>
                  Rechazar
                </button>
              </div>
            </div>
          </div>

          <div className="hilo-sidebar-paneles">
            <div className="panel-card">
              <h4 className="panel-titulo">AVISO EN NEGOCIACIÓN</h4>
              <img
                src={oferta?.imagenUrl || imagenNegociacion}
                alt={oferta?.tituloAviso}
                className="imagen-placeholder-aviso"
                style={{
                  width: '100%',
                  height: '120px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                  marginBottom: '10px',
                }}
              />
              <h3 className="panel-aviso-titulo">{oferta?.tituloAviso}</h3>
              <p className="panel-aviso-precio">S/ 95.00</p>
              <span className="panel-aviso-meta">Mínimo aceptado S/ 70.00 · Publicado</span>
            </div>

            <div className="panel-card">
              <h4 className="panel-titulo">CONTRAPARTE</h4>
              <div className="contraparte-info-flex">
                <div className="avatar-chat recibido">{oferta?.avatarCodigo || 'LR'}</div>
                <div>
                  <strong style={{ display: 'block', fontSize: '13px', color: '#29231f' }}>
                    {nombreUsuario}
                  </strong>
                  <span className="panel-aviso-meta">
                    Derecho · sexto ciclo · 4.7 ★ · 5 acuerdos
                  </span>
                </div>
              </div>
              <span className="contraparte-link-perfil">Ver perfil público</span>
            </div>

            <div className="panel-card">
              <h4 className="panel-titulo">RESUMEN DE MONTOS</h4>
              <div className="resumen-fila-item">
                <span>Precio pedido</span>
                <span className="resumen-fila-valor">S/ 95.00</span>
              </div>
              <div className="resumen-fila-item">
                <span>Primera oferta</span>
                <span className="resumen-fila-valor">S/ 75.00</span>
              </div>
              <div className="resumen-fila-item">
                <span>Última del comprador</span>
                <span className="resumen-fila-valor">S/ 80.00</span>
              </div>
              <div className="resumen-fila-total">
                <span>Tu contraoferta vigente</span>
                <span className="resumen-valor-naranja">S/ 84.00</span>
              </div>
            </div>
          </div>
        </div>
        {renderModales()}
      </div>
    );
  }

  return (
    <div className="ofertas-container">
      <div
        className="ofertas-header"
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <h1>Ofertas</h1>
        <button
          onClick={() => {
            setMontoOfertaModal('82.00');
            setTipoModal('enviar');
          }}
          style={{
            background: '#f0eae4',
            color: '#b8621b',
            border: '1px solid #ebd8cb',
            padding: '4px 10px',
            borderRadius: '4px',
            fontSize: '11px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          + Simular Enviar Oferta
        </button>
      </div>

      <div className="tabs-ofertas" style={{ margin: '12px 0' }}>
        <button
          className={`tab ${pestanaActiva === 'recibidas' ? 'active' : ''}`}
          onClick={() => {
            setPestanaActiva('recibidas');
            setFiltroEstado('Todas');
          }}
        >
          Recibidas · 6
        </button>
        <button
          className={`tab ${pestanaActiva === 'enviadas' ? 'active' : ''}`}
          onClick={() => {
            setPestanaActiva('enviadas');
            setFiltroEstado('Todas');
          }}
        >
          Enviadas · {ofertasEnviadasMock.length}
        </button>
      </div>

      <div className="subfiltros-contenedor">
        <div className="subfiltros-estado">
          {['Todas', 'Enviadas', 'Contraofertadas', 'Aceptadas', 'Rechazadas'].map((filtro) => (
            <button
              key={filtro}
              className={`chip-filtro ${filtroEstado === filtro ? 'activo' : ''}`}
              onClick={() => setFiltroEstado(filtro)}
            >
              {filtro} · {getConteoFiltro(filtro)}
            </button>
          ))}
        </div>
        <span className="info-agrupado">Agrupadas por aviso · mejor oferta destacada</span>
      </div>

      {pestanaActiva === 'recibidas' && (
        <div className="lista-avisos-ofertas">
          {ofertasRecibidasFiltradas.length > 0 ? (
            ofertasRecibidasFiltradas.map((itemAviso) => (
              <div className="tarjeta-grupo-aviso" key={itemAviso.idAviso}>
                <div className="aviso-info-header">
                  <div className="aviso-info-header-left">
                    <img
                      src={itemAviso.imagenUrl}
                      alt={itemAviso.tituloAviso}
                      className="aviso-miniatura"
                      style={{ objectFit: 'cover' }}
                    />
                    <div>
                      <h3>{itemAviso.tituloAviso}</h3>
                      <div className="aviso-meta-precios">
                        Precio pedido S/ {Number(itemAviso.precioPedido).toFixed(2)}
                        {' · '}
                        mínimo aceptado S/ {Number(itemAviso.minimoAceptado).toFixed(2)}
                        {' · '}
                        {itemAviso.totalOfertas} ofertas
                      </div>
                    </div>
                  </div>
                  {itemAviso.acuerdoGenerado ? (
                    <span className="badge-acuerdo-generado">{itemAviso.acuerdoGenerado}</span>
                  ) : (
                    <div className="mejor-oferta-banner">
                      <span>MEJOR OFERTA</span>
                      <strong>S/ {Number(itemAviso.mejorOferta).toFixed(2)}</strong>
                    </div>
                  )}
                </div>

                <div className="filas-ofertas-compradores">
                  {itemAviso.ofertas.map((oferta) => (
                    <div className="fila-oferta-item" key={oferta.idOferta}>
                      <div className="comprador-avatar">{oferta.avatarCodigo}</div>
                      <div className="comprador-detalles">
                        <div className="comprador-nombre-linea">
                          <strong>{oferta.comprador}</strong>
                          <span className="carrera-tag">{oferta.carrera}</span>
                          <span className="reputacion-estrada">{oferta.reputacion}</span>
                        </div>
                        <p className="comprador-mensaje">
                          {oferta.fecha} · «{oferta.mensaje}»
                        </p>
                      </div>

                      <div className="oferta-monto-accion">
                        <div className="monto-bloque-oferta">
                          <span className="monto-propuesto">S/ {Number(oferta.monto).toFixed(2)}</span>
                          {oferta.esMejorOferta && (
                            <span className="subtext-mejor-oferta">Mejor oferta</span>
                          )}
                        </div>
                        <div className="botones-accion-oferta">
                          <span
                            className={`badge-estado-oferta ${(oferta.estado || '')
                              .toLowerCase()
                              .replace(' ', '-')}`}
                          >
                            {oferta.estado}
                          </span>
                          {oferta.estado === 'Enviada' && (
                            <>
                              <button
                                className="btn-aceptar"
                                onClick={() => aceptarOfertaHandler(oferta, itemAviso.tituloAviso)}
                              >
                                Aceptar
                              </button>
                              <button
                                className="btn-contraofertar"
                                onClick={() => {
                                  setOfertaEnModal({ ...oferta, tituloAviso: itemAviso.tituloAviso });
                                  setTipoModal('contraoferta');
                                }}
                              >
                                Contraofertar
                              </button>
                              <button
                                className="btn-rechazar"
                                onClick={() => rechazarOfertaHandler(oferta)}
                              >
                                Rechazar
                              </button>
                            </>
                          )}
                          {oferta.estado === 'Contraofertada' && (
                            <>
                              <button
                                className="btn-secundario"
                                onClick={() => abrirHilo(oferta, itemAviso.tituloAviso)}
                              >
                                Ver hilo
                              </button>
                              <button
                                className="btn-rechazar"
                                onClick={() => rechazarOfertaHandler(oferta)}
                              >
                                Rechazar
                              </button>
                            </>
                          )}
                          {(oferta.estado === 'Vencida' || oferta.estado === 'Rechazada') && (
                            <button
                              className="btn-secundario"
                              onClick={() => abrirHilo(oferta, itemAviso.tituloAviso)}
                            >
                              Ver hilo
                            </button>
                          )}
                          {oferta.estado === 'Aceptada' && (
                            <button className="btn-ir-acuerdo">Ir al acuerdo</button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="estado-vacio-contenedor">
              <div className="estado-vacio-icono">📦</div>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: '700', color: '#29231f' }}>
                No hay ofertas con este filtro
              </h3>
              <p
                style={{
                  margin: '0 0 20px 0',
                  fontSize: '14px',
                  color: '#756d67',
                  maxWidth: '380px',
                  lineHeight: '1.4',
                }}
              >
                Intenta seleccionar otro estado en los filtros superiores.
              </p>
            </div>
          )}
        </div>
      )}

      {pestanaActiva === 'enviadas' && (
        <>
          {ofertasEnviadasFiltradas.length > 0 ? (
            <div className="lista-avisos-ofertas">
              {ofertasEnviadasFiltradas.map((item) => (
                <div className="tarjeta-oferta-enviada" key={item.idOferta}>
                  <div className="aviso-enviado-izquierda">
                    <img
                      src={item.imagenUrl}
                      alt={item.tituloAviso}
                      className="aviso-miniatura"
                      style={{ objectFit: 'cover' }}
                    />
                    <div className="info-aviso-enviado">
                      <h3>{item.tituloAviso}</h3>
                      <p className="vendedor-sub">
                        Vendedor: {item.vendedor}
                        {item.reputacionVendedor && <> · {item.reputacionVendedor}</>}
                        {' · '}
                        {item.estado === 'Enviada' && `ofertada el ${item.fechaOferta}`}
                        {item.estado === 'Contraofertada' && `contraoferta del ${item.fechaOferta}`}
                        {item.estado === 'Aceptada' && `aceptada el ${item.fechaOferta}`}
                        {item.estado === 'Rechazada' && `rechazada el ${item.fechaOferta}`}
                      </p>
                    </div>
                  </div>
                  <div className="detalle-monto-accion-enviada">
                    <div className="monto-bloque">
                      <span className="monto-principal">
                        S/ {Number(item.montoOferta).toFixed(2)}
                      </span>
                      <span
                        className={
                          item.estado === 'Contraofertada'
                            ? 'precio-referencia contraoferta-texto'
                            : 'precio-referencia'
                        }
                      >
                        {item.estado === 'Contraofertada'
                          ? `contraoferta S/ ${Number(item.contraoferta).toFixed(2)}`
                          : `precio pedido S/ ${Number(item.precioPedido).toFixed(2)}`}
                      </span>
                    </div>
                    <div className="botones-accion-oferta">
                      <span
                        className={`badge-estado-oferta ${(item.estado || '')
                          .toLowerCase()
                          .replace(' ', '-')}`}
                      >
                        {item.estado}
                      </span>
                      <button
                        className="btn-secundario"
                        onClick={() =>
                          abrirHilo({ ...item, comprador: item.vendedor }, item.tituloAviso)
                        }
                      >
                        Ver hilo
                      </button>
                      {item.estado === 'Enviada' && (
                        <button
                          className="btn-rechazar"
                          onClick={() => retirarOfertaEnviada(item.idOferta)}
                        >
                          Retirar
                        </button>
                      )}
                      {item.estado === 'Contraofertada' && (
                        <button
                          className="btn-ir-acuerdo"
                          onClick={() => {
                            setOfertaEnModal(item);
                            setTipoModal('contraoferta');
                          }}
                        >
                          Responder
                        </button>
                      )}
                      {item.estado === 'Aceptada' && (
                        <button className="btn-ir-acuerdo">Ir al acuerdo</button>
                      )}
                      {item.estado === 'Rechazada' && (
                        <button
                          className="btn-secundario"
                          onClick={() =>
                            abrirHilo({ ...item, comprador: item.vendedor }, item.tituloAviso)
                          }
                        >
                          Ver hilo
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="estado-vacio-contenedor">
              <div className="estado-vacio-icono">🔍</div>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: '700', color: '#29231f' }}>
                {ofertasEnviadasMock.length === 0
                  ? 'No has enviado ninguna oferta'
                  : 'No hay ofertas con este filtro'}
              </h3>
              <p
                style={{
                  margin: '0 0 20px 0',
                  fontSize: '14px',
                  color: '#756d67',
                  maxWidth: '380px',
                  lineHeight: '1.4',
                }}
              >
                {ofertasEnviadasMock.length === 0
                  ? 'Explora el catálogo de libros y materiales, y envía ofertas a los vendedores para empezar una negociación.'
                  : 'Intenta seleccionar otro estado en los filtros superiores para ver más resultados.'}
              </p>
              {ofertasEnviadasMock.length === 0 && (
                <button className="btn-ir-acuerdo" onClick={() => navigate('/verCatalogo')}>
                  Explorar catálogo
                </button>
              )}
            </div>
          )}

          <div
            className="mensajes-ofertas"
            style={{ display: 'flex', gap: '20px', marginTop: '20px' }}
          >
            <div className="mensaje-reglas" style={{ flex: 1 }}>
              <p>
                <strong>Reglas de la negociación.</strong> Una sola oferta activa por aviso. Solo
                puedes retirar tu oferta mientras el vendedor no haya respondido. Toda oferta sin
                respuesta vence a los 7 días.
              </p>
            </div>
            <div
              className="mensajes-derecha"
              style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              <div
                className="mensaje-exito"
                style={{
                  border: '1px solid #c3e6cb',
                  background: '#d4edda',
                  padding: '12px 15px',
                  borderRadius: '6px',
                  color: '#155724',
                  fontSize: '14px',
                }}
              >
                <strong>Éxito.</strong> <span>{notificacionExito}</span>
              </div>
              <div
                className="mensaje-retirada"
                style={{
                  border: '1px solid #e2dcd6',
                  background: '#ffffff',
                  padding: '12px 15px',
                  borderRadius: '6px',
                  color: '#29231f',
                  fontSize: '14px',
                }}
              >
                <strong>Aviso.</strong> <span>{notificacionSecundaria}</span>
              </div>
            </div>
          </div>
        </>
      )}

      {renderModales()}
    </div>
  );
};

export default Parte4;