import React from 'react';
import './disenoVe.css';

export default function ModalConfirmar({ isOpen, acuerdo, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-caja modal-pequena">
        <span className="label-campo">MODAL DE CONFIRMACIÓN DE ENTREGA</span>
        <h2 className="titulo-modal">¿Confirmas que la entrega se realizó?</h2>
        <p className="texto-modal">
          Acuerdo {acuerdo?.id} · {acuerdo?.encuentroDetalle?.lugar} · {acuerdo?.encuentroDetalle?.fecha} · S/ {acuerdo?.producto?.precioFinal}. Al confirmar, el aviso pasa a vendido.
        </p>

        <div className="modal-pie mt-24">
          <button className="btn-texto-rojo" onClick={onClose}>Todavía no</button>
          <button className="btn-verde-solido-modal" onClick={onConfirm}>
            Sí, se entregó
          </button>
        </div>
      </div>
    </div>
  );
}