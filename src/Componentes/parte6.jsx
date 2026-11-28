import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Diseño6.css';
import escuadrasImg from '../imagenes/escalimetro.jpg';
import calculoImg from '../imagenes/calculo_stewart.jpg';
import calculadoraImg from '../imagenes/calculadora.jpg';
import mochilaImg from '../imagenes/mochila.jpg';

// Uso "yo" para relacionar los ejemplos con la cuenta activa.
const personas = [{
  id: 'carla',
  nombre: 'Carla Huamaní Bravo',
  iniciales: 'CH',
  carrera: 'Arquitectura'
}, {
  id: 'andres',
  nombre: 'Andrés Castillo Paredes',
  iniciales: 'AC',
  carrera: 'Ing. Industrial'
}, {
  id: 'lucia',
  nombre: 'Lucía Ramírez Ccahuana',
  iniciales: 'LR',
  carrera: 'Derecho'
}, {
  id: 'sebastian',
  nombre: 'Sebastián Ochoa Núñez',
  iniciales: 'SO',
  carrera: 'Economía'
}, {
  id: 'milagros',
  nombre: 'Milagros Flores Ttito',
  iniciales: 'MF',
  carrera: 'Ing. de Sistemas'
}, {
  id: 'ivan',
  nombre: 'Iván Palomino Rojas',
  iniciales: 'IP',
  carrera: 'Ingeniería Civil'
}, {
  id: 'paola',
  nombre: 'Paola Zegarra Ibáñez',
  iniciales: 'PZ',
  carrera: 'Contabilidad y Finanzas'
}, {
  id: 'alejandra',
  nombre: 'Alejandra Cornejo Ríos',
  iniciales: 'AC',
  carrera: 'Comunicación'
}];
const cualidades = ['Puntualidad', 'Buena comunicación', 'Producto como se describía', 'Flexibilidad con el horario'];
const nombresPuntaje = ['', 'Muy mala', 'Mala', 'Aceptable', 'Buena', 'Excelente'];
function leerUsuario() {
  try {
    return JSON.parse(localStorage.getItem('usuario_activo'));
  } catch {
    return null;
  }
}

// Uso fechas relativas para tener calificaciones editables y vencidas.
function fechaAnterior(dias) {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() - dias);
  return fecha.toISOString();
}
function mostrarFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}
function fechaLimite(acuerdo) {
  const limite = new Date(acuerdo.fechaEntrega);
  limite.setDate(limite.getDate() + 7);
  return limite;
}
function puedeEditar(acuerdo) {
  return acuerdo && acuerdo.estado === 'Entregado' && new Date() <= fechaLimite(acuerdo);
}
function crearDatosEjemplo() {
  const acuerdos = [{
    id: 'A-2201',
    titulo: 'Juego de escuadras y escalímetro Faber',
    otraPersona: 'carla',
    papel: 'compradora',
    precio: 34,
    lugar: 'Patio del pabellón H',
    dias: 2,
    imagen: 'escuadras',
    estado: 'Entregado'
  }, {
    id: 'A-2109',
    titulo: 'Cálculo — Larson, tomo I',
    otraPersona: 'ivan',
    papel: 'vendedor',
    precio: 70,
    lugar: 'Puerta 1',
    dias: 10,
    imagen: 'calculo',
    estado: 'Entregado'
  }, {
    id: 'A-2044',
    titulo: 'Apuntes de Contabilidad General',
    otraPersona: 'paola',
    papel: 'vendedora',
    precio: 25,
    lugar: 'Biblioteca',
    dias: 16,
    imagen: 'calculo',
    estado: 'Entregado'
  }, {
    id: 'A-1932',
    titulo: 'Mochila para laptop 15" acolchada',
    otraPersona: 'alejandra',
    papel: 'vendedora',
    precio: 60,
    lugar: 'Biblioteca',
    dias: 22,
    imagen: 'mochila',
    estado: 'Entregado'
  }, {
    id: 'A-2150',
    titulo: 'Cálculo de una variable — Stewart',
    otraPersona: 'andres',
    papel: 'comprador',
    precio: 88,
    lugar: 'Puerta 1',
    dias: 12,
    imagen: 'calculo',
    estado: 'Entregado'
  }, {
    id: 'A-2088',
    titulo: 'Calculadora científica ClassWiz fx-991',
    otraPersona: 'lucia',
    papel: 'compradora',
    precio: 110,
    lugar: 'Biblioteca',
    dias: 17,
    imagen: 'calculadora',
    estado: 'Entregado'
  }, {
    id: 'A-2031',
    titulo: 'Apuntes de Economía General',
    otraPersona: 'sebastian',
    papel: 'comprador',
    precio: 25,
    lugar: 'Puerta 1',
    dias: 24,
    imagen: 'calculo',
    estado: 'Entregado'
  }, {
    id: 'A-1975',
    titulo: 'Material de laboratorio',
    otraPersona: 'milagros',
    papel: 'compradora',
    precio: 45,
    lugar: 'Biblioteca',
    dias: 30,
    imagen: 'escuadras',
    estado: 'Entregado'
  }, {
    id: 'A-1910',
    titulo: 'Física para ciencias e ingeniería',
    otraPersona: 'andres',
    papel: 'comprador',
    precio: 80,
    lugar: 'Puerta 1',
    dias: 35,
    imagen: 'calculo',
    estado: 'Entregado'
  }, {
    id: 'A-1902',
    titulo: 'Estuche de dibujo técnico',
    otraPersona: 'carla',
    papel: 'compradora',
    precio: 35,
    lugar: 'Biblioteca',
    dias: 40,
    imagen: 'escuadras',
    estado: 'Entregado'
  }, {
    id: 'A-1880',
    titulo: 'Apuntes de Estadística Aplicada',
    otraPersona: 'lucia',
    papel: 'compradora',
    precio: 30,
    lugar: 'Puerta 1',
    dias: 45,
    imagen: 'calculo',
    estado: 'Entregado'
  }, {
    id: 'A-2070',
    titulo: 'Guías de Contabilidad General',
    otraPersona: 'paola',
    papel: 'vendedora',
    precio: 25,
    lugar: 'Biblioteca',
    dias: 20,
    imagen: 'calculo',
    estado: 'Entregado'
  }, {
    id: 'A-2300',
    titulo: 'Calculadora científica',
    otraPersona: 'carla',
    papel: 'compradora',
    precio: 110,
    lugar: 'Biblioteca',
    dias: 0,
    imagen: 'calculadora',
    estado: 'Pendiente de entrega'
  }, {
    id: 'A-1998',
    titulo: 'Mandil de laboratorio',
    otraPersona: 'sebastian',
    papel: 'comprador',
    precio: 45,
    lugar: 'Por definir',
    dias: 0,
    imagen: 'escuadras',
    estado: 'Cancelado'
  }];
  acuerdos.forEach(acuerdo => {
    acuerdo.fechaEntrega = acuerdo.estado === 'Entregado' ? fechaAnterior(acuerdo.dias) : null;
    acuerdo.confirmoComprador = acuerdo.estado === 'Entregado';
    acuerdo.confirmoVendedor = acuerdo.estado === 'Entregado';
  });
  const calificaciones = [{
    acuerdoId: 'A-2201',
    autor: 'yo',
    receptor: 'carla',
    puntaje: 5,
    comentario: 'Llegó cinco minutos antes al patio del pabellón H y todo salió sin problemas. La recomiendo.',
    destacados: ['Puntualidad', 'Producto como se describía']
  }, {
    acuerdoId: 'A-2109',
    autor: 'yo',
    receptor: 'ivan',
    puntaje: 4,
    comentario: 'Buen trato, aunque el libro tenía más marcas de las que decía el aviso.'
  }, {
    acuerdoId: 'A-1932',
    autor: 'yo',
    receptor: 'alejandra',
    puntaje: 5,
    comentario: 'Muy clara con el horario y la mochila estaba impecable.'
  }, {
    acuerdoId: 'A-2150',
    autor: 'yo',
    receptor: 'andres',
    puntaje: 5,
    comentario: 'Coordinamos rápido y cumplió con lo acordado.'
  }, {
    acuerdoId: 'A-2088',
    autor: 'yo',
    receptor: 'lucia',
    puntaje: 5,
    comentario: 'Buena comunicación y entrega puntual.'
  }, {
    acuerdoId: 'A-2031',
    autor: 'yo',
    receptor: 'sebastian',
    puntaje: 5,
    comentario: 'Todo salió según lo acordado.'
  }, {
    acuerdoId: 'A-1975',
    autor: 'yo',
    receptor: 'milagros',
    puntaje: 5,
    comentario: 'Muy buen trato. Recomiendo comprar y vender con ella.'
  }, {
    acuerdoId: 'A-2070',
    autor: 'yo',
    receptor: 'paola',
    puntaje: 5,
    comentario: 'El material estaba bien cuidado.'
  }, {
    acuerdoId: 'A-2201',
    autor: 'carla',
    receptor: 'yo',
    puntaje: 5,
    comentario: 'Llegó cinco minutos antes al patio del pabellón H y las escuadras estaban impecables.'
  }, {
    acuerdoId: 'A-2150',
    autor: 'andres',
    receptor: 'yo',
    puntaje: 5,
    comentario: 'El libro estaba tal como lo describió y respondió rápido cada mensaje del hilo.'
  }, {
    acuerdoId: 'A-2088',
    autor: 'lucia',
    receptor: 'yo',
    puntaje: 5,
    comentario: 'Aceptó mi contraoferta sin problema y coordinamos en un día.'
  }, {
    acuerdoId: 'A-2031',
    autor: 'sebastian',
    receptor: 'yo',
    puntaje: 4,
    comentario: 'Todo bien, aunque tuvimos que reprogramar el encuentro una vez.'
  }, {
    acuerdoId: 'A-1975',
    autor: 'milagros',
    receptor: 'yo',
    puntaje: 5,
    comentario: 'Me esperó en la Biblioteca aunque llegué tarde por una clase. Muy amable.'
  }, {
    acuerdoId: 'A-2109',
    autor: 'ivan',
    receptor: 'yo',
    puntaje: 5,
    comentario: 'Coordinamos rápido y cumplió con lo acordado.'
  }, {
    acuerdoId: 'A-1932',
    autor: 'alejandra',
    receptor: 'yo',
    puntaje: 5,
    comentario: 'Una entrega puntual y sin problemas.'
  }, {
    acuerdoId: 'A-2070',
    autor: 'paola',
    receptor: 'yo',
    puntaje: 5,
    comentario: 'Muy buena comunicación.'
  }, {
    acuerdoId: 'A-1910',
    autor: 'andres',
    receptor: 'yo',
    puntaje: 5,
    comentario: 'Todo salió como acordamos. Lo recomiendo.'
  }, {
    acuerdoId: 'A-1902',
    autor: 'carla',
    receptor: 'yo',
    puntaje: 4,
    comentario: 'Buena atención, aunque el encuentro empezó unos minutos después.'
  }, {
    acuerdoId: 'A-1880',
    autor: 'lucia',
    receptor: 'yo',
    puntaje: 5,
    comentario: 'Muy amable y el producto estaba impecable.'
  }];
  calificaciones.forEach((calificacion, indice) => {
    calificacion.id = 'C-' + (indice + 1);
    calificacion.fecha = acuerdos.find(acuerdo => acuerdo.id === calificacion.acuerdoId).fechaEntrega;
    if (!calificacion.destacados) calificacion.destacados = [];
  });
  return {
    acuerdos,
    calificaciones,
    reportes: []
  };
}
function cargarDatos(clave) {
  try {
    const guardados = JSON.parse(localStorage.getItem(clave));
    if (guardados && Array.isArray(guardados.acuerdos) && Array.isArray(guardados.calificaciones) && Array.isArray(guardados.reportes)) return guardados;
  } catch {/* Si falla la lectura, cargo los ejemplos. */}
  return crearDatosEjemplo();
}

function Estrellas({
  puntaje
}) {
  return <span className="p6-estrellas" role="img" aria-label={`${puntaje.toFixed(1)} de 5 estrellas`}>{[1, 2, 3, 4, 5].map(numero => <span key={numero} className={numero <= Math.round(puntaje) ? 'p6-estrella-llena' : 'p6-estrella-vacia'} aria-hidden="true">★</span>)}</span>;
}
function Comentario({
  calificacion,
  persona,
  papel
}) {
  return <article className="p6-tarjeta p6-comentario">
      <div className="p6-fila">
        <span className="p6-avatar">{persona.iniciales}</span>
        <div className="p6-crecer">
          <Link to={`/historia6/perfil/${persona.id}`}>
            <strong>{persona.nombre}</strong>
          </Link>
          <p className="p6-secundario">{persona.carrera} · {papel} · acuerdo {calificacion.acuerdoId}</p>
        </div>
        <div className="p6-derecha">
          <Estrellas puntaje={calificacion.puntaje} />
          <p className="p6-secundario">{mostrarFecha(calificacion.fecha)}</p>
        </div>
      </div>
      <p>{calificacion.comentario || 'Sin comentario.'}</p>
    </article>;
}
function Parte6() {
  const location = useLocation();
  const [modoEjemplo, setModoEjemplo] = useState(false);
  // Reinicio los campos al cambiar de pantalla.
  return <PantallasParte6 key={location.pathname} modoEjemplo={modoEjemplo} setModoEjemplo={setModoEjemplo} />;
}
function PantallasParte6({
  modoEjemplo,
  setModoEjemplo
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [usuario] = useState(leerUsuario);
  // Separo los datos guardados por correo.
  const correo = usuario?.correo?.trim().toLowerCase() || 'demostracion';
  const clave = 'historia6_calificaciones_' + correo;
  const [datos, setDatos] = useState(() => cargarDatos(clave));
  const partesRuta = location.pathname.split('/');
  const acuerdoId = partesRuta[partesRuta.length - 1];
  const acuerdoSeleccionado = datos.acuerdos.find(acuerdo => acuerdo.id === acuerdoId);
  const calificacionActual = datos.calificaciones.find(item => item.autor === 'yo' && item.acuerdoId === acuerdoId);
  const pestana = location.search.includes('recibidas') ? 'recibidas' : 'emitidas';
  const [filtro, setFiltro] = useState('todos');
  const [verTodas, setVerTodas] = useState(false);
  const [puntaje, setPuntaje] = useState(calificacionActual?.puntaje || 0);
  const [comentario, setComentario] = useState(calificacionActual?.comentario || '');
  const [destacados, setDestacados] = useState(calificacionActual?.destacados || []);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [modal, setModal] = useState(null);
  const [motivo, setMotivo] = useState('');
  const nombres = usuario?.nombres || usuario?.nombre || (usuario ? correo : 'Rosa María');
  const apellidos = usuario?.apellidos || usuario?.apellido || (usuario ? '' : 'Quispe Ríos');
  const nombreCompleto = `${nombres} ${apellidos}`.trim();
  const yo = {
    id: 'yo',
    nombre: nombreCompleto,
    iniciales: (nombres.charAt(0) + apellidos.charAt(0)).toUpperCase(),
    carrera: usuario?.carrera || 'Administración'
  };
  const imagenes = {
    escuadras: escuadrasImg,
    calculo: calculoImg,
    calculadora: calculadoraImg,
    mochila: mochilaImg
  };
  let vista = 'calificaciones';
  if (partesRuta.includes('calificar')) vista = 'calificar';
  if (partesRuta.includes('perfil')) vista = 'perfil';
  if (partesRuta.includes('acuerdos')) vista = 'acuerdos';
  const perfilId = acuerdoId === 'rosa' ? 'yo' : acuerdoId;
  const perfil = perfilId === 'yo' ? yo : personas.find(persona => persona.id === perfilId);
  const emitidas = datos.calificaciones.filter(item => item.autor === 'yo');
  const recibidas = calificacionesRecibidas('yo');

  useEffect(() => {
    if (!usuario && !modoEjemplo) return;
    try {
      localStorage.setItem(clave, JSON.stringify(datos));
    } catch {
      console.warn('No fue posible guardar las calificaciones en este navegador.');
    }
  }, [datos, clave, usuario, modoEjemplo]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  useEffect(() => {
    if (!mensaje) return;
    const temporizador = setTimeout(() => setMensaje(''), 6000);
    return () => clearTimeout(temporizador);
  }, [mensaje]);
  function personaPorId(id) {
    return id === 'yo' ? yo : personas.find(persona => persona.id === id);
  }
  function calificacionesRecibidas(id) {
    return datos.calificaciones.filter(item => {
      const acuerdo = datos.acuerdos.find(valor => valor.id === item.acuerdoId);
      return item.receptor === id && acuerdo?.estado === 'Entregado' && acuerdo.confirmoComprador && acuerdo.confirmoVendedor;
    });
  }
  function resumenPerfil(id) {
    const calificaciones = calificacionesRecibidas(id);
    const suma = calificaciones.reduce((total, item) => total + item.puntaje, 0);
    const promedio = calificaciones.length > 0 ? suma / calificaciones.length : 0;
    const acuerdos = datos.acuerdos.filter(acuerdo => (id === 'yo' || acuerdo.otraPersona === id) && acuerdo.estado === 'Entregado');
    const confirmados = acuerdos.filter(acuerdo => acuerdo.confirmoComprador && acuerdo.confirmoVendedor).length;
    return {
      promedio,
      cantidad: calificaciones.length,
      cerrados: confirmados,
      porcentaje: acuerdos.length > 0 ? Math.round(confirmados / acuerdos.length * 100) : 0,
      confiable: confirmados > 10 && promedio >= 4.5
    };
  }
  function abrirCalificacion(id) {
    setError('');
    navigate('/historia6/calificar/' + id);
  }
  function publicarCalificacion(evento) {
    evento.preventDefault();
    if (!acuerdoSeleccionado || acuerdoSeleccionado.estado !== 'Entregado' || !acuerdoSeleccionado.confirmoComprador || !acuerdoSeleccionado.confirmoVendedor) {
      setError('Ambas partes deben confirmar la entrega antes de calificar.');
      return;
    }
    if (calificacionActual && !puedeEditar(acuerdoSeleccionado)) {
      setError('Plazo vencido. Ya no puedes editar esta calificación.');
      return;
    }
    if (puntaje < 1 || puntaje > 5) {
      setError('Selecciona un puntaje para publicar tu calificación.');
      return;
    }
    if (comentario.length > 300) {
      setError('El comentario admite hasta 300 caracteres.');
      return;
    }
    const nueva = {
      id: calificacionActual?.id || 'C-' + new Date().getTime(),
      acuerdoId,
      autor: 'yo',
      receptor: acuerdoSeleccionado.otraPersona,
      puntaje,
      comentario: comentario.trim(),
      destacados,
      fecha: calificacionActual?.fecha || new Date().toISOString()
    };
    const nuevasCalificaciones = datos.calificaciones.filter(item => item.id !== nueva.id);
    setDatos({
      ...datos,
      calificaciones: [...nuevasCalificaciones, nueva]
    });
    setError('');
    setMensaje(calificacionActual ? 'Tu calificación se actualizó en el perfil de la contraparte.' : 'Tu calificación se publicó en el perfil de la contraparte.');
  }
  function eliminarCalificacion() {
    const calificacion = datos.calificaciones.find(item => item.id === modal.id);
    const acuerdo = datos.acuerdos.find(item => item.id === calificacion?.acuerdoId);
    if (!calificacion || calificacion.autor !== 'yo' || !puedeEditar(acuerdo)) {
      setMensaje('Solo puedes eliminar tus propias calificaciones dentro del plazo de edición.');
    } else {
      setDatos({
        ...datos,
        calificaciones: datos.calificaciones.filter(item => item.id !== calificacion.id)
      });
      setPuntaje(0);
      setComentario('');
      setDestacados([]);
      setMensaje('Calificación eliminada. La reputación se actualizó.');
    }
    setModal(null);
  }
  function cambiarPestana(valor) {
    navigate('/calificaciones' + (valor === 'recibidas' ? '?tab=recibidas' : ''));
  }
  function restablecerEjemplos() {
    const nuevos = crearDatosEjemplo();
    const inicial = nuevos.calificaciones.find(item => item.autor === 'yo' && item.acuerdoId === acuerdoId);
    setDatos(nuevos);
    setPuntaje(inicial?.puntaje || 0);
    setComentario(inicial?.comentario || '');
    setDestacados(inicial?.destacados || []);
    setError('');
    setModal(null);
    setMensaje('Ejemplos restablecidos.');
  }
  function comentarioRecibido(item) {
    const acuerdo = datos.acuerdos.find(valor => valor.id === item.acuerdoId);
    return <Comentario key={item.id} calificacion={item} persona={personaPorId(item.autor)} papel={item.autor === 'yo' ? 'usuario' : acuerdo.papel} />;
  }
  function estadoVacio(esRecibida) {
    return <div className="p6-tarjeta p6-vacio">
      <h2>{esRecibida ? 'Todavía no has recibido calificaciones' : 'Todavía no has calificado a nadie'}</h2>
      <p>Cuando confirmes una entrega podrás calificar a la otra parte.</p>
      <Link className="p6-boton" to="/historia6/acuerdos">Ver mis acuerdos</Link>
    </div>;
  }
  function mostrarResumen(id) {
    const resumen = resumenPerfil(id);
    return <div className="p6-resumen-fila">
      <strong className="p6-promedio">{resumen.cantidad ? resumen.promedio.toFixed(1) : '—'}</strong>
      <div>
        <Estrellas puntaje={resumen.promedio} />
        <p className="p6-secundario">{resumen.cantidad} calificaciones recibidas</p>
      </div>
      {resumen.confiable && <span className="p6-etiqueta p6-verde">Vendedor/a confiable</span>}
    </div>;
  }
  if (!usuario && !modoEjemplo) return <section className="parte6">
      <div className="p6-tarjeta p6-vacio">
        <h1>Calificaciones y reputación</h1>
        <p>Inicia sesión para ver tu nombre y probar las calificaciones y acuerdos de ejemplo de tu cuenta.</p>
        <div className="p6-acciones p6-centrado">
          <Link className="p6-boton" to="/op5">Iniciar sesión</Link>
          <button className="p6-boton p6-borde" onClick={() => setModoEjemplo(true)}>Ver demostración</button>
        </div>
      </div>
    </section>;
  return <section className="parte6">
      <div className="p6-aviso-cuenta">
        <span>
          <strong>{nombreCompleto}</strong>
           · Calificaciones y acuerdos simulados para probar esta parte.
        </span>
        <Link to="/historia6/perfil/yo">Ver mi perfil público</Link>
      </div>
      <nav className="p6-menu" aria-label="Pantallas de reputación">
        <Link className={vista === 'calificaciones' ? 'p6-activo' : ''} to="/calificaciones">Mis calificaciones</Link>
        <Link className={vista === 'perfil' ? 'p6-activo' : ''} to="/historia6/perfil/yo">Perfil y reputación</Link>
        <Link className={vista === 'acuerdos' || vista === 'calificar' ? 'p6-activo' : ''} to="/historia6/acuerdos">Acuerdos para calificar</Link>
      </nav>
      {/* 6.1: Calificar */}
      {vista === 'calificar' && (!acuerdoSeleccionado ? <div className="p6-tarjeta p6-vacio">
        <h1>Acuerdo no encontrado</h1>
        <Link to="/historia6/acuerdos">Volver a mis acuerdos</Link>
      </div> : acuerdoSeleccionado.estado !== 'Entregado' || !acuerdoSeleccionado.confirmoComprador || !acuerdoSeleccionado.confirmoVendedor ? <div className="p6-tarjeta p6-vacio">
        <h1>{acuerdoSeleccionado.estado === 'Cancelado' ? 'Este acuerdo fue cancelado' : 'La entrega todavía no está confirmada'}</h1>
        <p>Para calificar, ambas partes deben confirmar la entrega.</p>
        <Link className="p6-boton" to="/historia6/acuerdos">Volver a mis acuerdos</Link>
      </div> : <>
      <p className="p6-migas">
          <Link to="/historia6/acuerdos">Mis acuerdos</Link>
           › 
          {acuerdoId}
           › Calificar
        </p>
      <div className="p6-dos-columnas">
          <form className="p6-tarjeta p6-formulario" onSubmit={publicarCalificacion} noValidate>
            <h1>¿Cómo te fue con {personaPorId(acuerdoSeleccionado.otraPersona).nombre.split(' ')[0]}?</h1>
            <p className="p6-subtitulo">Tu calificación es pública y ayuda a que el tablón siga siendo confiable.</p>
            <div className="p6-producto">
              <img src={imagenes[acuerdoSeleccionado.imagen]} alt={acuerdoSeleccionado.titulo} />
              <div>
                <h3>{acuerdoSeleccionado.titulo}</h3>
                <p className="p6-secundario">Acuerdo {acuerdoId} · entregado el {mostrarFecha(acuerdoSeleccionado.fechaEntrega)} · {acuerdoSeleccionado.lugar}</p>
                <div className="p6-producto-precio">
                  <strong>S/ {acuerdoSeleccionado.precio.toFixed(2)}</strong>
                  <span className="p6-secundario">{acuerdoSeleccionado.papel}: {personaPorId(acuerdoSeleccionado.otraPersona).nombre}</span>
                </div>
              </div>
            </div>
            <fieldset className="p6-campo" disabled={Boolean(calificacionActual && !puedeEditar(acuerdoSeleccionado))}>
              <legend>TU PUNTAJE</legend>
              <div className="p6-puntaje-fila">
                <div className="p6-selector-estrellas">{[1, 2, 3, 4, 5].map(numero => <label key={numero}>
                    <input type="radio" name="puntaje" aria-label={`${numero} ${numero === 1 ? 'estrella' : 'estrellas'}`} checked={puntaje === numero} onChange={() => {
                    setPuntaje(numero);
                    setError('');
                  }} />
                    <span className={numero <= puntaje ? 'p6-estrella-llena' : 'p6-estrella-vacia'} aria-hidden="true">★</span>
                  </label>)}</div>
                <div>
                  <strong>{puntaje ? `${puntaje} de 5 — ${nombresPuntaje[puntaje]}` : 'Selecciona tu puntaje'}</strong>
                  <p className="p6-secundario">Califica el trato y el cumplimiento de lo acordado.</p>
                </div>
              </div>
            </fieldset>
            <fieldset className="p6-campo" disabled={Boolean(calificacionActual && !puedeEditar(acuerdoSeleccionado))}>
              <legend>¿QUÉ DESTACARÍAS? (OPCIONAL)</legend>
              <div className="p6-chips">{cualidades.map(cualidad => <button type="button" key={cualidad} aria-pressed={destacados.includes(cualidad)} className={destacados.includes(cualidad) ? 'p6-chip p6-elegido' : 'p6-chip'} onClick={() => setDestacados(destacados.includes(cualidad) ? destacados.filter(valor => valor !== cualidad) : [...destacados, cualidad])}>{cualidad}</button>)}</div>
            </fieldset>
            <label className="p6-label" htmlFor="p6-comentario">COMENTARIO</label>
            <textarea id="p6-comentario" maxLength={300} rows={4} value={comentario} onChange={evento => setComentario(evento.target.value.slice(0, 300))} disabled={Boolean(calificacionActual && !puedeEditar(acuerdoSeleccionado))} placeholder="Cuéntanos cómo fue la entrega…" />
            <p className="p6-secundario">{comentario.length}/300 caracteres. Evita datos personales.</p>
            <div className="p6-aviso p6-amarillo">{puedeEditar(acuerdoSeleccionado) ? <><strong>Puedes editar tu calificación hasta el {mostrarFecha(fechaLimite(acuerdoSeleccionado))}</strong> (7 días después de la entrega). Luego queda fija.</> : calificacionActual ? 'Plazo vencido. Ya no puedes editar ni eliminar esta calificación.' : 'Puedes publicar tu primera calificación, pero como han pasado siete días desde la entrega quedará fija.'}</div>
            {error && <p className="p6-aviso p6-rojo" role="alert">{error}</p>}
            <div className="p6-acciones">
              <Link to="/calificaciones">{calificacionActual && !puedeEditar(acuerdoSeleccionado) ? 'Volver a mis calificaciones' : 'Calificar después'}</Link>
              {(!calificacionActual || puedeEditar(acuerdoSeleccionado)) && <button className="p6-boton" type="submit">{calificacionActual ? 'Guardar cambios' : 'Publicar calificación'}</button>}
            </div>
          </form>
          <aside className="p6-lateral">
            <div className="p6-tarjeta p6-panel">
              <h2 className="p6-label">SELECTOR DE ESTRELLAS · ESTADOS</h2>
              {[0, 3, 5].map(valor => <div className="p6-ejemplo" key={valor}>
                <Estrellas puntaje={valor} />
                <span className="p6-secundario">{valor ? `${valor} de 5 — ${nombresPuntaje[valor]}` : 'Sin puntaje (obligatorio)'}</span>
              </div>)}
              <p className="p6-aviso p6-rojo">Selecciona un puntaje para publicar tu calificación.</p>
            </div>
            {calificacionActual && <div className="p6-tarjeta p6-panel">
              <h2 className="p6-label">CALIFICACIÓN YA PUBLICADA</h2>
              <div className="p6-fila">
                <Estrellas puntaje={calificacionActual.puntaje} />
                <span className="p6-secundario">Publicada el {mostrarFecha(calificacionActual.fecha)}</span>
              </div>
              <p>{calificacionActual.comentario || 'Sin comentario.'}</p>
              <Link className="p6-enlace" to={`/historia6/perfil/${acuerdoSeleccionado.otraPersona}`}>Visible en su perfil</Link>
              {puedeEditar(acuerdoSeleccionado) && <button className="p6-boton p6-borde p6-peligro" type="button" onClick={() => setModal({
              tipo: 'eliminar',
              id: calificacionActual.id
            })}>Eliminar calificación</button>}
            </div>}
            <div className="p6-tarjeta p6-panel">
              <h2 className="p6-label">TU EXPERIENCIA CUENTA</h2>
              <p>El puntaje y el comentario aparecerán en el perfil de la otra persona y actualizarán su reputación.</p>
            </div>
          </aside>
        </div>
    </>)}
      {/* 6.2: Perfil y reputación */}
      {vista === 'perfil' && (!perfil ? <div className="p6-tarjeta p6-vacio">
        <h1>Perfil no encontrado</h1>
        <Link to="/historia6/perfil/yo">Ver mi perfil</Link>
      </div> : <>
      <div className="p6-tarjeta p6-perfil-cabecera">
          <span className="p6-avatar p6-avatar-grande">{perfil.iniciales}</span>
          <div className="p6-crecer">
            <div className="p6-fila">
              <h1>{perfil.nombre}</h1>
              {resumenPerfil(perfil.id).confiable && <span className="p6-etiqueta p6-verde">Vendedor/a confiable</span>}
            </div>
            <p className="p6-subtitulo">{perfil.carrera}{perfil.id === 'yo' && usuario?.ciclo ? ` · ${usuario.ciclo} ciclo` : ''}</p>
          </div>
          {perfil.id !== 'yo' && <button className="p6-enlace p6-peligro" onClick={() => {
          setMotivo('');
          setModal({
            tipo: 'reportar',
            personaId: perfil.id
          });
        }}>Reportar usuario</button>}
        </div>
      <div className="p6-perfil-columnas">
          <aside className="p6-tarjeta p6-panel">
            {mostrarResumen(perfil.id)}
            <div className="p6-distribucion">{[5, 4, 3, 2, 1].map(valor => <div key={valor}>
                <span>{valor} ★</span>
                <progress aria-label={`${valor} estrellas`} max={calificacionesRecibidas(perfil.id).length || 1} value={calificacionesRecibidas(perfil.id).filter(item => item.puntaje === valor).length} />
                <span>{calificacionesRecibidas(perfil.id).filter(item => item.puntaje === valor).length}</span>
              </div>)}</div>
            <div className="p6-metricas">
              <div>
                <strong>{resumenPerfil(perfil.id).cerrados}</strong>
                <p className="p6-secundario">acuerdos cerrados</p>
              </div>
              <div>
                <strong>{resumenPerfil(perfil.id).porcentaje} %</strong>
                <p className="p6-secundario">entregas confirmadas</p>
              </div>
            </div>
            <div className="p6-aviso p6-verde">
              <strong>Vendedor/a confiable:</strong>
               más de 10 acuerdos cerrados con un promedio mayor o igual a 4.5.
            </div>
            <p className="p6-aviso">La reputación se calcula solo con acuerdos entregados y confirmados por ambas partes.</p>
          </aside>
          <div>
            <div className="p6-filtros">
              <h2>Comentarios recibidos</h2>
              <div className="p6-chips">
                <span className="p6-secundario">Filtrar por puntaje</span>
                {['todos', '5', '4', 'bajas'].map(valor => <button key={valor} className={filtro === valor ? 'p6-chip p6-elegido' : 'p6-chip'} aria-pressed={filtro === valor} onClick={() => {
                setFiltro(valor);
                setVerTodas(false);
              }}>{valor === 'todos' ? 'Todos' : valor === 'bajas' ? '3 ★ o menos' : `${valor} ★`} · {calificacionesRecibidas(perfil.id).filter(item => valor === 'todos' || (valor === 'bajas' ? item.puntaje <= 3 : item.puntaje === Number(valor))).length}</button>)}
              </div>
            </div>
            <div className="p6-lista">{calificacionesRecibidas(perfil.id).filter(item => filtro === 'todos' || (filtro === 'bajas' ? item.puntaje <= 3 : item.puntaje === Number(filtro))).slice(0, verTodas ? undefined : 5).map(comentarioRecibido)}</div>
            {calificacionesRecibidas(perfil.id).filter(item => filtro === 'todos' || (filtro === 'bajas' ? item.puntaje <= 3 : item.puntaje === Number(filtro))).length === 0 && <div className="p6-tarjeta p6-vacio">
              <h2>No hay calificaciones para mostrar</h2>
              <p>Prueba otro filtro o vuelve después de una nueva entrega.</p>
            </div>}
            {!verTodas && calificacionesRecibidas(perfil.id).filter(item => filtro === 'todos' || (filtro === 'bajas' ? item.puntaje <= 3 : item.puntaje === Number(filtro))).length > 5 && <button className="p6-ver-mas" onClick={() => setVerTodas(true)}>Ver las calificaciones restantes</button>}
          </div>
        </div>
    </>)}
      {/* 6.3: Mis calificaciones */}
      {vista === 'calificaciones' && <><h1>Mis calificaciones</h1><div className="p6-pestanas">
          <button className={pestana === 'emitidas' ? 'p6-activo' : ''} onClick={() => cambiarPestana('emitidas')}>Emitidas · {emitidas.length}</button>
          <button className={pestana === 'recibidas' ? 'p6-activo' : ''} onClick={() => cambiarPestana('recibidas')}>Recibidas · {recibidas.length}</button>
        </div>
      {pestana === 'recibidas' ? <><div className="p6-tarjeta p6-panel">{mostrarResumen('yo')}</div><div className="p6-lista">{recibidas.map(comentarioRecibido)}</div>{recibidas.length === 0 && estadoVacio(true)}<p className="p6-nota p6-secundario">Las calificaciones recibidas no se pueden editar ni eliminar.</p></> : <div className="p6-dos-columnas">
          <div className="p6-lista">{datos.acuerdos.filter(acuerdo => acuerdo.estado === 'Entregado').slice(0, verTodas ? undefined : 4).map(acuerdo => {
            const calificacion = emitidas.find(item => item.acuerdoId === acuerdo.id);
            const otra = personaPorId(acuerdo.otraPersona);
            return <article className={calificacion ? 'p6-tarjeta p6-emitida' : 'p6-tarjeta p6-emitida p6-pendiente'} key={acuerdo.id}>
              <div className="p6-fila">
                <img className="p6-miniatura" src={imagenes[acuerdo.imagen]} alt="" />
                <div className="p6-crecer">
                  <h3>{acuerdo.titulo}</h3>
                  <p className="p6-secundario">
                    {acuerdo.id}{' · a '}
                    <Link to={`/historia6/perfil/${otra.id}`}>{otra.nombre}</Link>
                    {' · '}
                    {mostrarFecha(calificacion?.fecha || acuerdo.fechaEntrega)}
                  </p>
                </div>
                {calificacion ? <Estrellas puntaje={calificacion.puntaje} /> : <div className="p6-acciones">
                  <span className="p6-etiqueta p6-azul">Pendiente de calificar</span>
                  <button className="p6-boton" onClick={() => abrirCalificacion(acuerdo.id)}>Calificar</button>
                </div>}
              </div>
              {calificacion && <><p>{calificacion.comentario || 'Sin comentario.'}</p><div className="p6-emitida-pie">
                  <span className={puedeEditar(acuerdo) ? 'p6-etiqueta p6-amarillo' : 'p6-etiqueta'}>{puedeEditar(acuerdo) ? `Editable hasta el ${mostrarFecha(fechaLimite(acuerdo))}` : 'Plazo de edición vencido'}</span>
                  {puedeEditar(acuerdo) && <div className="p6-chips">
                    <button className="p6-enlace" onClick={() => abrirCalificacion(acuerdo.id)}>Editar</button>
                    <button className="p6-enlace p6-peligro" onClick={() => setModal({
                      tipo: 'eliminar',
                      id: calificacion.id
                    })}>Eliminar</button>
                  </div>}
                </div></>}
            </article>;
          })}{datos.acuerdos.filter(acuerdo => acuerdo.estado === 'Entregado').length === 0 && estadoVacio(false)}{!verTodas && datos.acuerdos.filter(acuerdo => acuerdo.estado === 'Entregado').length > 4 && <button className="p6-ver-mas" onClick={() => setVerTodas(true)}>Ver más acuerdos y calificaciones</button>}</div>
          <aside className="p6-tarjeta p6-panel">
            <h2 className="p6-label">CALIFICACIONES RECIBIDAS</h2>
            {mostrarResumen('yo')}
            <div className="p6-lista">{recibidas.slice(0, 2).map(comentarioRecibido)}</div>
            <p className="p6-nota p6-secundario">Las calificaciones recibidas no se pueden editar ni eliminar.</p>
            <button className="p6-enlace" onClick={() => cambiarPestana('recibidas')}>Ver todas las recibidas</button>
          </aside>
        </div>}
    </>}
      {vista === 'acuerdos' && <><h1>Acuerdos para calificar</h1><p className="p6-subtitulo">Estos acuerdos son ejemplos asociados a {nombreCompleto}.</p><div className="p6-lista">{datos.acuerdos.map(acuerdo => <article key={acuerdo.id} className="p6-tarjeta p6-acuerdo">
            <div className="p6-crecer">
              <h3>{acuerdo.titulo}</h3>
              <p className="p6-secundario">{acuerdo.id} · con {personaPorId(acuerdo.otraPersona).nombre} · {acuerdo.lugar}</p>
            </div>
            <strong>S/ {acuerdo.precio.toFixed(2)}</strong>
            <span className={acuerdo.estado === 'Entregado' ? 'p6-etiqueta p6-verde' : 'p6-etiqueta'}>{acuerdo.estado}</span>
            <button className="p6-boton p6-borde" onClick={() => abrirCalificacion(acuerdo.id)}>{acuerdo.estado === 'Entregado' ? emitidas.some(item => item.acuerdoId === acuerdo.id) ? 'Ver calificación' : 'Calificar' : 'Ver estado'}</button>
          </article>)}</div><Link className="p6-enlace p6-nota" to="/acuerdos">Ir a los acuerdos del proyecto grupal</Link></>}
      <div className="p6-herramientas">
        <span>Los ejemplos se guardan por separado para cada cuenta.</span>
        <button className="p6-enlace" onClick={() => setModal({
        tipo: 'restablecer'
      })}>Restablecer ejemplos</button>
      </div>
      {mensaje && <div className="p6-notificacion" role="status">
        <span>{mensaje}</span>
        <button onClick={() => setMensaje('')}>Cerrar</button>
      </div>}
      {modal && <div className="p6-fondo-modal">
        <div className="p6-modal" role="dialog" aria-modal="true" aria-labelledby="p6-titulo-modal">
          <h2 id="p6-titulo-modal">{modal.tipo === 'eliminar' ? '¿Eliminar tu calificación?' : modal.tipo === 'reportar' ? 'Reportar usuario' : '¿Restablecer los ejemplos?'}</h2>
          <p>{modal.tipo === 'eliminar' ? 'Dejará de aparecer en el perfil de la contraparte y su reputación se actualizará.' : modal.tipo === 'reportar' ? 'Este reporte se registra solo como parte de la simulación.' : 'Se reemplazarán los cambios de esta cuenta por los datos iniciales de la historia 6. Tu cuenta y las demás partes se conservan.'}</p>
          {modal.tipo === 'reportar' && <><label className="p6-label" htmlFor="p6-motivo">MOTIVO</label><textarea id="p6-motivo" value={motivo} maxLength={500} onChange={evento => setMotivo(evento.target.value)} /></>}
          <div className="p6-acciones">
            <button className="p6-boton p6-borde" onClick={() => setModal(null)}>Cancelar</button>
            {modal.tipo === 'eliminar' ? <button className="p6-boton p6-boton-rojo" onClick={eliminarCalificacion}>Eliminar calificación</button> : modal.tipo === 'restablecer' ? <button className="p6-boton" onClick={restablecerEjemplos}>Restablecer</button> : <button className="p6-boton" disabled={!motivo.trim()} onClick={() => {
            setDatos({
              ...datos,
              reportes: [...datos.reportes, {
                personaId: modal.personaId,
                motivo: motivo.trim()
              }]
            });
            setModal(null);
            setMensaje('Reporte guardado en los datos simulados.');
          }}>Registrar reporte</button>}
          </div>
        </div>
      </div>}
    </section>;
}
export default Parte6;
