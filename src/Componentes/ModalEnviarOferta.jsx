import React, { useState, useEffect } from 'react';
import './Diseño4.css';
import { obtenerOfertaActiva, enviarOferta, urlImagen } from '../servicios/ofertasApi';

const dinero = (valor) => `S/ ${Number(valor).toFixed(2)}`;


const ModalEnviarOferta = ({ aviso, onCerrar, onEnviada }) => {
    const [rango, setRango] = useState(null);
    const [puedeOfertar, setPuedeOfertar] = useState(true);
    const [motivoNoPuede, setMotivoNoPuede] = useState('');
    const [monto, setMonto] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
        let activo = true;
        obtenerOfertaActiva(aviso.id)
            .then((r) => {
                if (!activo) return;
                setRango(r.data.rango);
                setPuedeOfertar(r.data.puedeOfertar);
                setMotivoNoPuede(r.data.motivoNoPuede || '');
            })
            .catch((err) => {
                if (activo) setError(err.message);
            });
        return () => { activo = false; };
    }, [aviso.id]);

    const montoNum = Number(monto);
    let errorMonto = '';
    if (rango && monto !== '') {
        if (Number.isNaN(montoNum) || montoNum <= 0) {
            errorMonto = 'Ingresa un monto válido.';
        } else if (montoNum < rango.minimo) {
            errorMonto = `El vendedor no acepta ofertas por debajo de ${dinero(rango.minimo)}.`;
        } else if (montoNum > rango.maximo) {
            errorMonto = `La oferta no puede superar el precio pedido de ${dinero(rango.maximo)}.`;
        }
    }
    const deshabilitado = !rango || !puedeOfertar || monto === '' || errorMonto !== '' || enviando;

    const enviar = async () => {
        setEnviando(true);
        setError('');
        try {
            const r = await enviarOferta(aviso.id, montoNum, mensaje);
            if (onEnviada) onEnviada(r.msg);
            onCerrar();
        } catch (err) {
            setError(err.message);
        } finally {
            setEnviando(false);
        }
    };

    const imagen = urlImagen(aviso.imagenUrl);

    return (
        <div className="modal-overlay">
            <div className="modal-content-box">
                <button onClick={onCerrar} className="modal-btn-cerrar">✕</button>

                <h3 style={{ marginTop: 0, fontSize: '18px', color: '#29231f' }}>Enviar una oferta</h3>

                <div className="modal-caja-aviso" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {imagen ? (
                        <img src={imagen} alt={aviso.titulo} style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '4px' }} />
                    ) : (
                        <div style={{ width: '45px', height: '45px', borderRadius: '4px', background: '#e8dfd8' }} />
                    )}
                    <div>
                        <strong style={{ fontSize: '13px', color: '#29231f', display: 'block' }}>{aviso.titulo}</strong>
                        {aviso.detalle && <div style={{ fontSize: '12px', color: '#756d67' }}>{aviso.detalle}</div>}
                    </div>
                </div>

                {rango && (
                    <div className="modal-precios-flex">
                        <span>Precio pedido: <strong>{dinero(rango.maximo)}</strong></span>
                        <span>Monto mínimo aceptado: <strong>{dinero(rango.minimo)}</strong></span>
                    </div>
                )}

                {!puedeOfertar && (
                    <div className="modal-alerta-roja">{motivoNoPuede}</div>
                )}

                <label className="modal-label-input">MONTO DE TU OFERTA</label>
                <input
                    type="number"
                    value={monto}
                    placeholder={rango ? rango.minimo.toFixed(2) : ''}
                    onChange={(e) => setMonto(e.target.value)}
                    disabled={!puedeOfertar}
                    className={`modal-input-base ${errorMonto ? 'modal-input-error' : ''}`}
                />
                {errorMonto ? (
                    <span className="modal-texto-error">{errorMonto}</span>
                ) : (
                    rango && (
                        <span style={{ fontSize: '11px', color: '#756d67', display: 'block', marginTop: '4px' }}>
                            {rango.minimo === rango.maximo
                                ? 'Este aviso solo acepta el precio pedido.'
                                : `Entre ${dinero(rango.minimo)} y ${dinero(rango.maximo)}.`}
                        </span>
                    )
                )}

                <label className="modal-label-input">MENSAJE (OPCIONAL)</label>
                <textarea
                    placeholder="Hola, ¿podrías entregarlo en la Biblioteca esta semana?"
                    rows="3"
                    maxLength={300}
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    className="modal-textarea-base"
                />

                {error && (
                    <div className="modal-alerta-roja"><strong>Error.</strong> {error}</div>
                )}
                {!error && puedeOfertar && (
                    <div className="modal-alerta-naranja">
                        Solo puedes tener una oferta activa por aviso. Podrás retirarla mientras el vendedor no responda.
                    </div>
                )}

                <div className="modal-botones-footer">
                    <button onClick={onCerrar} className="modal-btn-cancelar">Cancelar</button>
                    <button
                        disabled={deshabilitado}
                        onClick={enviar}
                        className={`modal-btn-enviar ${deshabilitado ? 'modal-btn-deshabilitado' : ''}`}
                    >
                        {enviando ? 'Enviando…' : 'Enviar oferta'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModalEnviarOferta;
