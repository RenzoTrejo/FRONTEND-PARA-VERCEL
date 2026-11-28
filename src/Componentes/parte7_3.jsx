import "./parte7_3.css";
export default function Punto73({carreraUsuario,setCarreraUsuario,filtroUsuarios,setFiltroUsuarios,usuariosFiltrados=[],menuUsuario,setMenuUsuario,abrirDetalleUsuario,onBloquear,onDesbloquear}) {
 const carreras=[...new Set(usuariosFiltrados.map(u=>u.carrera).filter(Boolean))];
 return <section className="usuarios-pantalla">
  <div className="usuarios-encabezado"><div><h1>Usuarios</h1><p>{usuariosFiltrados.length} usuarios coinciden con los filtros · información del servidor</p></div>
   <div className="usuarios-selectores"><select value={carreraUsuario} onChange={e=>setCarreraUsuario(e.target.value)}><option>Todas las carreras</option>{carreras.map(c=><option key={c}>{c}</option>)}</select></div></div>
  <div className="usuarios-filtros">{["Todos","Activos","Con reportes","Bloqueados"].map(x=><button key={x} className={filtroUsuarios===x?"usuario-filtro-activo":""} onClick={()=>setFiltroUsuarios(x)}>{x}</button>)}</div>
  <div className="usuarios-tabla-contenedor"><table className="usuarios-tabla"><thead><tr><th>USUARIO</th><th>CORREO</th><th>CARRERA</th><th>AVISOS</th><th>REPORTES</th><th>ESTADO</th><th></th></tr></thead><tbody>
   {usuariosFiltrados.map(u=><tr key={u.id}><td><strong>{u.nombre}</strong></td><td>{u.correo}</td><td>{u.carrera||"—"}</td><td>{u.avisos}</td><td>{u.reportes}</td><td><span className={`usuario-estado ${u.estado==="Bloqueada"?"usuario-bloqueado":u.estado==="Con reportes"?"usuario-reportado":"usuario-activo"}`}>{u.estado}</span></td><td><div className="usuario-acciones-contenedor"><button className="usuario-accion" onClick={()=>setMenuUsuario(menuUsuario===u.id?null:u.id)}>Acciones</button>{menuUsuario===u.id&&<div className="usuario-menu-acciones"><button onClick={()=>{abrirDetalleUsuario(u,"perfil");setMenuUsuario(null)}}>Ver perfil</button>{u.bloqueado?<button onClick={()=>{onDesbloquear(u);setMenuUsuario(null)}}>Desbloquear cuenta</button>:<button className="accion-peligrosa" onClick={()=>{onBloquear(u);setMenuUsuario(null)}}>Bloquear cuenta</button>}</div>}</div></td></tr>)}
   {!usuariosFiltrados.length&&<tr><td colSpan="7" className="usuarios-sin-resultados">No se encontraron usuarios.</td></tr>}
  </tbody></table></div>
 </section>;
}
