import { useState } from "react";
import "./parte7_2.css";
export default function Punto72({reporteSeleccionado:r,setPantalla,onBloquearCuenta,onCambiarEstado,onRetirarAviso}) {
 const [nota,setNota]=useState("");
 const [ocupado,setOcupado]=useState(false);
 const [mensaje,setMensaje]=useState("");
 if(!r) return <section className="detalle-reporte"><p>No hay un reporte seleccionado. Vuelve a la bandeja.</p><button onClick={()=>setPantalla("Reportes")}>Volver</button></section>;
 const vendedor=r.usuarioReportado?.nombre || (r.aviso?.userId ? `Usuario #${r.aviso.userId}` : "No disponible");
 const ejecutar=async(fn)=>{try{setOcupado(true);setMensaje("");await fn();setMensaje("Acción registrada correctamente.");}catch(e){setMensaje(e.message);}finally{setOcupado(false);}};
 const fecha=r.createdAt?new Date(r.createdAt).toLocaleString("es-PE"):"Sin fecha";
 return <section className="detalle-reporte">
  <div className="detalle-migas"><button onClick={()=>setPantalla("Reportes")}>Reportes</button><span>›</span><span>{r.codigo}</span></div>
  <div className="detalle-encabezado"><div className="detalle-titulo-principal"><h1>Reporte {r.codigo}</h1><span className={`estado estado-${(r.estado||"Nuevo").toLowerCase().replace(" ","-")}`}>{r.estado}</span></div><p>Recibido el {fecha}</p></div>
  <div className="detalle-columnas"><div className="detalle-columna-principal">
   <section className="detalle-tarjeta tarjeta-elemento"><h2>Elemento reportado</h2><div className="producto-reportado"><div className="producto-imagen"><span>{r.tipo==="AVISO"?"Aviso":"Usuario"}</span></div><div className="producto-informacion"><h3>{r.elemento || (r.tipo==="AVISO"?`Aviso #${r.avisoId}`:`Usuario #${r.usuarioReportadoId}`)}</h3><p>Tipo de reporte: {r.tipo} · ID del aviso: {r.avisoId ?? "—"}</p><div className="producto-precio-fila"><strong className="producto-precio">{r.aviso?.precio!=null?`S/ ${r.aviso.precio}`:"—"}</strong></div><div className="producto-vendedor-fila"><div><strong>{vendedor}</strong><span>Usuario relacionado con el reporte</span></div></div></div></div>
    <div className="motivo-descripcion"><span className="detalle-etiqueta-superior">MOTIVO Y DESCRIPCIÓN</span><strong>{r.motivo}</strong><p>{r.descripcion || "Sin descripción registrada."}</p></div>
    <div className="reportante-fila"><div><strong>{r.reportante || "Usuario no disponible"}</strong><span>Reportante</span></div></div>
   </section>
   <section className="detalle-tarjeta tarjeta-resolucion"><h2>Resolución</h2><label className="detalle-etiqueta"><span className="detalle-etiqueta-superior">NOTA INTERNA PARA LA BITÁCORA</span><textarea rows="3" value={nota} onChange={e=>setNota(e.target.value)} placeholder="Describe qué verificaste y por qué tomas esta decisión..."/></label>
    {mensaje&&<p role="status">{mensaje}</p>}<div className="resolucion-pie"><p>Las acciones quedan registradas por el administrador.</p><div className="detalle-acciones">
     {r.tipo==="AVISO"&&r.avisoId&&<button className="boton-retirar" disabled={ocupado} onClick={()=>ejecutar(async()=>{await onRetirarAviso(nota||r.motivo);await onCambiarEstado("Resuelto",nota);})}>Retirar aviso</button>}
     {r.usuarioReportadoId&&<button className="boton-bloquear" disabled={ocupado} onClick={onBloquearCuenta}>Bloquear cuenta</button>}
     <button className="boton-descartar" disabled={ocupado} onClick={()=>ejecutar(()=>onCambiarEstado("Descartado",nota))}>Descartar reporte</button>
     <button disabled={ocupado} onClick={()=>ejecutar(()=>onCambiarEstado("En revisión",nota))}>Marcar en revisión</button>
     <button disabled={ocupado} onClick={()=>ejecutar(()=>onCambiarEstado("Resuelto",nota))}>Resolver reporte</button>
    </div></div>
   </section>
  </div><aside className="detalle-columna-lateral">
   <section className="detalle-tarjeta tarjeta-historial"><h2>DATOS DEL REPORTE</h2><p><strong>Código:</strong> {r.codigo}</p><p><strong>Tipo:</strong> {r.tipo}</p><p><strong>Estado:</strong> {r.estado}</p><p><strong>Fecha:</strong> {fecha}</p><p><strong>ID reportante:</strong> {r.reportanteId}</p><p><strong>ID usuario reportado:</strong> {r.usuarioReportadoId ?? "—"}</p><p><strong>ID aviso:</strong> {r.avisoId ?? "—"}</p></section>
   <section className="detalle-tarjeta tarjeta-estados"><h2>ESTADOS DEL REPORTE</h2><div className="estados-leyenda"><span className="mini-estado mini-nuevo">Nuevo</span><span className="mini-estado mini-revision">En revisión</span><span className="mini-estado mini-resuelto">Resuelto</span><span className="mini-estado mini-descartado">Descartado</span></div></section>
  </aside></div>
 </section>;
}
