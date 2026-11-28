import React, { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { api, leerSesion, actualizarUsuarioSesion, cerrarSesion as cerrarSesionGuardada } from '../servicios/api';
import './parte1_4.css';

const RUTA_LOGIN = '/';
const RUTA_INICIO_ADMIN = '/reportes';

const PUNTOS_ENCUENTRO = [
    'Biblioteca',
    'Puerta 1',
    'Cafetería del pabellón E',
    'Explanada central',
    'Patio del pabellón H'
];

const formatearTelefono = (valor) =>
    valor.replace(/\D/g, '').slice(0, 9).replace(/(\d{3})(?=\d)/g, '$1 ');
const telefonoValido = (t) => t === '' || /^9\d{8}$/.test(t.replace(/\s/g, ''));

const cumplePass = (p) => p.length >= 8 && /[A-Z]/.test(p) && /\d/.test(p);

const obtenerUsuarioInicial = () => {
    const sesion = leerSesion();
    if (!sesion || sesion.rol === 'admin') return null;
    return sesion;
};

const Mensaje = ({ msg }) =>
    msg ? (
        <p className={`mensaje-estado ${msg.tipo}`} role="status">
            {msg.texto}
        </p>
    ) : null;

function Parte1_4() {
    const navigate = useNavigate();
    const inputFotoRef = useRef(null);

    const [usuario, setUsuario] = useState(obtenerUsuarioInicial);


    const [nombres, setNombres] = useState(usuario?.nombres || '');
    const [apellidos, setApellidos] = useState(usuario?.apellidos || '');
    const [telefono, setTelefono] = useState(usuario?.telefono || '');

    // Cambio de contraseña
    const [passActual, setPassActual] = useState('');
    const [passNueva, setPassNueva] = useState('');
    const [passConfirmar, setPassConfirmar] = useState('');


    const [msgDatos, setMsgDatos] = useState(null);
    const [msgPass, setMsgPass] = useState(null);
    const [msgFoto, setMsgFoto] = useState(null);
    const [msgPunto, setMsgPunto] = useState(null);

    useEffect(() => {
        if (!usuario) return;
        let activo = true;
        api('/usuarios/perfil')
            .then((respuesta) => {
                if (!activo) return;
                const datos = respuesta.data;
                actualizarUsuarioSesion(datos);
                setUsuario(datos);
                setNombres(datos.nombres || '');
                setApellidos(datos.apellidos || '');
                setTelefono(datos.telefono || '');
            })
            .catch((err) => {
                if (activo && err.status === 401) navigate(RUTA_LOGIN, { replace: true });
            });
        return () => { activo = false; };
    }, []);

    if (!usuario) {
        const sesion = leerSesion();
        return <Navigate to={sesion?.rol === 'admin' ? RUTA_INICIO_ADMIN : RUTA_LOGIN} replace />;
    }


    const guardarEnServidor = async (ruta, cambios) => {
        try {
            const respuesta = await api(ruta, { method: 'PUT', body: cambios });
            if (respuesta.data) {
                actualizarUsuarioSesion(respuesta.data);
                setUsuario(respuesta.data);
            }
            return { ok: true };
        } catch (err) {
            if (err.status === 401) navigate(RUTA_LOGIN, { replace: true });
            return {
                ok: false,
                msg: err.status === 0 ? 'No se pudo conectar con el servidor.' : err.message
            };
        }
    };

    const hayCambios =
        nombres !== (usuario.nombres || '') ||
        apellidos !== (usuario.apellidos || '') ||
        telefono !== (usuario.telefono || '');

    const guardarCambios = async (e) => {
        e.preventDefault();

        if (!hayCambios) {
            setMsgDatos({ tipo: 'exito', texto: 'No hay cambios por guardar.' });
            return;
        }

        if (!nombres.trim() || !apellidos.trim()) {
            setMsgDatos({ tipo: 'error', texto: 'Los nombres y apellidos no pueden quedar vacíos.' });
            return;
        }
        if (!telefonoValido(telefono)) {
            setMsgDatos({ tipo: 'error', texto: 'Ingresa un celular de 9 dígitos que empiece con 9.' });
            return;
        }

        const resultado = await guardarEnServidor('/usuarios/perfil', {
            nombres: nombres.trim(),
            apellidos: apellidos.trim(),
            telefono
        });

        if (resultado.ok) {
            setNombres(nombres.trim());
            setApellidos(apellidos.trim());
            setMsgDatos({ tipo: 'exito', texto: 'Cambios guardados.' });
        } else {
            setMsgDatos({ tipo: 'error', texto: resultado.msg });
        }
    };

    const descartarCambios = () => {
        setNombres(usuario.nombres || '');
        setApellidos(usuario.apellidos || '');
        setTelefono(usuario.telefono || '');
        setMsgDatos(null);
    };

    const actualizarContrasena = async (e) => {
        e.preventDefault();
        if (!passActual || !passNueva || !passConfirmar) {
            setMsgPass({ tipo: 'error', texto: 'Completa los tres campos.' });
            return;
        }

        if (!cumplePass(passNueva)) {
            setMsgPass({ tipo: 'error', texto: 'La nueva contraseña debe tener mínimo 8 caracteres, una mayúscula y un número.' });
            return;
        }
        if (passNueva === passActual) {
            setMsgPass({ tipo: 'error', texto: 'La nueva contraseña debe ser distinta de la actual.' });
            return;
        }
        if (passNueva !== passConfirmar) {
            setMsgPass({ tipo: 'error', texto: 'La confirmación no coincide con la nueva contraseña.' });
            return;
        }

        // El backend comprueba la contraseña actual y guarda la nueva
        const resultado = await guardarEnServidor('/usuarios/perfil/contrasena', {
            actual: passActual,
            nueva: passNueva
        });

        if (resultado.ok) {
            setPassActual('');
            setPassNueva('');
            setPassConfirmar('');
            setMsgPass({ tipo: 'exito', texto: 'Contraseña actualizada. Úsala la próxima vez que inicies sesión.' });
        } else {
            setMsgPass({ tipo: 'error', texto: resultado.msg });
        }
    };

    const manejarFoto = (e) => {
        const archivo = e.target.files?.[0];
        e.target.value = '';
        if (!archivo) return;

        if (!archivo.type.startsWith('image/')) {
            setMsgFoto({ tipo: 'error', texto: 'Selecciona un archivo de imagen.' });
            return;
        }
        if (archivo.size > 5 * 1024 * 1024) {
            setMsgFoto({ tipo: 'error', texto: 'La imagen pesa más de 5 MB.' });
            return;
        }

        const lector = new FileReader();
        lector.onerror = () => setMsgFoto({ tipo: 'error', texto: 'No se pudo leer la imagen.' });
        lector.onload = () => {
            const img = new Image();
            img.onerror = () => setMsgFoto({ tipo: 'error', texto: 'La imagen no es válida.' });
            img.onload = async () => {
                const lado = 256;
                const canvas = document.createElement('canvas');
                canvas.width = lado;
                canvas.height = lado;

                const recorte = Math.min(img.width, img.height);
                const sx = (img.width - recorte) / 2;
                const sy = (img.height - recorte) / 2;
                canvas.getContext('2d').drawImage(img, sx, sy, recorte, recorte, 0, 0, lado, lado);

                const foto = canvas.toDataURL('image/jpeg', 0.85);
                const resultado = await guardarEnServidor('/usuarios/perfil', { foto });
                setMsgFoto(
                    resultado.ok
                        ? { tipo: 'exito', texto: 'Fotografía actualizada.' }
                        : { tipo: 'error', texto: resultado.msg }
                );
            };
            img.src = lector.result;
        };
        lector.readAsDataURL(archivo);
    };

    const elegirPunto = async (punto) => {
        if (usuario.puntoEncuentro === punto) return;
        const resultado = await guardarEnServidor('/usuarios/perfil', { puntoEncuentro: punto });
        setMsgPunto(
            resultado.ok
                ? { tipo: 'exito', texto: `Punto de encuentro guardado: ${punto}.` }
                : { tipo: 'error', texto: resultado.msg }
        );
    };

    const cerrarSesion = () => {
        cerrarSesionGuardada();
        navigate('/', { replace: true });
    };

    const nombreCompleto = `${usuario.nombres || ''} ${usuario.apellidos || ''}`.trim();
    const iniciales =
        ((usuario.nombres || '').trim().charAt(0) + (usuario.apellidos || '').trim().charAt(0)).toUpperCase() || 'US';

    const carreraCiclo = [usuario.carrera, usuario.ciclo?.toLowerCase()].filter(Boolean).join(', ');
    const desde = usuario.fechaRegistro
        ? new Date(usuario.fechaRegistro).toLocaleDateString('es-PE', { month: 'long', year: 'numeric' })
        : '';
    const subtitulo = [nombreCompleto, carreraCiclo, desde && `en el tablón desde ${desde}`]
        .filter(Boolean)
        .join(' · ');

    const avisos = usuario.avisosPublicados ?? 0;
    const acuerdos = usuario.acuerdosCerrados ?? 0;
    const entregas = usuario.entregasConfirmadas != null ? `${usuario.entregasConfirmadas} %` : '—';
    const reputacion = usuario.reputacion ? `Reputación ${usuario.reputacion}` : 'Sin reputación aún';

    const passNuevaInvalida = passNueva !== '' && !cumplePass(passNueva);

    return (
        <div className="contenedor-cuenta">
            <header className="cuenta-encabezado">
                <h1>Mi cuenta</h1>
                <p className="cuenta-subtitulo">{subtitulo}</p>
            </header>

            <div className="cuenta-grid">
                {/* ===== Columna 1: Datos personales ===== */}
                <section className="tarjeta-cuenta">
                    <h2 className="tarjeta-titulo">Datos personales</h2>

                    <form onSubmit={guardarCambios} noValidate>
                        <div className="cuenta-campo">
                            <label htmlFor="cuenta-nombres">NOMBRES</label>
                            <input
                                id="cuenta-nombres"
                                type="text"
                                value={nombres}
                                onChange={(e) => { setNombres(e.target.value); setMsgDatos(null); }}
                            />
                        </div>

                        <div className="cuenta-campo">
                            <label htmlFor="cuenta-apellidos">APELLIDOS</label>
                            <input
                                id="cuenta-apellidos"
                                type="text"
                                value={apellidos}
                                onChange={(e) => { setApellidos(e.target.value); setMsgDatos(null); }}
                            />
                        </div>

                        <div className="cuenta-campo">
                            <label htmlFor="cuenta-correo">CORREO INSTITUCIONAL</label>
                            <input id="cuenta-correo" type="email" value={usuario.correo} disabled />
                            <p className="cuenta-ayuda">No editable.</p>
                        </div>

                        <div className="cuenta-campo">
                            <label htmlFor="cuenta-telefono">TELÉFONO DE CONTACTO</label>
                            <input
                                id="cuenta-telefono"
                                type="tel"
                                inputMode="numeric"
                                placeholder="987 654 321"
                                value={telefono}
                                onChange={(e) => { setTelefono(formatearTelefono(e.target.value)); setMsgDatos(null); }}
                            />
                            <p className="cuenta-ayuda">Solo se comparte al cerrarse un acuerdo.</p>
                        </div>

                        <div className="fila-botones">
                            <button type="submit" className="boton-primario" >
                                Guardar cambios
                            </button>
                            <button type="button" className="boton-enlace" onClick={descartarCambios} >
                                Descartar
                            </button>
                        </div>
                        <Mensaje msg={msgDatos} />
                    </form>
                </section>

                {/* ===== Columna 2: Contraseña y punto de encuentro ===== */}
                <section className="tarjeta-cuenta">
                    <h2 className="tarjeta-titulo">Cambiar contraseña</h2>

                    <form onSubmit={actualizarContrasena} noValidate>
                        <div className="cuenta-campo">
                            <label htmlFor="cuenta-pass-actual">CONTRASEÑA ACTUAL</label>
                            <input
                                id="cuenta-pass-actual"
                                type="password"
                                autoComplete="current-password"
                                placeholder="••••••••"
                                value={passActual}
                                onChange={(e) => { setPassActual(e.target.value); setMsgPass(null); }}
                            />
                        </div>

                        <div className="cuenta-campo">
                            <label htmlFor="cuenta-pass-nueva">NUEVA CONTRASEÑA</label>
                            <input
                                id="cuenta-pass-nueva"
                                type="password"
                                autoComplete="new-password"
                                placeholder="••••••••"
                                value={passNueva}
                                onChange={(e) => { setPassNueva(e.target.value); setMsgPass(null); }}
                            />
                            <p className={`cuenta-ayuda ${passNuevaInvalida ? 'invalida' : ''}`}>
                                Mínimo 8 caracteres, una mayúscula y un número.
                            </p>
                        </div>

                        <div className="cuenta-campo">
                            <label htmlFor="cuenta-pass-confirmar">CONFIRMAR NUEVA CONTRASEÑA</label>
                            <input
                                id="cuenta-pass-confirmar"
                                type="password"
                                autoComplete="new-password"
                                placeholder="••••••••"
                                value={passConfirmar}
                                onChange={(e) => { setPassConfirmar(e.target.value); setMsgPass(null); }}
                            />
                        </div>

                        <button
                            type="submit"
                            className="boton-primario ancho-completo"
                        > Actualizar contraseña</button>
                        <Mensaje msg={msgPass} />
                    </form>

                    <hr className="cuenta-separador" />

                    <h2 className="tarjeta-titulo">Punto de encuentro preferido</h2>
                    <p className="cuenta-ayuda sin-margen">Se propondrá por defecto al coordinar tus entregas.</p>

                    <div className="grupo-chips">
                        {PUNTOS_ENCUENTRO.map((punto) => (
                            <button
                                key={punto}
                                type="button"
                                className={`chip-punto ${usuario.puntoEncuentro === punto ? 'seleccionado' : ''}`}
                                aria-pressed={usuario.puntoEncuentro === punto}
                                onClick={() => elegirPunto(punto)}
                            >
                                {punto}
                            </button>
                        ))}
                    </div>
                    <Mensaje msg={msgPunto} />
                </section>

                {/* ===== Columna 3: Perfil, actividad y sesión ===== */}
                <div className="columna-lateral">
                    <section className="tarjeta-cuenta tarjeta-perfil">
                        <div className="avatar-grande">
                            {usuario.foto ? (
                                <img src={usuario.foto} alt={`Foto de ${nombreCompleto}`} />
                            ) : (
                                <span>{iniciales}</span>
                            )}
                        </div>
                        <p className="perfil-nombre">{nombreCompleto}</p>
                        <p className="perfil-detalle">{reputacion} · {acuerdos} acuerdos cerrados</p>

                        <input
                            ref={inputFotoRef}
                            type="file"
                            accept="image/*"
                            onChange={manejarFoto}
                            hidden
                        />
                        <button type="button" className="boton-contorno" onClick={() => inputFotoRef.current?.click()}>
                            Cambiar fotografía
                        </button>
                        <Mensaje msg={msgFoto} />
                    </section>

                    <section className="tarjeta-cuenta">
                        <p className="etiqueta-seccion">ACTIVIDAD DEL CICLO</p>
                        <div className="fila-actividad">
                            <span>Avisos publicados</span>
                            <strong>{avisos}</strong>
                        </div>
                        <div className="fila-actividad">
                            <span>Acuerdos cerrados</span>
                            <strong>{acuerdos}</strong>
                        </div>
                        <div className="fila-actividad">
                            <span>Entregas confirmadas</span>
                            <strong>{entregas}</strong>
                        </div>
                    </section>

                    <section className="tarjeta-cuenta tarjeta-sesion">
                        <div>
                            <p className="sesion-titulo">Cerrar sesión</p>
                            <p className="sesion-detalle">En este dispositivo</p>
                        </div>
                        <button type="button" className="boton-salir" onClick={cerrarSesion}>
                            Salir
                        </button>
                    </section>
                </div>
            </div>
        </div>
    );
}

export default Parte1_4;