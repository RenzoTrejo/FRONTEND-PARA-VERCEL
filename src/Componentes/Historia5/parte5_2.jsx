import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import './diseno5_2.css';

const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1'}/acuerdos`;
export default function CoordinarEntrega() {
  const navigate = useNavigate();
  const { idAcuerdo } = useParams();

  const [datosAcuerdo, setDatosAcuerdo] = useState(null);
  const [puntoSeleccionado, setPuntoSeleccionado] = useState('Biblioteca');
  const [franjaSeleccionada, setFranjaSeleccionada] = useState('08:00 – 10:00');
  const [fecha, setFecha] = useState('2026-09-04');
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    const cargarDetalle = async () => {
      try {
        const codigo = idAcuerdo || 'A-2287';
        const res = await fetch(`${API_URL}/${codigo}`);
        const json = await res.json();
        if (json.status === 'ok') {
          setDatosAcuerdo(json.data);
        }
      } catch (error) {
        console.error('Error al cargar acuerdo:', error);
      }
    };
    cargarDetalle();
  }, [idAcuerdo]);

  const manejarAceptarPropuesta = async () => {
    try {
      const res = await fetch(`${API_URL}/${datosAcuerdo.id}/aceptar-propuesta`, {
        method: 'PATCH',
      });
      if (res.ok) {
        navigate('/acuerdos');
      }
    } catch (error) {
      console.error('Error al aceptar propuesta:', error);
    }
  };

  const manejarEnviarAlternativa = async () => {
    try {
      const [anio, mes, dia] = fecha.split('-');
      const fechaFormateada = `${dia}/${mes}/${anio}`;

      const res = await fetch(`${API_URL}/${datosAcuerdo.id}/proponer`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lugar: puntoSeleccionado,
          fecha: fechaFormateada,
          hora: franjaSeleccionada,
          mensaje,
        }),
      });
      if (res.ok) {
        navigate('/acuerdos');
      }
    } catch (error) {
      console.error('Error al enviar alternativa:', error);
    }
  };

  if (!datosAcuerdo) {
    return <div className="coordinar-layout-contenedor"><p>Cargando coordinación...</p></div>;
  }

  return (
    <div className="coordinar-layout-contenedor">
      <div className="breadcrumb-linea">
        <Link to="/acuerdos" className="link-crumb">Mis acuerdos</Link>
        <span className="separador-crumb">›</span>
        <span className="link-crumb">{datosAcuerdo.id}</span>
        <span className="separador-crumb">›</span>
        <strong>Coordinar la entrega</strong>
      </div>

      <div className="titulo-seccion-coordinar">
        <h1>Coordinar la entrega</h1>
        <span className="badge-amarillo-grande">{datosAcuerdo.estado}</span>
      </div>

      <div className="grid-coordinacion">
        <div className="card-propuesta-activa">
          <span className="etiqueta-bloque-terracota">PROPUESTA DE LA CONTRAPARTE</span>
          <h2 className="lugar-propuesto">{datosAcuerdo.encuentroDetalle.lugar}</h2>
          <p className="horario-propuesto">{datosAcuerdo.encuentroDetalle.fecha} · {datosAcuerdo.encuentroDetalle.hora}</p>
          <div className="cita-mensaje-contraparte">«{datosAcuerdo.mensajePropuesta}»</div>

          <div className="perfil-contraparte-fila">
            <div className="avatar-mf">{datosAcuerdo.usuarios.compradora.iniciales}</div>
            <div>
              <p className="nombre-mf">{datosAcuerdo.usuarios.compradora.nombre}</p>
              <p className="detalle-mf">Compradora - {datosAcuerdo.usuarios.compradora.carrera} · {datosAcuerdo.usuarios.compradora.rating} ★</p>
            </div>
          </div>

          <button className="btn-verde-aceptar" onClick={manejarAceptarPropuesta}>Aceptar esta propuesta</button>
          <p className="nota-pie-btn">Al aceptar se genera el código de entrega para ambos.</p>
        </div>

        <div className="card-coordinar-blanca">
          <h3 className="subtitulo-alternativa">Proponer una alternativa</h3>

          <div className="campo-form-coordinar">
            <span className="label-campo">PUNTO DE ENCUENTRO</span>
            <div className="opciones-verticales">
              {['Biblioteca', 'Puerta 1', 'Explanada central', 'Patio del pabellón H'].map((punto) => (
                <label className={`opcion-radio ${puntoSeleccionado === punto ? 'activa' : ''}`} key={punto}>
                  <input
                    type="radio"
                    name="punto"
                    checked={puntoSeleccionado === punto}
                    onChange={() => setPuntoSeleccionado(punto)}
                  />
                  <span className="radio-custom"></span> {punto}
                </label>
              ))}
            </div>
          </div>

          <div className="campo-form-coordinar">
            <span className="label-campo">FECHA</span>
            <input type="date" className="input-fecha-coordinar" value={fecha} onChange={(e) => setFecha(e.target.value)} />
          </div>

          <div className="campo-form-coordinar">
            <span className="label-campo">FRANJA HORARIA</span>
            <div className="chips-selector-franjas">
              {['08:00 – 10:00', '10:00 – 12:00', '14:00 – 16:00', '16:00 – 18:00'].map((hora) => (
                <button
                  key={hora}
                  className={`chip-franja ${franjaSeleccionada === hora ? 'activa' : ''}`}
                  onClick={() => setFranjaSeleccionada(hora)}
                >
                  {hora}
                </button>
              ))}
            </div>
          </div>

          <div className="campo-form-coordinar">
            <span className="label-campo">MENSAJE (OPCIONAL)</span>
            <textarea
              className="textarea-mensaje"
              rows="2"
              placeholder="¿Podría ser temprano en la Biblioteca?"
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
            ></textarea>
          </div>

          <button className="btn-borde-terracota-alternativa" onClick={manejarEnviarAlternativa}>Enviar alternativa</button>
        </div>

        <div className="columna-derecha-info">
          <div className="card-coordinar-blanca p-reducido">
            <span className="label-campo">ACUERDO {datosAcuerdo.id}</span>
            <div className="resumen-producto-lateral">
              <img src={datosAcuerdo.imagen} alt={datosAcuerdo.titulo} className="imagen-producto-mini" />
              <div>
                <p className="titulo-prod-lateral">{datosAcuerdo.titulo}</p>
                <p className="monto-acordado-lateral"><strong>S/ {datosAcuerdo.precio}</strong> monto acordado</p>
              </div>
            </div>
          </div>

          <div className="card-coordinar-blanca p-reducido">
            <span className="label-campo">HISTORIAL DE LA COORDINACIÓN</span>
            <ul className="timeline-coordinacion">
              {datosAcuerdo.historial.map((item) => (
                <li className="item-timeline" key={item.id}>
                  <span className={`dot-timeline ${item.tipoDot}`}>●</span>
                  <div>
                    <p><strong>{item.descripcion}</strong></p>
                    <span className="fecha-historial">{item.fechaTexto} · {item.actor}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="caja-alerta-tiempo">
            Si nadie responde en 48 horas, el acuerdo se marca como pendiente y cualquiera de las partes puede cancelarlo sin penalidad.
          </div>
        </div>
      </div>
    </div>
  );
}