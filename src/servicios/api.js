const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

const CLAVE_TOKEN = 'token_ulima';
const CLAVE_SESION = 'usuario_activo';

// Avisa al Layout, a RutaAdmin y a las demás pantallas que la sesión cambió
const avisarCambioSesion = () => window.dispatchEvent(new Event('sesion-actualizada'));

export const obtenerToken = () => localStorage.getItem(CLAVE_TOKEN);

export const leerSesion = () => {
    try {
        return JSON.parse(localStorage.getItem(CLAVE_SESION));
    } catch {
        return null;
    }
};

export const guardarSesion = (token, usuario) => {
    localStorage.setItem(CLAVE_TOKEN, token);
    localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
    avisarCambioSesion();
};

export const actualizarUsuarioSesion = (usuario) => {
    localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
    avisarCambioSesion();
};

export const cerrarSesion = () => {
    localStorage.removeItem(CLAVE_TOKEN);
    localStorage.removeItem(CLAVE_SESION);
    avisarCambioSesion();
};

export const api = async (ruta, { method = 'GET', body, conToken = true } = {}) => {
    const headers = { 'Content-Type': 'application/json' };
    const token = obtenerToken();
    if (conToken && token) headers.Authorization = `Bearer ${token}`;

    let respuesta;
    try {
        respuesta = await fetch(`${API_URL}${ruta}`, {
            method,
            headers,
            body: body !== undefined ? JSON.stringify(body) : undefined
        });
    } catch {
        const error = new Error('No se pudo conectar con el servidor.');
        error.status = 0;
        throw error;
    }

    const datos = await respuesta.json().catch(() => ({}));

    if (!respuesta.ok) {
        // Token vencido o inválido: se cierra la sesión guardada
        if (respuesta.status === 401 && conToken && token) cerrarSesion();

        const error = new Error(datos.msg || 'Ocurrió un error.');
        error.status = respuesta.status;
        error.datos = datos;
        throw error;
    }

    return datos;
};
