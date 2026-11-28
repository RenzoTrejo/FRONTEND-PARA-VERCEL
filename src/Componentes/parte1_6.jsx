import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './parte1_6.css';


const RUTA_CATALOGO = '/verCatalogo';


function Parte1_6() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const esAviso = pathname.startsWith('/aviso/');

  const titulo = esAviso ? 'Este aviso ya no está en el tablón' : 'Esta página no existe';
  const texto = esAviso
    ? 'Puede que el vendedor lo haya retirado o que el enlace esté mal escrito. Busca algo parecido en el catálogo.'
    : 'Puede que el enlace esté mal escrito o que la página haya cambiado de lugar. Vuelve al catálogo para seguir explorando.';

  const volverAtras = () => {
    if (window.history.state && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate(RUTA_CATALOGO);
    }
  };

  return (
    <section className="contenedor-error-404">
      <p className="numero-404" aria-hidden="true">404</p>
      <h1>{titulo}</h1>
      <p className="texto-error-404">{texto}</p>

      <div className="acciones-error-404">
        <Link to={RUTA_CATALOGO} className="boton-ir-catalogo">
          Ir al catálogo
        </Link>
        <button type="button" className="boton-volver-atras" onClick={volverAtras}>
          Volver atrás
        </button>
      </div>
    </section>
  );
}

export default Parte1_6;