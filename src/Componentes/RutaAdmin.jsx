import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { api, leerSesion, obtenerToken } from '../servicios/api';
import Parte1_5 from './parte1_5';

const SECCION_POR_RUTA = {
    '/reportes': 'reportes',
    '/usuarios': 'usuarios',
    '/tablero-metricas': 'metricas',
    '/categorias-cursos': 'categorias',
    '/normas-tablon': 'normas'
};

function RutaAdmin() {
    const location = useLocation();
    const [estado, setEstado] = useState('verificando');
    const [version, setVersion] = useState(0);

    useEffect(() => {
        const actualizar = () => setVersion((n) => n + 1);
        window.addEventListener('storage', actualizar);
        window.addEventListener('sesion-actualizada', actualizar);
        return () => {
            window.removeEventListener('storage', actualizar);
            window.removeEventListener('sesion-actualizada', actualizar);
        };
    }, []);

    useEffect(() => {
        if (!obtenerToken()) {
            setEstado('denegado');
            return;
        }

        let activo = true;
        setEstado('verificando');
        api('/auth/admin')
            .then(() => activo && setEstado('admin'))
            .catch(() => activo && setEstado('denegado'));
        return () => { activo = false; };
    }, [version, location.pathname]);

    if (estado === 'verificando') return null;

    if (estado === 'admin') return <Outlet />;

    const primerSegmento = '/' + location.pathname.split('/')[1];
    const seccion = SECCION_POR_RUTA[primerSegmento] || 'reportes';

    return <Parte1_5 seccion={seccion} esVisitante={!leerSesion()} />;
}

export default RutaAdmin;