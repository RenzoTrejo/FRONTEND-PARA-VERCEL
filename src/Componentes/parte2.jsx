import React, { useState, useEffect, useRef } from "react";
import "./Diseño2.css";

import calculoImg from "../assets/calculoestive.jpg";
import calculadoraImg from "../assets/calculadoraxd.png";
import escuadraImg from "../assets/escuadraxd.png";
import apuntesImg from "../assets/apuntexd.png";
import mandilImg from "../assets/mandilxd.png";
import fisicaImg from "../assets/fisicaxd.png";
import hojasinternas from "../assets/librocalculo.png";

// La URL del backend viene de VITE_API_URL (local o la de Vercel)
const API = import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";
const SERVER = API.replace(/\/api\/v1\/?$/, "");
// Las fotos pueden ser rutas del backend (/uploads/...) o URLs completas (Vercel Blob)
const urlFoto = (url) => (/^https?:\/\//.test(url) ? url : `${SERVER}${url}`);

const PUBLICACIONES_DEMO = [
  {
    id: "demo-1",
    titulo: "Cálculo de una variable — Stewart, 8.ª ed.",
    detalle: "Libros de texto • Cálculo I • Muy buen estado",
    precio: "S/ 95.00",
    estado: "Publicado",
    ofertas: "4 ofertas",
    fecha: "18/08/2026",
    imagen: calculoImg,
  },
  {
    id: "demo-2",
    titulo: "Calculadora científica ClassWiz fx-991",
    detalle: "Calculadoras • Física II • Como nuevo",
    precio: "S/ 120.00",
    estado: "Publicado",
    ofertas: "3 ofertas",
    fecha: "22/08/2026",
    imagen: calculadoraImg,
  },
  {
    id: "demo-3",
    titulo: "Juego de escuadras y escalímetro Faber",
    detalle: "Instrumentos de dibujo • Dibujo Técnico • Buen estado",
    precio: "S/ 38.00",
    estado: "Pausado",
    ofertas: "2 ofertas",
    fecha: "10/08/2026",
    imagen: escuadraImg,
  },
  {
    id: "demo-4",
    titulo: "Apuntes de Contabilidad General — 2 ciclos",
    detalle: "Apuntes y guías • Contabilidad General • Con marcas de uso",
    precio: "S/ 25.00",
    estado: "Publicado",
    ofertas: "Sin ofertas",
    fecha: "29/08/2026",
    imagen: apuntesImg,
  },
  {
    id: "demo-5",
    titulo: "Mandil de laboratorio talla M",
    detalle: "Uniformes y mandiles • Química General • Buen estado",
    precio: "S/ 45.00",
    estado: "Borrador",
    ofertas: "—",
    fecha: "Sin publicar",
    imagen: mandilImg,
  },
  {
    id: "demo-6",
    titulo: "Física para ciencias e ingeniería — Serway, tomo I",
    detalle: "Libros de texto • Física II • Buen estado",
    precio: "S/ 110.00",
    estado: "Vendido",
    ofertas: "Cerrado con 1",
    fecha: "05/08/2026",
    imagen: fisicaImg,
  },
];

const FILTROS = [
  ["Todos", null],
  ["Publicados", "Publicado"],
  ["Pausados", "Pausado"],
  ["Borradores", "Borrador"],
  ["Vendidos", "Vendido"],
];

const CONDICIONES = ["Como nuevo", "Muy buen estado", "Buen estado", "Con marcas de uso"];

function formatearAvisoAPI(a) {
  const principal = a.photos?.find((p) => p.esPrincipal) || a.photos?.[0];
  const partesDetalle = [
    a.category?.nombre,
    a.course?.nombre,
    a.estadoProducto,
  ].filter(Boolean);

  return {
    ...a,
    detalle: partesDetalle.join(" • ") || "Sin categoría",
    precioTexto: `S/ ${Number(a.precio || 0).toFixed(2)}`,
    ofertasTexto:
      a.estado === "Borrador"
        ? "—"
        : a.estado === "Vendido"
          ? "Cerrado"
          : "Sin ofertas",
    fechaTexto: a.publicadoEn
      ? new Date(a.publicadoEn).toLocaleDateString("es-PE")
      : "Sin publicar",
    imagenUrl: principal ? urlFoto(principal.url) : null,
  };
}

/* PARTE 2.1 • MIS PUBLICACIONES (CON DATOS) */

function MisPublicaciones({ avisos, cargando, onNuevo, onFotos, onModales, onVacio }) {
  const [filtro, setFiltro] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [menuAbierto, setMenuAbierto] = useState(null);

  const lista = avisos.length > 0 ? avisos : PUBLICACIONES_DEMO;
  const esDemo = avisos.length === 0;

  const conteo = (estado) => lista.filter((p) => !estado || p.estado === estado).length;
  const visibles = lista.filter(
    (p) =>
      (!filtro || p.estado === filtro) &&
      (p.titulo || "").toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="publicaciones-contenedor">
      <div className="publicaciones-top">
        <div>
          <h1>Mis publicaciones</h1>
          <p>
            {lista.length} avisos {esDemo ? "(datos de ejemplo — crea uno para ver BD real)" : "• conectados a PostgreSQL"}
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button className="como-funciona" onClick={onVacio}>Ver estado vacío (2.2)</button>
          <button className="nuevo-aviso" onClick={onNuevo}>Nuevo aviso</button>
        </div>
      </div>

      <div className="publicaciones-filtros">
        <div className="filtros-grupo">
          {FILTROS.map(([nombre, estado]) => (
            <button
              key={nombre}
              className={`filtro ${filtro === estado ? "filtro-activo" : ""}`}
              onClick={() => setFiltro(estado)}
            >
              {nombre} • {conteo(estado)}
            </button>
          ))}
        </div>
        <input
          className="buscar-aviso"
          type="text"
          placeholder="Buscar en mis avisos..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {cargando ? (
        <p className="ayuda">Cargando publicaciones...</p>
      ) : (
        <div className="publicaciones-tabla">
          <div className="publicaciones-cabecera">
            <span>FOTO</span><span>AVISO</span><span>PRECIO</span><span>ESTADO</span>
            <span>OFERTAS</span><span>PUBLICADO</span><span></span>
          </div>

          {visibles.map((pub, i) => {
            const clase = (pub.estado || "borrador").toLowerCase();
            const precio = pub.precioTexto || pub.precio;
            const ofertas = pub.ofertasTexto || pub.ofertas;
            const fecha = pub.fechaTexto || pub.fecha;
            const img = pub.imagenUrl || pub.imagen;
            const conOfertas = /^\d/.test(ofertas);

            return (
              <div className={`publicacion-fila fila-${clase}`} key={pub.id || pub.titulo}>
                <div className="foto-placeholder">
                  {img ? (
                    <img
                      src={img}
                      alt={pub.titulo}
                      style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "4px" }}
                    />
                  ) : (
                    "sin foto"
                  )}
                </div>
                <div className="publicacion-info">
                  <strong>{pub.titulo}</strong>
                  <span>{pub.detalle}</span>
                </div>
                <strong className="publicacion-precio">{precio}</strong>
                <span className={`estado estado-${clase}`}>{pub.estado}</span>
                <span className={`publicacion-ofertas ${conOfertas ? "ofertas-activas" : ""}`}>{ofertas}</span>
                <span className="publicacion-fecha">{fecha}</span>

                <div className="acciones-wrap">
                  <button
                    className="acciones-aviso"
                    onClick={() => setMenuAbierto(menuAbierto === i ? null : i)}
                  >
                    Acciones ▾
                  </button>
                  {menuAbierto === i && (
                    <div className="menu-acciones">
                      <button onClick={() => { setMenuAbierto(null); onNuevo(); }}>Editar aviso</button>
                      <button onClick={() => { setMenuAbierto(null); onFotos(pub); }}>Editar fotografías</button>
                      <button onClick={() => { setMenuAbierto(null); onModales(pub); }}>Cambiar estado</button>
                      <button className="menu-peligro" onClick={() => { setMenuAbierto(null); onModales(pub); }}>
                        Eliminar aviso
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="tabla-pie">
        <span>Mostrando {visibles.length} de {lista.length} avisos</span>
        <div className="paginacion-p2">
          <button>‹</button>
          <button className="pagina-seleccionada">1</button>
          <button>›</button>
        </div>
      </div>
    </div>
  );
}

/* PARTE 2.2 • MIS PUBLICACIONES (SIN DATOS) */

function PublicacionesVacio({ onNuevo, onVolverData }) {
  return (
    <div className="publicaciones-contenedor">
      <div className="publicaciones-top">
        <div>
          <h1>Mis publicaciones</h1>
          <p>Ningún aviso todavía</p>
        </div>
        <button className="nuevo-aviso" onClick={onNuevo}>Nuevo aviso</button>
      </div>

      <div className="publicaciones-filtros">
        <div className="filtros-grupo">
          {FILTROS.map(([nombre], i) => (
            <button key={nombre} className={`filtro ${i === 0 ? "filtro-activo" : "filtro-inactivo"}`}>
              {nombre} • 0
            </button>
          ))}
        </div>
      </div>

      <div className="publicaciones-vacio">
        <div className="icono-publicacion-vacia"></div>
        <h2>Todavía no publicas nada</h2>
        <p>
          Ese libro del ciclo pasado le puede servir a alguien esta semana. Publicar un aviso toma menos de tres
          minutos.
        </p>
        <button className="crear-primer-aviso" onClick={onNuevo}>Crear mi primer aviso</button>
        <button className="como-funciona" onClick={onVolverData} style={{ marginTop: "12px" }}>
          Volver al listado de avisos
        </button>
      </div>
    </div>
  );
}

/* PARTE 2.3 & 2.4 • NUEVO AVISO / ERRORES DE VALIDACIÓN */

function NuevoAviso({
  erroresIniciales = false,
  categorias,
  cursos,
  onVolver,
  onCreado,
  onAlternarErrores,
}) {
  const [titulo, setTitulo] = useState(
    erroresIniciales ? "Libro" : "Cálculo de una variable — Stewart, 8.ª ed."
  );
  const [descripcion, setDescripcion] = useState(
    erroresIniciales
      ? "Está en buen estado, casi no lo usé."
      : "Usado un ciclo en Cálculo I. Tapa firme, sin hojas sueltas, algunas anotaciones a lápiz en los capítulos 3 y 4."
  );
  const [categoryId, setCategoryId] = useState(erroresIniciales ? "" : (categorias[0]?.id || 1));
  const [courseId, setCourseId] = useState(cursos[0]?.id || 1);
  const [condicion, setCondicion] = useState(erroresIniciales ? "Buen estado" : "Muy buen estado");
  const [precio, setPrecio] = useState("95.00");
  const [acepta, setAcepta] = useState(true);
  const [montoMinimo, setMontoMinimo] = useState(erroresIniciales ? "120.00" : "70.00");
  const [errores, setErrores] = useState(
    erroresIniciales
      ? {
        titulo: "El título debe tener al menos 15 caracteres.",
        categoryId: "Este campo es obligatorio.",
        montoMinimo: "El mínimo no puede ser mayor que el precio pedido.",
      }
      : {}
  );
  const [guardando, setGuardando] = useState(false);

  const hayErrores = Object.keys(errores).length > 0;
  const cursoNombre = cursos.find((c) => String(c.id) === String(courseId))?.nombre || "Cálculo I";

  const enviar = async (publicar) => {
    setGuardando(true);
    try {
      const resp = await fetch(`${API}/listings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: 1,
          titulo,
          descripcion,
          estadoProducto: condicion,
          precio: Number(precio) || 0,
          aceptaOfertas: acepta,
          montoMinimo: acepta ? Number(montoMinimo) || 0 : null,
          categoryId: categoryId ? Number(categoryId) : null,
          courseId: courseId ? Number(courseId) : null,
          publicar,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setErrores(data.errores || { general: data.msg || "No se pudo guardar" });
        setGuardando(false);
        return;
      }
      setErrores({});
      onCreado(data);
    } catch {
      setErrores({ general: "No se pudo conectar con el servidor (puerto 3000)." });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="publicaciones-contenedor">
      <div className="migas">
        <button onClick={onVolver}>Mis publicaciones</button> › Nuevo aviso
      </div>
      <h1 className="titulo-pantalla">Nuevo aviso</h1>

      {hayErrores && (
        <div className="alerta-error">
          <strong>No pudimos publicar el aviso.</strong>{" "}
          {errores.general || "Revisa los campos marcados en rojo antes de continuar."}
        </div>
      )}

      <div className="na-grid">
        <div className="na-col">
          <section className="na-card">
            <h2>1 • Producto</h2>
            <label className="etiqueta">TÍTULO DEL AVISO</label>
            <input
              className={`campo ${errores.titulo ? "campo-error" : ""}`}
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
            {errores.titulo ? (
              <p className="msg-error">{errores.titulo}</p>
            ) : (
              <p className="ayuda">Incluye autor y edición: {titulo.length}/80 caracteres.</p>
            )}

            <label className="etiqueta">DESCRIPCIÓN</label>
            <textarea
              className="campo campo-area"
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />

            <div className="fila-2">
              <div>
                <label className="etiqueta">CATEGORÍA</label>
                <select
                  className={`campo ${errores.categoryId ? "campo-error" : ""}`}
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                >
                  <option value="">Selecciona</option>
                  {categorias.map((c) => (
                    <option key={c.id} value={c.id}>{c.nombre}</option>
                  ))}
                </select>
                {errores.categoryId && <p className="msg-error">{errores.categoryId}</p>}
              </div>
              <div>
                <label className="etiqueta">CURSO ASOCIADO</label>
                <select
                  className="campo"
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                >
                  {cursos.map((c) => (
                    <option key={c.id} value={c.id}>{c.nombre}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="na-card">
            <h2>2 • Condición</h2>
            <label className="etiqueta">ESTADO DEL PRODUCTO</label>
            <div className="chips">
              {CONDICIONES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`filtro ${condicion === c ? "filtro-activo" : ""}`}
                  onClick={() => setCondicion(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <p className="ayuda">Sé honesto: la calificación después del acuerdo depende de esto.</p>
          </section>
        </div>

        <div className="na-col">
          <section className="na-card">
            <h2>3 • Precio</h2>
            <label className="etiqueta">PRECIO PEDIDO (S/)</label>
            <input
              type="number"
              step="0.01"
              className="campo campo-precio"
              value={precio}
              onChange={(e) => setPrecio(e.target.value)}
            />
            <p className="ayuda">Rango sugerido para este título: S/ 80 – S/ 110.</p>

            <label className="switch-fila">
              <span className={`switch ${acepta ? "switch-on" : ""}`} onClick={() => setAcepta(!acepta)}>
                <i />
              </span>
              Acepto ofertas por un monto menor
            </label>

            {acepta && (
              <>
                <label className="etiqueta">MONTO MÍNIMO QUE ACEPTARÁS (S/)</label>
                <input
                  type="number"
                  step="0.01"
                  className={`campo campo-corto campo-precio ${errores.montoMinimo ? "campo-error" : ""}`}
                  value={montoMinimo}
                  onChange={(e) => setMontoMinimo(e.target.value)}
                />
                {errores.montoMinimo && <p className="msg-error">{errores.montoMinimo}</p>}
              </>
            )}
          </section>

          <section className="na-card">
            <h2>4 • Fotografías</h2>
            <div className="miniaturas">
              <div className="foto-ph foto-principal" style={{ overflow: "hidden" }}>
                <img src={calculoImg} alt="Principal" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <span className="tag-principal">Principal</span>
              </div>
              <div className="foto-ph" />
              <div className="foto-ph" />
              <div className="foto-agregar"><b>+</b>Tras guardar</div>
            </div>
            <p className="ayuda">Al guardar o publicar podrás subir hasta 6 fotografías reales.</p>
          </section>
        </div>

        <div className="na-col">
          {hayErrores && (
            <section className="na-card">
              <span className="etiqueta">CAMPOS POR CORREGIR</span>
              <ul className="lista-errores">
                {Object.values(errores).map((msg, i) => (
                  <li key={i}>{msg}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="na-card">
            <span className="etiqueta">VISTA PREVIA DE LA TARJETA</span>
            <div className="tarjeta-previa">
              <div className="tarjeta-foto" style={{ height: "160px", overflow: "hidden", backgroundColor: "#F7F2EC" }}>
                <img src={calculoImg} alt="Vista previa" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div className={`tarjeta-cuerpo ${hayErrores ? "tarjeta-muda" : ""}`}>
                <strong>{titulo || "Sin título"}</strong>
                <b className="tarjeta-precio">S/ {Number(precio || 0).toFixed(2)}</b>
                <div className="chips">
                  <span className="chip-suave">{condicion}</span>
                  <span className="chip-gris">{cursoNombre}</span>
                </div>
              </div>
            </div>
          </section>

          <section className="na-card na-acciones">
            <button
              className="nuevo-aviso btn-ancho"
              disabled={guardando}
              onClick={() => enviar(true)}
            >
              {guardando ? "Guardando..." : "Publicar"}
            </button>
            <button
              className="btn-secundario btn-ancho"
              disabled={guardando}
              onClick={() => enviar(false)}
            >
              Guardar borrador
            </button>

            <button
              className="como-funciona"
              onClick={onAlternarErrores}
              style={{ display: "block", margin: "8px auto" }}
            >
              {erroresIniciales ? "Ver vista sin errores (2.3)" : "Simular errores de validación (2.4)"}
            </button>

            <button className="como-funciona" onClick={onVolver}>Cancelar</button>
          </section>
        </div>
      </div>
    </div>
  );
}

/* PARTE 2.5 • CARGA Y GESTIÓN DE FOTOGRAFÍAS */

function CargaFotos({ aviso, onVolver }) {
  const inputRef = useRef(null);
  const [fotos, setFotos] = useState(aviso?.photos || []);
  const [mensaje, setMensaje] = useState(null);
  const [subiendo, setSubiendo] = useState(false);

  const esReal = aviso && typeof aviso.id === "number";

  const subirArchivos = async (files) => {
    if (!files?.length) return;
    if (!esReal) {
      setMensaje({ tipo: "error", texto: "Crea o selecciona un aviso guardado en PostgreSQL para subir fotos." });
      return;
    }

    const formData = new FormData();
    Array.from(files).forEach((f) => formData.append("fotos", f));

    setSubiendo(true);
    try {
      const resp = await fetch(`${API}/listings/${aviso.id}/photos`, {
        method: "POST",
        body: formData,
      });
      const data = await resp.json();
      if (!resp.ok) {
        setMensaje({ tipo: "error", texto: data.msg || "No se pudieron subir las fotos." });
      } else {
        setFotos((prev) => [...prev, ...data]);
        setMensaje({ tipo: "exito", texto: `Se subieron ${data.length} fotografía(s).` });
      }
    } catch {
      setMensaje({ tipo: "error", texto: "Error de conexión al subir las imágenes." });
    } finally {
      setSubiendo(false);
    }
  };

  const eliminarFoto = async (photoId) => {
    await fetch(`${API}/listings/photos/${photoId}`, { method: "DELETE" });
    setFotos((prev) => prev.filter((f) => f.id !== photoId));
    setMensaje({ tipo: "aviso", texto: "Fotografía eliminada." });
  };

  const hacerPrincipal = async (photoId) => {
    await fetch(`${API}/listings/${aviso.id}/photos/${photoId}/principal`, { method: "PATCH" });
    setFotos((prev) => prev.map((f) => ({ ...f, esPrincipal: f.id === photoId })));
    setMensaje({ tipo: "exito", texto: "Portada actualizada." });
  };

  return (
    <div className="publicaciones-contenedor">
      <div className="migas">
        <button onClick={onVolver}>Mis publicaciones</button> › {aviso?.titulo || "Aviso"} › Fotografías
      </div>
      <h1 className="titulo-pantalla">Fotografías del aviso</h1>
      <p className="subtitulo">Máximo 6 imágenes, JPG o PNG de hasta 5 MB cada una. La primera será la portada.</p>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png"
        multiple
        style={{ display: "none" }}
        onChange={(e) => subirArchivos(e.target.files)}
      />

      <div className="fo-grid">
        <div className="na-card">
          <div
            className="dropzone"
            style={{ cursor: "pointer" }}
            onClick={() => inputRef.current?.click()}
          >
            <div className="dz-icono">↑</div>
            <strong>{subiendo ? "Subiendo fotografías..." : "Haz clic para seleccionar fotografías"}</strong>
            <span>JPG o PNG de hasta <u>5 MB</u></span>
          </div>

          <div className="fo-cabecera">
            <span className="etiqueta">{fotos.length} DE 6 FOTOGRAFÍAS</span>
            <span className="ayuda">{esReal ? `Aviso #${aviso.id}` : "Vista previa"}</span>
          </div>

          <div className="fo-miniaturas">
            {fotos.length > 0 ? (
              fotos.map((f) => (
                <div
                  key={f.id}
                  className={`foto-ph fo-foto ${f.esPrincipal ? "foto-principal" : ""}`}
                  style={{ overflow: "hidden" }}
                >
                  <img
                    src={urlFoto(f.url)}
                    alt="Foto aviso"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  {f.esPrincipal && <span className="tag-principal">Principal</span>}
                  <button className="fo-x" onClick={() => eliminarFoto(f.id)}>✕</button>
                  {!f.esPrincipal && (
                    <button className="fo-hacer" onClick={() => hacerPrincipal(f.id)}>
                      Hacer principal
                    </button>
                  )}
                </div>
              ))
            ) : (
              <>
                <div className="foto-ph fo-foto foto-principal" style={{ overflow: "hidden" }}>
                  <img src={calculoImg} alt="Demo" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span className="tag-principal">Principal</span>
                </div>
                <div className="foto-ph fo-foto" style={{ overflow: "hidden" }}>
                  <img src={hojasinternas} alt="Demo 2" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              </>
            )}

            {fotos.length < 6 && (
              <div
                className="foto-agregar fo-agregar"
                style={{ cursor: "pointer" }}
                onClick={() => inputRef.current?.click()}
              >
                <b>+</b>Agregar
              </div>
            )}
          </div>

          <div className="fo-pie">
            <button className="como-funciona" onClick={onVolver}>Cancelar</button>
            <button className="nuevo-aviso" onClick={onVolver}>Listo</button>
          </div>
        </div>

        <div className="na-col">
          <section className="na-card">
            <span className="etiqueta">NOTIFICACIONES DE RESULTADO</span>
            {mensaje ? (
              <div className={`notif notif-${mensaje.tipo}`}>{mensaje.texto}</div>
            ) : (
              <div className="notif notif-exito">
                Selecciona imágenes desde tu computadora para guardarlas en la carpeta <b>uploads/</b> del backend.
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

/* PARTE 2.6 • MODALES (CAMBIO DE ESTADO Y ELIMINAR) */

function ModalesAviso({ aviso, onVolver }) {
  const [opcion, setOpcion] = useState("Pausado");
  const [texto, setTexto] = useState("");
  const [feedback, setFeedback] = useState(null);

  const esReal = aviso && typeof aviso.id === "number";
  const opciones = [
    ["Pausado", "Pausar temporalmente"],
    ["Publicado", "Reactivar y volver a publicar"],
    ["Vendido", "Marcar como vendido"],
  ];

  const cambiarEstado = async () => {
    if (!esReal) {
      setFeedback("Aviso de demostración: crea uno real para cambiar su estado en PostgreSQL.");
      return;
    }
    await fetch(`${API}/listings/${aviso.id}/estado`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado: opcion }),
    });
    onVolver();
  };

  const eliminarAviso = async () => {
    if (!esReal) {
      setFeedback("Aviso de demostración: crea uno real para eliminarlo de PostgreSQL.");
      return;
    }
    await fetch(`${API}/listings/${aviso.id}`, { method: "DELETE" });
    onVolver();
  };

  return (
    <div className="md-pagina">
      <div>
        <span className="etiqueta">CAMBIO DE ESTADO DEL AVISO • ROL USUARIO</span>
        <div className="scrim">
          <div className="modal">
            <h3>Cambiar el estado del aviso</h3>
            <p className="ayuda">
              «{aviso?.titulo || "Aviso seleccionado"}» cambiará de estado en el catálogo.
            </p>
            {opciones.map(([val, t]) => (
              <label key={val} className={`radio-op ${opcion === val ? "radio-op-activo" : ""}`}>
                <input type="radio" checked={opcion === val} onChange={() => setOpcion(val)} /> {t}
              </label>
            ))}
            {opcion === "Vendido" && (
              <div className="notif notif-advertencia">
                <b>Atención.</b> Las ofertas activas de este aviso quedarán sin efecto.
              </div>
            )}
            <div className="modal-pie">
              <button className="como-funciona" onClick={onVolver}>Cancelar</button>
              <button className="nuevo-aviso" onClick={cambiarEstado}>Confirmar cambio</button>
            </div>
          </div>
        </div>
      </div>

      <div>
        <span className="etiqueta">ELIMINACIÓN DEL AVISO • ACCIÓN DESTRUCTIVA</span>
        <div className="scrim">
          <div className="modal">
            <div className="md-titulo">
              <div className="md-icono">!</div>
              <h3>Eliminar aviso</h3>
            </div>
            <p className="ayuda">
              Vas a eliminar «{aviso?.titulo || "Aviso seleccionado"}». Esta acción no se puede deshacer.
            </p>
            <label className="etiqueta">ESCRIBE ELIMINAR PARA CONFIRMAR</label>
            <input
              className="campo"
              placeholder="ELIMINAR"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
            />
            <div className="modal-pie">
              <button className="como-funciona" onClick={onVolver}>Cancelar</button>
              <button
                className="btn-destructivo"
                disabled={texto !== "ELIMINAR"}
                onClick={eliminarAviso}
              >
                Eliminar aviso
              </button>
            </div>
          </div>
        </div>

        {feedback && <div className="notif notif-aviso md-sep">{feedback}</div>}
      </div>
    </div>
  );
}

/* CONTENEDOR PRINCIPAL PARTE 2 */

function Parte2() {
  const [seccion, setSeccion] = useState("publicaciones");
  const [avisos, setAvisos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [seleccionado, setSeleccionado] = useState(null);
  const [cargando, setCargando] = useState(true);

  const cargarTodo = async () => {
    setCargando(true);
    try {
      const [rAvisos, rCats, rCursos] = await Promise.all([
        fetch(`${API}/listings`),
        fetch(`${API}/categories`),
        fetch(`${API}/courses`),
      ]);
      const [dAvisos, dCats, dCursos] = await Promise.all([
        rAvisos.json(),
        rCats.json(),
        rCursos.json(),
      ]);
      setAvisos(Array.isArray(dAvisos) ? dAvisos.map(formatearAvisoAPI) : []);
      setCategorias(Array.isArray(dCats) ? dCats : []);
      setCursos(Array.isArray(dCursos) ? dCursos : []);
    } catch (e) {
      console.error("Error cargando datos del backend:", e);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarTodo();
  }, []);

  const volverYRefrescar = () => {
    setSeccion("publicaciones");
    cargarTodo();
  };

  return (
    <section className="parte2">
      {seccion === "publicaciones" && (
        <MisPublicaciones
          avisos={avisos}
          cargando={cargando}
          onNuevo={() => setSeccion("nuevo")}
          onVacio={() => setSeccion("vacio")}
          onFotos={(pub) => {
            setSeleccionado(pub);
            setSeccion("fotos");
          }}
          onModales={(pub) => {
            setSeleccionado(pub);
            setSeccion("modales");
          }}
        />
      )}
      {seccion === "vacio" && (
        <PublicacionesVacio
          onNuevo={() => setSeccion("nuevo")}
          onVolverData={() => setSeccion("publicaciones")}
        />
      )}
      {seccion === "nuevo" && (
        <NuevoAviso
          categorias={categorias}
          cursos={cursos}
          onVolver={volverYRefrescar}
          onCreado={(nuevo) => {
            setSeleccionado(nuevo);
            setSeccion("fotos");
          }}
          onAlternarErrores={() => setSeccion("nuevo-errores")}
        />
      )}
      {seccion === "nuevo-errores" && (
        <NuevoAviso
          erroresIniciales
          categorias={categorias}
          cursos={cursos}
          onVolver={volverYRefrescar}
          onCreado={(nuevo) => {
            setSeleccionado(nuevo);
            setSeccion("fotos");
          }}
          onAlternarErrores={() => setSeccion("nuevo")}
        />
      )}
      {seccion === "fotos" && (
        <CargaFotos aviso={seleccionado} onVolver={volverYRefrescar} />
      )}
      {seccion === "modales" && (
        <ModalesAviso aviso={seleccionado} onVolver={volverYRefrescar} />
      )}
    </section>
  );
}

export default Parte2;