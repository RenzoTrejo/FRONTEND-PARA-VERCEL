import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../servicios/api';
import './parte1_3.css';


const RUTA_LOGIN = '/op5';
const RUTA_RECUPERAR = '/recuperar-contrasena';

const SEGUNDOS_ESPERA_REENVIO = 180;
const MINUTOS_VALIDEZ = 30;
const MILISEGUNDOS_CONSULTA = 3000;


const PASOS = ['Correo', 'Enlace', 'Nueva contraseña'];

const formatearTiempo = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

function Parte1_3() {
    const navigate = useNavigate();
    const location = useLocation();
    const [params] = useSearchParams();
    const tokenURL = params.get('token');

    const correoInicial = (location.state?.correo || '').trim();
    const correoBloqueado = correoInicial !== '';

    const [paso, setPaso] = useState(1);
    const [correo, setCorreo] = useState(correoInicial);
    const [solicitudActiva, setSolicitudActiva] = useState('');
    const [tokenEnlace, setTokenEnlace] = useState('');
    const [enviando, setEnviando] = useState(false);
    const [segundosEspera, setSegundosEspera] = useState(0);
    const [errorPaso1, setErrorPaso1] = useState('');
    const [estadoReenvio, setEstadoReenvio] = useState(null);
    const [enlaceInvalido, setEnlaceInvalido] = useState('');

    const [nuevaPass, setNuevaPass] = useState('');
    const [confirmarPass, setConfirmarPass] = useState('');
    const [mostrarPass, setMostrarPass] = useState(false);
    const [errorPass, setErrorPass] = useState('');
    const [completado, setCompletado] = useState(false);

    const tokenProcesado = useRef(false);

    useEffect(() => {
        if (!tokenURL || tokenProcesado.current) return;
        tokenProcesado.current = true;

        api(`/auth/recuperar/${encodeURIComponent(tokenURL)}`, { conToken: false })
            .then((respuesta) => {
                setCorreo(respuesta.data.correo);
                setTokenEnlace(tokenURL);
                setPaso(3);
            })
            .catch((err) => {
                setEnlaceInvalido(
                    err.status === 0
                        ? 'No se pudo conectar con el servidor. Inténtalo de nuevo.'
                        : err.message
                );
            });
    }, [tokenURL]);

    useEffect(() => {
        if (segundosEspera <= 0) return;
        const t = setTimeout(() => setSegundosEspera((s) => s - 1), 1000);
        return () => clearTimeout(t);
    }, [segundosEspera]);

    useEffect(() => {
        if (paso !== 2 || !solicitudActiva) return;
        const intervalo = setInterval(async () => {
            try {
                const respuesta = await api(`/auth/recuperar/solicitud/${solicitudActiva}`, { conToken: false });
                if (respuesta.data.verificado) setPaso(3);
            } catch (err) {
                if (err.status === 404 || err.status === 410) {
                    setEnlaceInvalido(err.message);
                }
            }
        }, MILISEGUNDOS_CONSULTA);
        return () => clearInterval(intervalo);
    }, [paso, solicitudActiva]);

    const solicitarEnlace = async () => {
        const respuesta = await api('/auth/recuperar', {
            method: 'POST',
            body: { correo: correo.trim().toLowerCase() },
            conToken: false
        });
        return respuesta.data.solicitudId;
    };

    const manejarEnviarEnlace = async (e) => {
        e.preventDefault();
        setErrorPaso1('');

        if (!correo.trim().toLowerCase().endsWith('@aloe.ulima.edu.pe')) {
            setErrorPaso1('Ingresa tu correo institucional @aloe.ulima.edu.pe.');
            return;
        }

        setEnviando(true);
        try {
            const solicitudId = await solicitarEnlace();
            setSolicitudActiva(solicitudId);
            setEstadoReenvio(null);
            setSegundosEspera(SEGUNDOS_ESPERA_REENVIO);
            setPaso(2);
        } catch (err) {
            console.error('Error al enviar el enlace:', err);
            setErrorPaso1(
                err.status === 0
                    ? 'No se pudo conectar con el servidor. Inténtalo de nuevo.'
                    : err.message
            );
        } finally {
            setEnviando(false);
        }
    };

    const reenviarEnlace = async () => {
        setEstadoReenvio(null);
        setEnviando(true);
        try {
            const solicitudId = await solicitarEnlace();
            setSolicitudActiva(solicitudId);
            setSegundosEspera(SEGUNDOS_ESPERA_REENVIO);
            setEstadoReenvio({ tipo: 'exito', texto: 'Enlace reenviado. Revisa tu bandeja y la carpeta de correo no deseado.' });
        } catch (err) {
            console.error('Error al reenviar el enlace:', err);
            setEstadoReenvio({ tipo: 'error', texto: 'No pudimos reenviar el correo. Inténtalo otra vez.' });
        } finally {
            setEnviando(false);
        }
    };

    const solicitarNuevoEnlace = () => {
        setEnlaceInvalido('');
        setPaso(1);
        navigate(RUTA_RECUPERAR, { replace: true });
    };

    const cumpleLongitud = nuevaPass.length >= 8;
    const cumpleMayuscula = /[A-Z]/.test(nuevaPass);
    const cumpleNumero = /\d/.test(nuevaPass);
    const cumplePassTotal = cumpleLongitud && cumpleMayuscula && cumpleNumero;
    const coincidenPass = nuevaPass !== '' && nuevaPass === confirmarPass;

    const manejarGuardarContrasena = async (e) => {
        e.preventDefault();
        setErrorPass('');

        if (!cumplePassTotal || !coincidenPass) {
            setErrorPass('Cumple con todos los requisitos de seguridad y asegúrate de que las contraseñas coincidan.');
            return;
        }

        try {
            await api('/auth/recuperar/restablecer', {
                method: 'POST',
                body: tokenEnlace
                    ? { token: tokenEnlace, contrasena: nuevaPass }
                    : { solicitudId: solicitudActiva, contrasena: nuevaPass },
                conToken: false
            });
            setCompletado(true);
        } catch (err) {
            setErrorPass(
                err.status === 0
                    ? 'No se pudo conectar con el servidor. Inténtalo de nuevo.'
                    : err.message
            );
        }
    };

    return (
        <div className="contenedor-recuperacion-general">
            <div className="columna-recuperacion">
                {/* Encabezado de pasos: barra en pantallas anchas, texto en pantallas angostas */}
                <p className="titulo-superior-recuperacion">RECUPERACIÓN · PASO {paso} DE 3</p>
                <div className="pasos-recuperacion">
                    {PASOS.map((nombre, i) => {
                        const n = i + 1;
                        return (
                            <div
                                key={nombre}
                                className={`paso-item ${paso >= n ? 'completado' : ''} ${paso === n ? 'actual' : ''}`}
                            >
                                <div className="paso-barra"></div>
                                <span className="paso-etiqueta">Paso {n} · {nombre}</span>
                            </div>
                        );
                    })}
                </div>

                <div className="tarjeta-recuperacion">
                    {/* Enlace del correo inválido o vencido */}
                    {enlaceInvalido ? (
                        <div className="seccion-paso">
                            <div className="icono-circulo error">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            </div>
                            <h2>Enlace no válido</h2>
                            <p className="subtitulo-recuperacion">{enlaceInvalido}</p>
                            <button type="button" className="boton-principal-terracota" onClick={solicitarNuevoEnlace}>
                                Solicitar un enlace nuevo
                            </button>
                        </div>
                    ) : completado ? (
                        /* Contraseña actualizada */
                        <div className="seccion-paso">
                            <div className="icono-circulo exito">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            </div>
                            <h2>Contraseña actualizada</h2>
                            <p className="subtitulo-recuperacion">
                                Ya puedes iniciar sesión con tu nueva contraseña.
                            </p>
                            <Link to={RUTA_LOGIN} className="boton-principal-terracota ancho-total">
                                Ir a iniciar sesión
                            </Link>
                        </div>
                    ) : (
                        <>
                            {/* PASO 1: correo */}
                            {paso === 1 && (
                                <div className="seccion-paso">
                                    <h2>Ingresa tu correo institucional</h2>
                                    <p className="subtitulo-recuperacion">
                                        Te enviaremos un enlace para crear una nueva contraseña. El enlace vence en {MINUTOS_VALIDEZ} minutos.
                                    </p>

                                    {errorPaso1 && <div className="mensaje-error-global">{errorPaso1}</div>}

                                    <form onSubmit={manejarEnviarEnlace}>
                                        <div className="grupo-campo">
                                            <label htmlFor="recuperacion-correo">CORREO INSTITUCIONAL</label>
                                            <input
                                                id="recuperacion-correo"
                                                type="email"
                                                value={correo}
                                                readOnly={correoBloqueado}
                                                className={correoBloqueado ? 'input-bloqueado' : ''}
                                                placeholder="20201234@aloe.ulima.edu.pe"
                                                onChange={(e) => setCorreo(e.target.value)}
                                                required
                                            />
                                        </div>

                                        <div className="acciones-paso-1">
                                            <Link to={RUTA_LOGIN} className="enlace-volver-login">
                                                Volver al inicio de sesión
                                            </Link>
                                            <button type="submit" className="boton-principal-terracota" disabled={enviando}>
                                                {enviando ? 'Enviando...' : 'Enviar enlace'}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {/* PASO 2: revisa tu correo */}
                            {paso === 2 && (
                                <div className="seccion-paso">
                                    <div className="icono-circulo">
                                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                            <polyline points="22,6 12,13 2,6"></polyline>
                                        </svg>
                                    </div>

                                    <h2>Revisa tu correo</h2>
                                    <p className="subtitulo-recuperacion">
                                        Enviamos el enlace a {correo}. Si no lo ves, revisa la carpeta de correo no deseado.
                                    </p>

                                    {segundosEspera > 0 ? (
                                        <div className="caja-alerta-tiempo">
                                            Puedes reenviar el enlace en <strong>{formatearTiempo(segundosEspera)}</strong>.
                                        </div>
                                    ) : (
                                        <div className="caja-alerta-tiempo con-boton">
                                            <span>¿No te llegó el correo?</span>
                                            <button
                                                type="button"
                                                className="boton-principal-terracota"
                                                onClick={reenviarEnlace}
                                                disabled={enviando}
                                            >
                                                {enviando ? 'Enviando...' : 'Reenviar enlace'}
                                            </button>
                                        </div>
                                    )}

                                    {estadoReenvio && (
                                        <p className={`mensaje-estado-envio ${estadoReenvio.tipo}`} role="status">
                                            {estadoReenvio.texto}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* PASO 3: nueva contraseña */}
                            {paso === 3 && (
                                <div className="seccion-paso">
                                    <h2>Crea tu nueva contraseña</h2>

                                    <form onSubmit={manejarGuardarContrasena}>
                                        <div className="grupo-campo">
                                            <label htmlFor="recuperacion-nueva">NUEVA CONTRASEÑA</label>
                                            <div className="input-password-contenedor">
                                                <input
                                                    id="recuperacion-nueva"
                                                    type={mostrarPass ? 'text' : 'password'}
                                                    autoComplete="new-password"
                                                    placeholder="••••••••"
                                                    value={nuevaPass}
                                                    onChange={(e) => { setNuevaPass(e.target.value); setErrorPass(''); }}
                                                    required
                                                />
                                                <button
                                                    type="button"
                                                    className="boton-mostrar-pass"
                                                    onClick={() => setMostrarPass(!mostrarPass)}
                                                >
                                                    {mostrarPass ? 'Ocultar' : 'Mostrar'}
                                                </button>
                                            </div>

                                            {/* Indicador de seguridad: escrita · 8 caracteres · mayúscula · número */}
                                            <div className="indicadores-fortaleza-barra">
                                                <div className={`segmento-fortaleza ${nuevaPass.length > 0 ? 'lleno' : ''}`}></div>
                                                <div className={`segmento-fortaleza ${cumpleLongitud ? 'lleno' : ''}`}></div>
                                                <div className={`segmento-fortaleza ${cumpleMayuscula ? 'lleno' : ''}`}></div>
                                                <div className={`segmento-fortaleza ${cumpleNumero ? 'lleno' : ''}`}></div>
                                            </div>

                                            <span className="texto-ayuda-pass">
                                                Mínimo 8 caracteres, con una mayúscula y un número.
                                            </span>
                                        </div>

                                        <div className="grupo-campo">
                                            <label htmlFor="recuperacion-confirmar">CONFIRMAR CONTRASEÑA</label>
                                            <input
                                                id="recuperacion-confirmar"
                                                type={mostrarPass ? 'text' : 'password'}
                                                autoComplete="new-password"
                                                placeholder="••••••••"
                                                value={confirmarPass}
                                                onChange={(e) => { setConfirmarPass(e.target.value); setErrorPass(''); }}
                                                required
                                            />
                                            {confirmarPass && !coincidenPass && (
                                                <span className="texto-error-campo">Las contraseñas no coinciden.</span>
                                            )}
                                        </div>

                                        {errorPass && <div className="mensaje-error-global">{errorPass}</div>}

                                        <button type="submit" className="boton-principal-terracota ancho-total">
                                            Guardar contraseña
                                        </button>
                                    </form>
                                </div>
                            )}
                        </>
                    )}
                </div>

                {paso === 1 && !enlaceInvalido && !completado && (
                    <p className="pie-ayuda-recuperacion">
                        Si no recibes el correo en 5 minutos, revisa la carpeta de correo no deseado o escribe a tablon@ulima.edu.pe.
                    </p>
                )}
            </div>
        </div>
    );
}

export default Parte1_3;