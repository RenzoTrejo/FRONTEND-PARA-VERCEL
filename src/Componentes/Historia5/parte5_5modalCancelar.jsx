import React, { useState } from 'react';
import './disenoVe.css';

export default function ModalCancelar({ isOpen, codigoAcuerdo, onClose, onConfirm }) {
  const [motivoCancelacion, setMotivoCancelacion] = useState('');
  const [comentario, setComentario] = useState('');

  if (!isOpen) return null;

  const cerrarModal = () => {
    setMotivoCancelacion('');
    setComentario('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-caja">
        <div className="modal-cabecera">
          <div className="icono-alerta-circular">!</div>
          <h2 className="titulo-modal">Cancelar el acuerdo {codigoAcuerdo}</h2>
        </div>

        <div className="modal-cuerpo">
          {!motivoCancelacion ? (
            <div className="alerta-caja alerta-roja-suave">
              Selecciona un motivo para poder cancelar el acuerdo.
            </div>
          ) : (
            <div className="alerta-caja alerta-amarilla">
              Cancelar un acuerdo afecta tu reputación y se registra en el historial de ambas partes.<br />
              <strong>El aviso volverá al estado publicado</strong> y podrá recibir ofertas nuevamente.
            </div>
          )}

          <span className="label-campo">MOTIVO DE LA CANCELACIÓN *</span>
          <div className="lista-motivos-vertical">
            {[
              'Ya no puedo asistir al encuentro',
              'La contraparte no responde',
              'El producto ya no está disponible',
              'No llegamos a un acuerdo de horario',
              'Otro motivo',
            ].map((motivo) => (
              <label key={motivo} className={`motivo-opcion ${motivoCancelacion === motivo ? 'activa' : ''}`}>
                <input
                  type="radio"
                  name="motivo"
                  value={motivo}
                  checked={motivoCancelacion === motivo}
                  onChange={(e) => setMotivoCancelacion(e.target.value)}
                />
                <span className="radio-custom-modal"></span>
                {motivo}
              </label>
            ))}
          </div>

          <span className="label-campo mt-20">COMENTARIO PARA LA CONTRAPARTE (OPCIONAL)</span>
          <textarea
            className="textarea-comentario"
            placeholder="Cuéntale brevemente qué pasó..."
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
          ></textarea>
        </div>

        <div className="modal-pie">
          <button className="btn-texto-rojo" onClick={cerrarModal}>Volver</button>
          <button
            className="btn-rojo-solido-modal"
            disabled={!motivoCancelacion}
            onClick={() => onConfirm(motivoCancelacion, comentario)}
          >
            Cancelar el acuerdo
          </button>
        </div>
      </div>
    </div>
  );
}