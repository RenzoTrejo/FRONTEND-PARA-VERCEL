import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Layout.css';
import { api, leerSesion, obtenerToken, actualizarUsuarioSesion, cerrarSesion as cerrarSesionGuardada } from '../servicios/api';

const Layout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [menuAbierto, setMenuAbierto] = useState(false);
    const menuRef = useRef(null);
    const [usuarioActivo, setUsuarioActivo] = useState(leerSesion);


    useEffect(() => {
        setUsuarioActivo(leerSesion());
    }, [location]);

    useEffect(() => {
        const actualizar = () => setUsuarioActivo(leerSesion());
        window.addEventListener('sesion-actualizada', actualizar);
        return () => window.removeEventListener('sesion-actualizada', actualizar);
    }, []);

    useEffect(() => {
        if (!obtenerToken()) {
            if (leerSesion()) cerrarSesionGuardada();
            return;
        }
        api('/usuarios/perfil')
            .then((respuesta) => actualizarUsuarioSesion(respuesta.data))
            .catch(() => { });
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuAbierto(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const cerrarSesion = () => {
        cerrarSesionGuardada();
        setUsuarioActivo(null);
        setMenuAbierto(false);
        navigate('/', { replace: true });
    };


    const esAdmin = usuarioActivo?.rol === 'admin';


    const nombres = usuarioActivo?.nombres || usuarioActivo?.nombre || '';
    const apellidos = usuarioActivo?.apellidos || usuarioActivo?.apellido || '';
    const nombreUsuario = usuarioActivo
        ? (`${nombres} ${apellidos}`.trim() || usuarioActivo.correo)
        : 'Visitante';

    const obtenerIniciales = (n = '', a = '') => {
        const inicialN = n.trim().charAt(0);
        const inicialA = a.trim().charAt(0);
        return (inicialN + inicialA).toUpperCase() || 'US';
    };

    const iniciales = usuarioActivo ? obtenerIniciales(nombres, apellidos) : '';


    const [textoBusqueda, setTextoBusqueda] = useState('');
    const esperandoUrl = useRef(false);

    useEffect(() => {
        const urlQ = location.pathname === '/verCatalogo'
            ? (new URLSearchParams(location.search).get('q') || '')
            : '';
        if (urlQ === textoBusqueda) esperandoUrl.current = false;
        else if (!esperandoUrl.current) setTextoBusqueda(urlQ);
    }, [location]);

    const buscar = (texto) => {
        esperandoUrl.current = true;
        setTextoBusqueda(texto);
        navigate('/verCatalogo' + (texto ? '?q=' + encodeURIComponent(texto) : ''), { replace: true });
    };


    const enCatalogo = ['/verCatalogo', '/aviso', '/vendedor'].some((r) => location.pathname.startsWith(r));

    const claseActiva = (ruta) => (location.pathname === ruta ? 'activo' : '');

    return (
        <div className={`layout-contenedor ${esAdmin ? 'layout-admin-theme' : ''}`}>
            <header className='layout-cabecera-principal'>
                <div className='layout-cabecera'>
                    <div className='nav-izquierdo'>
                        <span className='cuadrado-terracota'></span>
                        <Link to="/"><strong>Tablón ULima</strong></Link>
                    </div>


                    {!usuarioActivo && !enCatalogo ? (
                        <nav className='nav-centro-visitante'>
                            <Link to="/verCatalogo">Catálogo</Link>
                            <Link to="/op2">Cómo funciona</Link>
                            <Link to="/op3">Normas del tablón</Link>
                            <Link to="/op4">Ayuda</Link>
                        </nav>
                    ) : (

                        <div className='nav-buscador'>
                            <input
                                type="text"
                                value={textoBusqueda}
                                onChange={(e) => buscar(e.target.value)}
                                disabled={esAdmin}
                                placeholder={esAdmin ? "Buscar por nombre o correo..." : "Buscar libros, calculadoras, apuntes..."}
                            />
                        </div>
                    )}

                    <div className='nav-derecho'>
                        {!usuarioActivo ? (
                            <>
                                {enCatalogo && (
                                    <Link to="/op5" className='boton-publicar-aviso'>Publicar aviso</Link>
                                )}
                                <span className='rango'>VISITANTE</span>
                                <Link to="/op5" className='logeo'>Ingresar</Link>
                                <Link to="/op6" className='registro'>Crear Cuenta</Link>
                            </>
                        ) : (
                            <>
                                {!esAdmin && (
                                    <Link to="/publicar" className='boton-publicar-aviso'>Publicar aviso</Link>
                                )}

                                <span className={`rango ${esAdmin ? 'rango-admin' : 'rango-usuario'}`}>
                                    {esAdmin ? 'ADMINISTRADOR' : 'USUARIO'}
                                </span>

                                <div className="contenedor-perfil-menu" ref={menuRef}>
                                    <div
                                        className="perfil-usuario-trigger"
                                        onClick={() => setMenuAbierto(!menuAbierto)}
                                    >
                                        <div className="avatar-iniciales">{iniciales}</div>
                                        <span className="nombre-usuario-nav">{nombreUsuario}</span>
                                        <span className="flecha-menu">▼</span>
                                    </div>

                                    {menuAbierto && (
                                        <div className="menu-desplegable-sesion">
                                            <button onClick={cerrarSesion} className="opcion-cerrar-sesion">
                                                Cerrar sesión
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {usuarioActivo && (
                    <div className={`layout-subnav ${esAdmin ? 'subnav-admin-fondo' : ''}`}>
                        {esAdmin ? (
                            <nav className='nav-centro-admin'>
                                <Link to="/reportes" className={claseActiva('/reportes')}>Reportes</Link>
                                <Link to="/usuarios" className={claseActiva('/usuarios')}>Usuarios</Link>
                                <Link to="/tablero-metricas" className={claseActiva('/tablero-metricas')}>Tablero de métricas</Link>
                                <Link to="/categorias-cursos" className={claseActiva('/categorias-cursos')}>Categorías y cursos</Link>
                                <Link to="/normas-tablon" className={claseActiva('/normas-tablon')}>Normas del tablón</Link>
                            </nav>
                        ) : (
                            <nav className='nav-centro-usuario'>
                                <Link to="/verCatalogo" className={claseActiva('/verCatalogo')}>Catálogo</Link>
                                <Link to="/mis-publicaciones" className={claseActiva('/mis-publicaciones')}>Mis publicaciones</Link>
                                <Link to="/favoritos" className={claseActiva('/favoritos')}>Favoritos</Link>
                                <Link to="/ofertas" className={claseActiva('/ofertas')}>Ofertas</Link>
                                <Link to="/acuerdos" className={claseActiva('/acuerdos')}>Acuerdos</Link>
                                <Link to="/calificaciones" className={claseActiva('/calificaciones')}>Calificaciones</Link>
                                <Link to="/mi-cuenta" className={claseActiva('/mi-cuenta')}>Mi cuenta</Link>
                            </nav>
                        )}
                    </div>
                )}
            </header>

            <main className="layout-main">
                {children}
            </main>

            <footer className='pie-pagina'>
                <div className='bloque-izq-pie'>
                    <p className='letras-pie'>Universidad de Lima · Campus Monterrico · Av. Javier Prado Este 4600</p>
                </div>
                <nav className='bloque-der-pie'>
                    <Link to='/op3_2' className='normas'>Normas del tablón</Link>
                    <Link to='/op7' className='mesa'>Mesa de ayuda</Link>
                    <a href='mailto:tablon@ulima.edu.pe' className='correo-soporte'>tablon@ulima.edu.pe</a>
                </nav>
            </footer>
        </div>
    );
};

export default Layout;