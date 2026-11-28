import React from 'react';
import { Link } from 'react-router-dom';
import './parte1_5.css';

const RUTA_CATALOGO = '/verCatalogo';
const CORREO_MESA_AYUDA = 'tablon@ulima.edu.pe';

const SECCIONES_ADMIN = {
    reportes: 'la bandeja de reportes, que es exclusiva',
    usuarios: 'la gestión de usuarios, que es exclusiva',
    metricas: 'el tablero de métricas, que es exclusivo',
    categorias: 'las categorías y cursos, que son exclusivas',
    normas: 'la edición de las normas del tablón, que es exclusiva'
};

function Parte1_5({ seccion = 'reportes', esVisitante = false }) {
    const recurso = SECCIONES_ADMIN[seccion] || SECCIONES_ADMIN.reportes;

    const mensaje = esVisitante
        ? `No tienes permisos sobre ${recurso} del administrador del tablón. Si eres el administrador, inicia sesión con tu cuenta. Si crees que se trata de un error, escribe a ${CORREO_MESA_AYUDA}.`
        : `Tu cuenta de usuario no tiene permisos sobre ${recurso} del administrador del tablón. Si crees que se trata de un error, escribe a ${CORREO_MESA_AYUDA}.`;

    return (
        <section className="contenedor-acceso-denegado" role="alert">
            <div className="icono-acceso-denegado">
                <svg width="50" height="44" viewBox="0 0 50 44" fill="none" aria-hidden="true">
                    <rect x="3" y="3" width="44" height="38" rx="8" stroke="currentColor" strokeWidth="5" />
                </svg>
            </div>

            <h1>Acceso denegado</h1>

            <p className="texto-acceso-denegado">{mensaje}</p>

            <div className="acciones-acceso-denegado">
                <Link to={RUTA_CATALOGO} className="boton-volver-catalogo">
                    Volver al catálogo
                </Link>
                <a href={`mailto:${CORREO_MESA_AYUDA}`} className="boton-mesa-ayuda">
                    Escribir a la mesa de ayuda
                </a>
            </div>
        </section>
    );
}

export default Parte1_5;