import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "../servicios/api";
import { useLocation, useNavigate } from "react-router-dom";
import Punto71 from "./parte7_1";
import Punto72 from "./parte7_2";
import Punto73 from "./parte7_3";
import Punto74 from "./parte7_4";
import Punto75 from "./parte7_5";
import "./punto7Compartido.css";

const estadoUI = { RECIBIDO:"Nuevo", EN_REVISION:"En revisión", ATENDIDO:"Resuelto", DESESTIMADO:"Descartado" };
const nombre = (u) => u?.nombre || [u?.nombres,u?.apellidos].filter(Boolean).join(" ") || "No disponible";
const adaptarReporte = (r) => {
  const vendedor = nombre(r.usuarioReportado) !== "No disponible" ? nombre(r.usuarioReportado) : (r.aviso?.userId ? `Usuario #${r.aviso.userId}` : "Usuario no disponible");
  return {
    ...r,
    elemento: r.tipo === "AVISO" ? (r.aviso?.titulo || `Aviso #${r.avisoId}`) : nombre(r.usuarioReportado),
    detalle: r.tipo === "AVISO" ? `Aviso de ${vendedor}` : "Perfil de usuario",
    motivo: r.motivo || "Sin motivo",
    reportante: nombre(r.reportante),
    fecha: r.createdAt ? new Date(r.createdAt).toLocaleDateString("es-PE") : "Sin fecha",
    estado: estadoUI[r.estado] || r.estado || "Nuevo",
  };
};
const adaptarUsuario = (u) => ({
  ...u,
  nombre: nombre(u),
  avisos: u.avisos ?? 0,
  reportes: u.reportes ?? 0,
  estado: u.bloqueado ? "Bloqueada" : (u.reportes > 0 ? "Con reportes" : "Activa"),
  acuerdos: "—",
  reputacion: "—",
});

export default function AdministracionPunto7() {
  const location = useLocation();
  const navigate = useNavigate();
  const [reportes,setReportes] = useState([]);
  const [usuarios,setUsuarios] = useState([]);
  const [reporteSeleccionado,setReporteSeleccionado] = useState(null);
  const [usuarioObjetivo,setUsuarioObjetivo] = useState(null);
  const [cargando,setCargando] = useState(true);
  const [error,setError] = useState("");
  const [filtroEstado,setFiltroEstado] = useState("Todos");
  const [periodo,setPeriodo] = useState("Últimos 30 días");
  const [tipo,setTipo] = useState("Todos");
  const [carreraUsuario,setCarreraUsuario] = useState("Todas las carreras");
  const [reputacionUsuario,setReputacionUsuario] = useState("Cualquier reputación");
  const [filtroUsuarios,setFiltroUsuarios] = useState("Todos");
  const [menuUsuario,setMenuUsuario] = useState(null);
  const [modalBloqueoAbierto,setModalBloqueoAbierto] = useState(false);

  const cargarReportes = useCallback(async () => {
    const r = await api("/moderacion/reportes?limite=50");
    const items = r.data?.items || [];
    const adaptados = items.map(adaptarReporte);
    setReportes(adaptados);
    setReporteSeleccionado(actual => actual ? (adaptados.find(x => x.id === actual.id) || actual) : (adaptados[0] || null));
  }, []);
  const cargarUsuarios = useCallback(async () => {
    const r = await api("/moderacion/usuarios?limite=50");
    setUsuarios((r.data?.items || []).map(adaptarUsuario));
  }, []);
  const refrescar = useCallback(async () => {
    setCargando(true); setError("");
    try { await Promise.all([cargarReportes(),cargarUsuarios()]); }
    catch(e) { setError(e.message || "No se pudieron cargar los datos."); }
    finally { setCargando(false); }
  },[cargarReportes,cargarUsuarios]);
  useEffect(() => { refrescar(); },[refrescar]);

  const pantalla = location.pathname.endsWith("/usuarios") ? "Usuarios"
    : location.pathname.endsWith("/detalle") ? "Detalle"
    : location.pathname.endsWith("/tablero-metricas") ? "Metricas"
    : location.pathname.endsWith("/moderacion") ? "Moderacion" : "Reportes";

  const estadosReportes = ["Todos","Nuevos","En revisión","Resueltos","Descartados"];
  const cantidadEstado = (e) => {
    const map={Nuevos:"Nuevo",Resueltos:"Resuelto",Descartados:"Descartado"};
    return e==="Todos" ? reportes.length : reportes.filter(r=>r.estado===(map[e]||e)).length;
  };
  const reportesFiltrados = useMemo(() => reportes.filter(r => {
    const map={Nuevos:"Nuevo",Resueltos:"Resuelto",Descartados:"Descartado"};
    const estadoOK=filtroEstado==="Todos" || r.estado===(map[filtroEstado]||filtroEstado);
    const tipoOK=tipo==="Todos" || (tipo==="Avisos" ? r.tipo==="AVISO" : r.tipo==="USUARIO");
    const dias=periodo==="Últimos 7 días"?7:periodo==="Últimos 30 días"?30:null;
    const fecha=r.createdAt ? new Date(r.createdAt) : null;
    const periodoOK=!dias || !fecha || (Date.now()-fecha.getTime()<=dias*86400000);
    return estadoOK && tipoOK && periodoOK;
  }),[reportes,filtroEstado,tipo,periodo]);

  const usuariosFiltrados = useMemo(() => usuarios.filter(u => {
    const carreraOK=carreraUsuario==="Todas las carreras" || u.carrera===carreraUsuario;
    const estadoOK=filtroUsuarios==="Todos" ||
      (filtroUsuarios==="Activos" && u.estado==="Activa") ||
      (filtroUsuarios==="Con reportes" && u.estado==="Con reportes") ||
      (filtroUsuarios==="Bloqueados" && u.estado==="Bloqueada");
    return carreraOK && estadoOK && reputacionUsuario==="Cualquier reputación";
  }),[usuarios,carreraUsuario,filtroUsuarios,reputacionUsuario]);

  const abrirDetalle = (r) => { setReporteSeleccionado(r); navigate("/reportes/detalle"); };
  const cambiarEstado = async (estado,resolucion) => {
    if (!reporteSeleccionado?.id) return;
    const backendEstado={ "En revisión":"EN_REVISION", "Resuelto":"ATENDIDO", "Descartado":"DESESTIMADO", "Nuevo":"RECIBIDO" }[estado];
    await api(`/moderacion/reportes/${reporteSeleccionado.id}`,{method:"PATCH",body:{estado:backendEstado,resolucion}});
    await cargarReportes();
  };
  const retirarAviso = async (motivo) => {
    if (!reporteSeleccionado?.avisoId) throw new Error("Este reporte no está asociado a un aviso.");
    await api(`/moderacion/avisos/${reporteSeleccionado.avisoId}/retirar`,{method:"POST",body:{motivo}});
    await cargarReportes();
  };
  const bloquearUsuario = async (u,motivo) => {
    const id=u?.usuarioReportadoId || u?.id || reporteSeleccionado?.usuarioReportadoId;
    if (!id) throw new Error("No se encontró el usuario que se desea bloquear.");
    await api(`/moderacion/usuarios/${id}/bloquear`,{method:"POST",body:{motivo}});
    await cargarUsuarios();
    setModalBloqueoAbierto(false);
  };
  const desbloquearUsuario = async (u) => {
    await api(`/moderacion/usuarios/${u.id}/desbloquear`,{method:"POST",body:{motivo:"Desbloqueo administrativo"}});
    await cargarUsuarios();
  };
  const abrirBloqueo = (u) => { setUsuarioObjetivo(u || reporteSeleccionado); setModalBloqueoAbierto(true); };

  return <div className="punto7-contenido">
    {error && <p className="mensaje-error" role="alert">{error} <button onClick={refrescar}>Reintentar</button></p>}
    {cargando && <p>Cargando información del servidor...</p>}
    {pantalla==="Reportes" && <Punto71 reportesFiltrados={reportesFiltrados} filtroEstado={filtroEstado} setFiltroEstado={setFiltroEstado} estadosReportes={estadosReportes} cantidadEstado={cantidadEstado} periodo={periodo} setPeriodo={setPeriodo} tipo={tipo} setTipo={setTipo} reportes={reportes} abrirDetalle={abrirDetalle}/>}
    {pantalla==="Detalle" && <Punto72 reporteSeleccionado={reporteSeleccionado} setPantalla={p=>navigate(p==="Reportes"?"/reportes":"/usuarios")} onBloquearCuenta={()=>abrirBloqueo(reporteSeleccionado)} onCambiarEstado={cambiarEstado} onRetirarAviso={retirarAviso}/>}
    {pantalla==="Usuarios" && <Punto73 carreraUsuario={carreraUsuario} setCarreraUsuario={setCarreraUsuario} reputacionUsuario={reputacionUsuario} setReputacionUsuario={setReputacionUsuario} filtroUsuarios={filtroUsuarios} setFiltroUsuarios={setFiltroUsuarios} usuariosFiltrados={usuariosFiltrados} menuUsuario={menuUsuario} setMenuUsuario={setMenuUsuario} abrirDetalleUsuario={(u)=>window.alert(`${u.nombre}\n${u.correo}\nReportes: ${u.reportes}\nAvisos: ${u.avisos}`)} onBloquear={abrirBloqueo} onDesbloquear={desbloquearUsuario}/>}
    {pantalla==="Metricas" && <Punto74/>}
    {pantalla==="Moderacion" && <Punto75 usuarios={usuarios} onReporteCreado={cargarReportes} onBloquear={bloquearUsuario}/>}
    {modalBloqueoAbierto && <Punto75 modoModal usuarioObjetivo={usuarioObjetivo} onCerrar={()=>setModalBloqueoAbierto(false)} onBloquear={bloquearUsuario}/>}
  </div>;
}
