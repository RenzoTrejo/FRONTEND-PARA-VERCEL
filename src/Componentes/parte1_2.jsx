import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../servicios/api';
import './parte1_2.css';

const RUTA_LOGIN = '/op5'; // ruta donde está tu Parte1_1 (login)

const CARRERAS_ULIMA = [
  'Administración',
  'Arquitectura',
  'Contabilidad y Finanzas',
  'Derecho',
  'Economía',
  'Ingeniería Civil',
  'Ingeniería Industrial',
  'Ingeniería de Sistemas',
  'Marketing',
  'Negocios Internacionales',
  'Psicología',
  'Comunicación'
];

const CICLOS_ULIMA = [
  'Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto',
  'Sexto', 'Séptimo', 'Octavo', 'Noveno', 'Décimo'
];

function Parte1_2() {
  const [nombres, setNombres] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [confirmarContrasena, setConfirmarContrasena] = useState('');
  const [carrera, setCarrera] = useState('');
  const [busquedaCarrera, setBusquedaCarrera] = useState('');
  const [mostrarDropdownCarrera, setMostrarDropdownCarrera] = useState(false);
  const [ciclo, setCiclo] = useState('');
  const [aceptaTerminos, setAceptaTerminos] = useState(false);

  // Estado para controlar cuando un correo ya está en uso
  const [correoDuplicado, setCorreoDuplicado] = useState(false);

  // Tarjeta "Cuenta creada"

  const [enviando, setEnviando] = useState(false);
  const [mensajeServidor, setMensajeServidor] = useState('');

  const [mostrarExito, setMostrarExito] = useState(false);
  const [correoRegistrado, setCorreoRegistrado] = useState('');

  // Estados para controlar los errores visuales y el banner superior
  const [errorGlobal, setErrorGlobal] = useState(false);
  const [camposConError, setCamposConError] = useState({
    nombres: false,
    apellidos: false,
    correo: false,
    contrasena: false,
    confirmarContrasena: false,
    carrera: false,
    ciclo: false,
    terminos: false
  });

  // Filtrar carreras según la búsqueda
  const carrerasFiltradas = CARRERAS_ULIMA.filter((c) =>
    c.toLowerCase().includes(busquedaCarrera.toLowerCase())
  );

  // Validaciones en tiempo real
  const cumpleCorreo = correo.trim().toLowerCase().endsWith('@aloe.ulima.edu.pe');
  const cumplePass = contrasena.length >= 8 && /[A-Z]/.test(contrasena) && /\d/.test(contrasena);
  const coincidenPass = contrasena !== '' && contrasena === confirmarContrasena;

  const manejarCrearCuenta = async (e) => {
    e.preventDefault();
    if (enviando) return;

    const correoNuevo = correo.trim().toLowerCase();
    setCorreoDuplicado(false);
    setMensajeServidor('');

    const errores = {
      nombres: !nombres.trim(),
      apellidos: !apellidos.trim(),
      correo: !correo.trim() || !cumpleCorreo,
      contrasena: !contrasena.trim() || !cumplePass,
      confirmarContrasena: !confirmarContrasena.trim() || !coincidenPass,
      carrera: !carrera.trim(),
      ciclo: !ciclo.trim(),
      terminos: !aceptaTerminos
    };

    setCamposConError(errores);

    if (Object.values(errores).includes(true)) {
      setErrorGlobal(true);
      return;
    }

    setErrorGlobal(false);
    setEnviando(true);

    try {
      await api('/auth/registro', {
        method: 'POST',
        body: {
          nombres: nombres.trim(),
          apellidos: apellidos.trim(),
          correo: correoNuevo,
          contrasena,
          carrera,
          ciclo
        },
        conToken: false
      });

      setCorreoRegistrado(correoNuevo);
      setMostrarExito(true);
    } catch (err) {
      if (err.status === 409) {
        setCorreoDuplicado(true);
        setCamposConError((prev) => ({ ...prev, correo: true }));
      } else if (err.status === 400 && err.datos?.errores) {
        // El backend devuelve qué campos no pasaron su validación
        setCamposConError((prev) => ({ ...prev, ...err.datos.errores }));
      } else {
        setMensajeServidor(err.message);
      }
      setErrorGlobal(true);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="contenedor-registro-general">
      <div className="tarjeta-registro">
        <h2>Crear cuenta</h2>
        <p className="subtitulo-registro">
          Solo para estudiantes con correo institucional.
        </p>

        {errorGlobal && (
          <div className="mensaje-error-global">
            {mensajeServidor ? (
              <><strong>No pudimos crear la cuenta.</strong> {mensajeServidor}</>
            ) : (
              <><strong>Revisa los campos.</strong> Corrije lo marcado en rojo para continuar.</>
            )}
          </div>
        )}

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="fila-doble">
            <div className="grupo-campo">
              <label>NOMBRES</label>
              <input
                type="text"
                className={camposConError.nombres ? 'input-error' : ''}
                value={nombres}
                onChange={(e) => setNombres(e.target.value)}
                required
              />
            </div>
            <div className="grupo-campo">
              <label>APELLIDOS</label>
              <input
                type="text"
                className={camposConError.apellidos ? 'input-error' : ''}
                value={apellidos}
                onChange={(e) => setApellidos(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grupo-campo">
            <label>CORREO INSTITUCIONAL</label>
            <input
              type="email"
              className={(correo && !cumpleCorreo) || correoDuplicado || camposConError.correo ? 'input-error' : ''}
              value={correo}
              onChange={(e) => {
                setCorreo(e.target.value);
                setCorreoDuplicado(false); // Reiniciar error al escribir
              }}
              required
            />
            {correoDuplicado ? (
              <span className="texto-error-campo">
                Este correo institucional ya se encuentra registrado.
              </span>
            ) : (
              ((correo && !cumpleCorreo) || camposConError.correo) && (
                <span className="texto-error-campo">
                  El correo debe terminar en @aloe.ulima.edu.pe.
                </span>
              )
            )}
          </div>

          <div className="fila-doble">
            <div className="grupo-campo">
              <label>CONTRASEÑA</label>
              <input
                type="password"
                className={camposConError.contrasena ? 'input-error' : (contrasena && cumplePass ? 'input-success' : '')}
                placeholder="••••••••"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />
              {contrasena && (
                <span className={cumplePass ? 'texto-exito-campo' : 'texto-error-campo'}>
                  {cumplePass
                    ? 'Cumple los 8 caracteres, una mayúscula y un número.'
                    : 'Mínimo 8 caracteres, una mayúscula y un número.'}
                </span>
              )}
            </div>

            <div className="grupo-campo">
              <label>CONFIRMAR CONTRASEÑA</label>
              <input
                type="password"
                className={(confirmarContrasena && !coincidenPass) || camposConError.confirmarContrasena ? 'input-error' : ''}
                placeholder="••••••••"
                value={confirmarContrasena}
                onChange={(e) => setConfirmarContrasena(e.target.value)}
                required
              />
              {((confirmarContrasena && !coincidenPass) || camposConError.confirmarContrasena) && (
                <span className="texto-error-campo">Las contraseñas no coinciden.</span>
              )}
            </div>
          </div>

          <div className="fila-doble">
            {/* Buscador y selector de Carrera */}
            <div className="grupo-campo dropdown-container">
              <label>CARRERA</label>
              <div
                className={`input-selector-personalizado ${camposConError.carrera ? 'input-error' : ''}`}
                style={camposConError.carrera ? { border: '1px solid var(--error)', borderRadius: '8px', backgroundColor: '#FFF5F5' } : {}}
                onClick={() => setMostrarDropdownCarrera(!mostrarDropdownCarrera)}
              >
                <input
                  type="text"
                  placeholder="Busca o selecciona tu carrera..."
                  value={busquedaCarrera || carrera}
                  onChange={(e) => {
                    setBusquedaCarrera(e.target.value);
                    setMostrarDropdownCarrera(true);
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
                <span className="flecha-select">v</span>
              </div>
              {mostrarDropdownCarrera && (
                <ul className="lista-dropdown">
                  {carrerasFiltradas.length > 0 ? (
                    carrerasFiltradas.map((c, idx) => (
                      <li
                        key={idx}
                        onClick={() => {
                          setCarrera(c);
                          setBusquedaCarrera('');
                          setMostrarDropdownCarrera(false);
                        }}
                      >
                        {c}
                      </li>
                    ))
                  ) : (
                    <li className="sin-resultados">No se encuentra la carrera</li>
                  )}
                </ul>
              )}
            </div>

            {/* Selector de Ciclo */}
            <div className="grupo-campo dropdown-container">
              <label>CICLO</label>
              <select
                className={`input-selector-personalizado select-nativo-estilizado ${camposConError.ciclo ? 'input-error' : ''}`}
                value={ciclo}
                onChange={(e) => setCiclo(e.target.value)}
                required
              >
                <option value="" disabled>Selecciona tu ciclo</option>
                {CICLOS_ULIMA.map((c, idx) => (
                  <option key={idx} value={`${c} ciclo`}>
                    {c} ciclo
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="terminos-grupo">
            <label className="checkbox-label" style={camposConError.terminos ? { color: 'var(--error)', fontWeight: 'bold' } : {}}>
              <input
                type="checkbox"
                checked={aceptaTerminos}
                onChange={(e) => setAceptaTerminos(e.target.checked)}
                required
              />
              Acepto las normas de convivencia del tablón y el registro de mis acuerdos.
            </label>
          </div>

          <div className="acciones-registro">
            <Link to="/cancelar1" className="boton-cancelar">Cancelar</Link>
            <Link
              to="/crear_cuenta"
              className="boton-crear"
              onClick={manejarCrearCuenta}
            >
              {enviando ? 'Creando...' : 'Crear cuenta'}
            </Link>
          </div>
        </form>
      </div>

      {/* Tarjeta "Cuenta creada" */}
      {mostrarExito && (
        <div className="overlay-exito">
          <div className="tarjeta-exito" role="dialog" aria-modal="true">
            <div className="circulo-exito">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>

            <h2>Cuenta creada</h2>
            <p className="texto-exito-detalle">
              Tu cuenta con el correo <strong>{correoRegistrado}</strong> ya está activa.
              {' '}Ya puedes iniciar sesión.
            </p>

            <Link to={RUTA_LOGIN} className="boton-ir-login">
              Ir a iniciar sesión
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Parte1_2;