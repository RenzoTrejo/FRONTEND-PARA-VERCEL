import "./parte7_1.css";
export default function Punto71({reportesFiltrados=[],filtroEstado,setFiltroEstado,estadosReportes=[],cantidadEstado,periodo,setPeriodo,tipo,setTipo,reportes=[],abrirDetalle}) {
 return <>
  <div className="titulo-fila"><div><h1>Bandeja de reportes</h1><p>{reportes.length} reportes · {cantidadEstado("Nuevos")} nuevos · datos actualizados desde el servidor</p></div>
   <div className="filtros-superiores"><label><select value={periodo} onChange={e=>setPeriodo(e.target.value)}><option>Últimos 30 días</option><option>Últimos 7 días</option><option>Todo el periodo</option></select></label>
   <label className="filtro-tipo"><span>Tipo:</span><select value={tipo} onChange={e=>setTipo(e.target.value)}><option>Todos</option><option>Avisos</option><option>Usuarios</option></select></label></div></div>
  <div className="fila-filtros-orden"><div className="filtros-estados">{estadosReportes.map(e=><button key={e} className={filtroEstado===e?"filtro-activo":"filtro"} onClick={()=>setFiltroEstado(e)}>{e} · {cantidadEstado(e)}</button>)}</div><p className="orden">Ordenado por fecha de registro</p></div>
  <div className="tabla-contenedor"><table><thead><tr><th>CÓDIGO</th><th>ELEMENTO REPORTADO</th><th>MOTIVO</th><th>REPORTANTE</th><th>FECHA</th><th>ESTADO</th><th></th></tr></thead><tbody>
   {reportesFiltrados.map(r=><tr key={r.id}><td className="codigo">{r.codigo}</td><td className="elemento"><strong>{r.elemento}</strong><small>{r.detalle}</small></td><td>{r.motivo}</td><td>{r.reportante}</td><td>{r.fecha}</td><td><span className={`estado estado-${r.estado.toLowerCase().replace(" ","-")}`}>{r.estado}</span></td><td><button className="boton-accion boton-ver" onClick={()=>abrirDetalle(r)}>Ver</button></td></tr>)}
   {!reportesFiltrados.length && <tr><td colSpan="7" className="sin-resultados">No se encontraron reportes.</td></tr>}
  </tbody></table></div><div className="paginacion"><span>Mostrando {reportesFiltrados.length} de {reportes.length} reportes</span></div>
 </>;
}
