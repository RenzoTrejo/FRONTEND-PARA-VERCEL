import { api } from './api';


export const obtenerResumen = () => api('/ofertas/resumen');
export const obtenerRecibidas = (estado = 'Todas') => api(`/ofertas/recibidas?estado=${estado}`);
export const obtenerEnviadas = (estado = 'Todas') => api(`/ofertas/enviadas?estado=${estado}`);
export const obtenerHilo = (id) => api(`/ofertas/${id}`);
export const obtenerOfertaActiva = (avisoId) => api(`/ofertas/activa/${avisoId}`);

export const enviarOferta = (avisoId, monto, mensaje) =>
    api('/ofertas', { method: 'POST', body: { avisoId, monto, mensaje } });

export const contraofertar = (id, monto, mensaje) =>
    api(`/ofertas/${id}/contraoferta`, { method: 'POST', body: { monto, mensaje } });

export const aceptarOferta = (id) => api(`/ofertas/${id}/aceptar`, { method: 'POST' });

export const rechazarOferta = (id, mensaje) =>
    api(`/ofertas/${id}/rechazar`, { method: 'POST', body: { mensaje } });

export const retirarOferta = (id) => api(`/ofertas/${id}`, { method: 'DELETE' });

const ORIGEN_API = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1').replace(/\/api\/v1\/?$/, '');

export const urlImagen = (ruta) => {
    if (!ruta) {
        return null;
    }
    if (ruta.startsWith('http') || ruta.startsWith('data:')) {
        return ruta;
    }
    return ORIGEN_API + ruta;
};
