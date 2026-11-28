import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, guardarSesion } from '../servicios/api';
import imagenCampus from '../imagenes/patio_campus.jpg';
import './parte1_1.css';

const INTENTOS_MAXIMOS = 3;
const SEGUNDOS_BLOQUEO = 30;

function Parte1_1() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [mostrarPass, setMostrarPass] = useState(false);
  const [recordarme, setRecordarme] = useState(false);
  const [errorLogin, setErrorLogin] = useState(false);
  const [mensajeError, setMensajeError] = useState('');
  const [intentosRestantes, setIntentosRestantes] = useState(INTENTOS_MAXIMOS);
  const [cargando, setCargando] = useState(false);

  const [segundosBloqueo, setSegundosBloqueo] = useState(0);


  useEffect(() => {
    if (segundosBloqueo <= 0) return;
    const t = setTimeout(() => {
      if (segundosBloqueo === 1) {
        setIntentosRestantes(INTENTOS_MAXIMOS);
        setErrorLogin(false);
      }
      setSegundosBloqueo((s) => s - 1);
    }, 1000);
    return () => clearTimeout(t);
  }, [segundosBloqueo]);

  const manejarIngreso = async (e) => {
    e.preventDefault();
    setErrorLogin(false);
    setCargando(true);

    try {
      const respuesta = await api('/auth/login', {
        method: 'POST',
        body: { correo: correo.trim().toLowerCase(), contrasena, recordarme },
        conToken: false
      });

      const { token, usuario } = respuesta.data;
      guardarSesion(token, usuario);
      setIntentosRestantes(INTENTOS_MAXIMOS);

      navigate(usuario.rol === 'admin' ? '/reportes' : '/verCatalogo');
    } catch (err) {
      if (err.status === 423) {

        setIntentosRestantes(0);
        setMensajeError(err.message);
        setSegundosBloqueo(err.datos?.segundosBloqueo || SEGUNDOS_BLOQUEO);
      } else if (err.status === 401) {

        const nuevosIntentos = err.datos?.intentosRestantes ?? intentosRestantes - 1;
        setIntentosRestantes(nuevosIntentos);

        if (nuevosIntentos > 0) {
          setMensajeError(`El correo o la contraseña no coinciden. Te quedan ${nuevosIntentos} intentos antes del bloqueo temporal.`);
        } else {
          setMensajeError('Demasiados intentos fallidos. Cuenta bloqueada temporalmente.');
          setSegundosBloqueo(SEGUNDOS_BLOQUEO);
        }
      } else {
        setMensajeError(err.message);
      }
      setErrorLogin(true);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="contenedor-login-general">

      {/* Lado izquierdo: Imagen y reseña inspiradora */}
      <div className="seccion-imagen-login">
        <div className="contenedor-foto-campus">
          <img src={imagenCampus} alt="Patio del campus ULima" />
        </div>
        <div className="cita-login">
          <p className="texto-cita">«Vendí mis libros de Cálculo en tres días y compré los de Física del ciclo siguiente.»</p>
          <span className="autor-cita">Rosa María Quispe Ríos · Administración</span>
        </div>
      </div>

      {/* Lado derecho: Formulario de inicio de sesión */}
      <div className="seccion-formulario-login">
        <h2>Iniciar sesión</h2>
        <p className="subtitulo-login">
          Usa tu correo institucional @aloe.ulima.edu.pe para ofertar, publicar y coordinar entregas.
        </p>

        {errorLogin && (
          <div className="mensaje-error-global">
            <strong>No pudimos ingresar.</strong> {mensajeError}
            {segundosBloqueo > 0 && ` Intenta de nuevo en ${segundosBloqueo}s.`}
          </div>
        )}

        <form onSubmit={manejarIngreso}>
          <div className="grupo-campo">
            <label>CORREO INSTITUCIONAL</label>
            <input
              type="email"
              placeholder="20201234@aloe.ulima.edu.pe"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              disabled={cargando || intentosRestantes <= 0}
              required
            />
          </div>

          <div className="grupo-campo">
            <label>CONTRASEÑA</label>
            <div className="input-password-contenedor">
              <input
                type={mostrarPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                disabled={cargando || intentosRestantes <= 0}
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
            {errorLogin && (
              <span className="texto-error-campo">Verifica tu contraseña.</span>
            )}
          </div>

          <div className="fila-opciones-login">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={recordarme}
                onChange={(e) => setRecordarme(e.target.checked)}
                disabled={cargando}
              />
              Recordarme
            </label>
            <Link to="/recuperar-contrasena" state={{ correo: correo.trim() }} className="enlace-recuperar">¿Olvidaste tu contraseña?</Link>
          </div>

          <button
            type="submit"
            className={`boton-ingresar ${cargando ? 'boton-verificando' : ''}`}
            disabled={cargando || intentosRestantes <= 0}
          >
            {cargando ? (
              <span className="contenido-cargando">
                <span className="spinner"></span> Verificando...
              </span>
            ) : (
              'Ingresar'
            )}
          </button>

          <div className="pie-registro-link">
            ¿No tienes cuenta? <Link to="/crear-cuenta2">Crear cuenta</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Parte1_1;