import { createContext, useContext, useEffect, useState } from 'react'
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import './Diseño3.css'

const CATEGORIAS = [
  'Libros de texto',
  'Calculadoras',
  'Instrumentos de dibujo',
  'Apuntes y guías',
  'Laptops y accesorios',
  'Uniformes y mandiles',
  'Material de laboratorio',
]

const ESTADOS = [
  'Como nuevo',
  'Muy buen estado',
  'Buen estado',
  'Con marcas de uso',
]

const CURSOS = [
  'Cálculo I',
  'Física II',
  'Dibujo Técnico',
  'Contabilidad General',
  'Química General',
  'Estadística Aplicada',
]

const POR_PAGINA = 12
const FOTOS = ['portada', 'lomo', 'hojas interiores']

const FILTROS_INICIALES = {
  categorias: [],
  curso: '',
  min: '',
  max: '',
  estados: [],
  orden: 'recientes',
  pagina: 1,
}


const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1') + '/catalogo'

function soles(precio) {
  return 'S/ ' + Number(precio).toFixed(2)
}

function norm(texto) {
  return (texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function iniciales(nombre) {
  const p = (nombre || 'Usuario').split(' ')
  return (p[0][0] + (p[2] || p[1] || '')[0]).toUpperCase()
}

function formatoFecha(fechaISO) {
  if (!fechaISO) return ''
  return fechaISO.slice(0, 10).split('-').reverse().join('/')
}

function leerSesion() {
  try {
    return JSON.parse(localStorage.getItem('usuario_activo'))
  } catch {
    return null
  }
}

const FavoritosContext = createContext()

function FavoritosProvider({ children }) {
  const navigate = useNavigate()
  const [favoritos, setFavoritos] = useState([])
  const [mensaje, setMensaje] = useState('')
  const rol = leerSesion() ? 'usuario' : 'visitante'

  function avisar(texto) {
    setMensaje(texto)
    setTimeout(() => setMensaje(''), 3000)
  }

  function exigirSesion() {
    if (rol === 'visitante') {
      navigate('/op5')
      return false
    }
    return true
  }

  function alternarFavorito(aviso) {
    if (!exigirSesion()) return
    if (favoritos.includes(aviso.id)) {
      setFavoritos(favoritos.filter((f) => f !== aviso.id))
      avisar('Quitaste «' + aviso.titulo + '» de tus favoritos.')
    } else {
      setFavoritos([aviso.id, ...favoritos])
      avisar('Guardaste «' + aviso.titulo + '» en tus favoritos.')
    }
  }

  return (
    <FavoritosContext.Provider value={{ favoritos: rol === 'visitante' ? [] : favoritos, alternarFavorito, rol, exigirSesion, avisar }}>
      {children}
      {mensaje !== '' && <div className="p3-toast" role="status">{mensaje}</div>}
    </FavoritosContext.Provider>
  )
}

function TarjetaAviso({ aviso, onAbrir, modo, onSimilares }) {
  const { favoritos, alternarFavorito } = useContext(FavoritosContext)
  const esFavorito = favoritos.includes(aviso.id)

  return (
    <article className="p3-tarjeta">
      <div className="p3-foto" onClick={() => onAbrir(aviso.id)}>
        <img
          src={aviso.imagen || (aviso.imagenes && aviso.imagenes[0]) || 'https://placehold.co/400x300?text=Sin+Imagen'}
          alt={aviso.titulo}
          className="p3-img-aviso"
        />
        {aviso.vendido && <span className="p3-sello">Vendido</span>}
      </div>
      <button
        className={esFavorito ? 'p3-corazon p3-corazon-activo' : 'p3-corazon'}
        onClick={() => alternarFavorito(aviso)}
        aria-label="Guardar en favoritos"
      >
        ♥
      </button>
      <div className="p3-tarjeta-info">
        <h3 onClick={() => onAbrir(aviso.id)}>{aviso.titulo}</h3>
        <p className="p3-precio">{soles(aviso.precio)}</p>
        <p className="p3-gris">{aviso.estado}{aviso.curso !== '' && ' · ' + aviso.curso}</p>
        {modo === 'favoritos' && aviso.vendido && (
          <>
            <p className="p3-vendido">Ya se vendió</p>
            <button className="p3-enlace" onClick={() => onSimilares(aviso.curso)}>Ver avisos similares</button>
          </>
        )}
      </div>
    </article>
  )
}

function Filtros({ filtros, cambiar, limpiar }) {
  function marcar(campo, valor) {
    const lista = filtros[campo]
    if (lista.includes(valor)) {
      cambiar(campo, lista.filter((v) => v !== valor))
    } else {
      cambiar(campo, [...lista, valor])
    }
  }

  return (
    <aside className="p3-filtros">
      <div className="p3-filtros-titulo">
        <h3>Filtros</h3>
        <button className="p3-enlace" onClick={limpiar}>Limpiar</button>
      </div>

      <p className="p3-etiqueta">Categoría</p>
      {CATEGORIAS.map((c) => (
        <label key={c} className="p3-check">
          <input type="checkbox" checked={filtros.categorias.includes(c)} onChange={() => marcar('categorias', c)} />
          {c}
        </label>
      ))}

      <p className="p3-etiqueta">Curso asociado</p>
      <select value={filtros.curso} onChange={(e) => cambiar('curso', e.target.value)}>
        <option value="">Todos los cursos</option>
        {CURSOS.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <p className="p3-etiqueta">Rango de precio</p>
      {(() => {
        const minVal = Number(filtros.min) || 0
        const maxVal = Number(filtros.max) || 500
        const pctMin = Math.min(Math.max((minVal / 500) * 100, 0), 100)
        const pctMax = Math.min(Math.max((maxVal / 500) * 100, 0), 100)

        return (
          <div className="p3-slider-contenedor">
            <div className="p3-slider-pista"></div>
            <div
              className="p3-slider-activo"
              style={{ left: `${pctMin}%`, width: `${Math.max(pctMax - pctMin, 0)}%` }}
            ></div>
            <div className="p3-slider-punto" style={{ left: `${pctMin}%` }}></div>
            <div className="p3-slider-punto" style={{ left: `${pctMax}%` }}></div>
          </div>
        )
      })()}

      <div className="p3-precios">
        <input
          type="number"
          placeholder="S/ mín"
          value={filtros.min}
          onChange={(e) => cambiar('min', e.target.value)}
        />
        <input
          type="number"
          placeholder="S/ máx"
          value={filtros.max}
          onChange={(e) => cambiar('max', e.target.value)}
        />
      </div>

      <p className="p3-etiqueta">Estado del producto</p>
      {ESTADOS.map((e) => (
        <label key={e} className="p3-check">
          <input type="checkbox" checked={filtros.estados.includes(e)} onChange={() => marcar('estados', e)} />
          {e}
        </label>
      ))}
    </aside>
  )
}

function Catalogo({ avisos, busqueda, filtros, cambiar, limpiar, onAbrir }) {
  const texto = norm(busqueda)
  const resultados = avisos.filter((a) => {
    const coincideTexto = norm(a.titulo).includes(texto) || norm(a.descripcion).includes(texto)
    const coincideCategoria = filtros.categorias.length === 0 || filtros.categorias.includes(a.categoria)
    const coincideCurso = filtros.curso === '' || a.curso === filtros.curso
    const coincideEstado = filtros.estados.length === 0 || filtros.estados.includes(a.estado)
    const coincideMin = filtros.min === '' || a.precio >= Number(filtros.min)
    const coincideMax = filtros.max === '' || a.precio <= Number(filtros.max)
    return !a.vendido && coincideTexto && coincideCategoria && coincideCurso && coincideEstado && coincideMin && coincideMax
  })

  if (filtros.orden === 'precio-asc') {
    resultados.sort((a, b) => a.precio - b.precio)
  } else if (filtros.orden === 'precio-desc') {
    resultados.sort((a, b) => b.precio - a.precio)
  } else {
    resultados.sort((a, b) => b.fecha.localeCompare(a.fecha))
  }

  const totalPaginas = Math.ceil(resultados.length / POR_PAGINA)
  const pagina = Math.min(filtros.pagina, Math.max(totalPaginas, 1))
  const inicio = (pagina - 1) * POR_PAGINA
  const visibles = resultados.slice(inicio, inicio + POR_PAGINA)
  const paginas = []
  for (let i = 1; i <= totalPaginas; i++) {
    paginas.push(i)
  }

  const chips = [
    ...filtros.categorias.map((c) => ({ texto: c, quitar: () => cambiar('categorias', filtros.categorias.filter((x) => x !== c)) })),
    ...filtros.estados.map((e) => ({ texto: e, quitar: () => cambiar('estados', filtros.estados.filter((x) => x !== e)) })),
  ]
  if (filtros.curso !== '') chips.push({ texto: filtros.curso, quitar: () => cambiar('curso', '') })
  if (filtros.min !== '') chips.push({ texto: 'Desde S/ ' + filtros.min, quitar: () => cambiar('min', '') })
  if (filtros.max !== '') chips.push({ texto: 'Hasta S/ ' + filtros.max, quitar: () => cambiar('max', '') })

  return (
    <div className="p3-catalogo">
      <Filtros filtros={filtros} cambiar={cambiar} limpiar={limpiar} />

      <section>
        {chips.length > 0 && (
          <div className="p3-chips">
            <span className="p3-gris">Filtros activos:</span>
            {chips.map((c) => (
              <span key={c.texto} className="p3-chip">
                {c.texto}
                <button onClick={c.quitar} aria-label={'Quitar filtro ' + c.texto}>✕</button>
              </span>
            ))}
            <button className="p3-enlace" onClick={limpiar}>Limpiar todo</button>
          </div>
        )}

        <div className="p3-barra">
          <p>
            <strong>{resultados.length}</strong> avisos encontrados
            {busqueda !== '' && ' para «' + busqueda + '»'}
          </p>
          <label className="p3-orden">
            Ordenar por
            <select value={filtros.orden} onChange={(e) => cambiar('orden', e.target.value)}>
              <option value="recientes">Más recientes</option>
              <option value="precio-asc">Precio: menor a mayor</option>
              <option value="precio-desc">Precio: mayor a menor</option>
            </select>
          </label>
        </div>

        {resultados.length === 0 ? (
          <>
            <div className="p3-vacio">
              <h2>Ningún aviso coincide con tu búsqueda</h2>
              <p>Prueba con menos filtros o amplía el rango de precio.</p>
              <button className="p3-boton" onClick={limpiar}>Limpiar filtros</button>
            </div>
            <h2 className="p3-subtitulo">Quizá te interese</h2>
            <div className="p3-grilla">
              {avisos.filter((a) => !a.vendido).slice(0, 4).map((a) => (
                <TarjetaAviso key={a.id} aviso={a} onAbrir={onAbrir} />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="p3-grilla">
              {visibles.map((a) => (
                <TarjetaAviso key={a.id} aviso={a} onAbrir={onAbrir} />
              ))}
            </div>

            <div className="p3-paginacion">
              {paginas.map((n) => (
                <button
                  key={n}
                  className={n === pagina ? 'p3-pagina p3-pagina-activa' : 'p3-pagina'}
                  onClick={() => cambiar('pagina', n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  )
}

function Detalle({ aviso, avisos, onVolver, onPerfil, onSimilares }) {
  const { favoritos, alternarFavorito, rol, exigirSesion, avisar } = useContext(FavoritosContext)
  const [foto, setFoto] = useState(0)
  const esFavorito = favoritos.includes(aviso.id)

  const datos = aviso.datosVendedor || { carrera: 'Estudiante', ciclo: '', desde: '03/2026', acuerdos: 0 }
  const otros = avisos.filter((a) => a.vendedor === aviso.vendedor && a.id !== aviso.id).length

  function reportar() {
    if (!exigirSesion()) return
    avisar('Gracias, revisaremos este aviso.')
  }

  function ofertar() {
    if (!exigirSesion()) return
    navigate('/ofertas', { state: { aviso, abrirModalOferta: true } })
  }

  return (
    <div>
      <p className="p3-migas">
        <button className="p3-enlace" onClick={onVolver}>Catálogo</button>
        {' › ' + aviso.categoria}
        {aviso.curso !== '' && ' › ' + aviso.curso}
      </p>

      <div className="p3-detalle">
        <div>
          <div className="p3-foto p3-foto-grande">
            <img
              src={
                (aviso.imagenes && aviso.imagenes[foto]) ||
                aviso.imagen ||
                'https://placehold.co/800x600?text=Sin+Foto'
              }
              alt={aviso.titulo}
              className="p3-img-portada"
            />
            {aviso.vendido && <span className="p3-sello">Vendido</span>}
          </div>

          <div className="p3-miniaturas">
            {FOTOS.map((nombre, i) => (
              <button
                key={nombre}
                className={i === foto ? 'p3-mini p3-mini-activa' : 'p3-mini'}
                onClick={() => setFoto(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="p3-panel">
            <h2>Descripción</h2>
            <p>{aviso.descripcion}</p>
            <div className="p3-datos">
              <div><span className="p3-etiqueta">Categoría</span><p>{aviso.categoria}</p></div>
              <div><span className="p3-etiqueta">Curso</span><p>{aviso.curso === '' ? 'Sin curso' : aviso.curso}</p></div>
              <div><span className="p3-etiqueta">Estado</span><p>{aviso.estado}</p></div>
              <div><span className="p3-etiqueta">Publicado</span><p>{formatoFecha(aviso.fecha)}</p></div>
            </div>
          </div>
        </div>

        <div>
          <div className="p3-panel">
            <span className={aviso.vendido ? 'p3-badge p3-badge-vendido' : 'p3-badge'}>{aviso.vendido ? 'Vendido' : 'Publicado'}</span>
            <h1>{aviso.titulo}</h1>
            <p className="p3-precio-grande">{soles(aviso.precio)}</p>
            <div className="p3-etiquetas">
              <span className="p3-chip-estado">{aviso.estado}</span>
              {aviso.curso !== '' && <span className="p3-chip-curso">{aviso.curso}</span>}
            </div>
            {rol === 'visitante' && !aviso.vendido && (
              <div className="p3-aviso-sesion">
                Inicia sesión con tu correo institucional para ofertar o guardar este aviso en favoritos.
              </div>
            )}
            {aviso.vendido ? (
              <>
                <p className="p3-gris">Este aviso ya se cerró y no acepta ofertas.</p>
                {aviso.curso !== '' && (
                  <button className="p3-boton" onClick={() => onSimilares(aviso.curso)}>Ver avisos de {aviso.curso}</button>
                )}
              </>
            ) : (
              <>
                <button className="p3-boton" onClick={ofertar}>{rol === 'visitante' ? 'Ingresar para ofertar' : 'Ofertar'}</button>
                <button className="p3-boton p3-boton-claro" onClick={() => alternarFavorito(aviso)}>
                  {esFavorito ? '♥ Guardado en favoritos' : '♥ Guardar en favoritos'}
                </button>
              </>
            )}
          </div>

          <div className="p3-panel">
            <p className="p3-etiqueta">Vendedor</p>
            <div className="p3-vendedor">
              <span className="p3-avatar">{iniciales(aviso.vendedor)}</span>
              <div>
                <p><strong>{aviso.vendedor}</strong></p>
                <p className="p3-gris">{datos.carrera}{datos.ciclo !== '' && ' · ' + datos.ciclo} · en el tablón desde {datos.desde}</p>
              </div>
            </div>
            <div className="p3-reputacion">
              {aviso.calificacion ? (
                <p>
                  <span className="p3-nota">{aviso.calificacion}</span>
                  <span className="p3-estrellas"> {'★'.repeat(Math.round(aviso.calificacion))}</span>
                  <span className="p3-gris"> · {datos.acuerdos} acuerdos cerrados</span>
                </p>
              ) : (
                <p className="p3-gris">Aún sin calificaciones</p>
              )}
              {aviso.calificacion >= 4.5 && <span className="p3-confiable">Vendedor confiable</span>}
            </div>
            <button className="p3-enlace" onClick={() => onPerfil(aviso.vendedor)}>
              Ver perfil y sus otros {otros} avisos →
            </button>
          </div>

          <div className="p3-panel p3-reportar">
            <span className="p3-gris">¿Este aviso incumple las normas del tablón?</span>
            <button className="p3-enlace p3-enlace-rojo" onClick={reportar}>Reportar aviso</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Perfil({ vendedor, avisos, onAbrir, onVolver }) {
  const suyos = avisos.filter((a) => a.vendedor === vendedor)
  const activos = suyos.filter((a) => !a.vendido).length

  return (
    <div>
      <p className="p3-migas">
        <button className="p3-enlace" onClick={onVolver}>Catálogo</button>
        {' › Perfil de ' + vendedor}
      </p>

      <div className="p3-panel p3-perfil">
        <span className="p3-avatar">{iniciales(vendedor)}</span>
        <div>
          <h1 className="p3-titulo">{vendedor}</h1>
          <p className="p3-gris">{suyos[0]?.calificacion ? '★ ' + suyos[0].calificacion + ' · ' : ''}{activos} avisos activos · {suyos.length - activos} vendidos</p>
        </div>
      </div>

      <h2 className="p3-subtitulo">Avisos publicados</h2>
      <div className="p3-grilla">
        {suyos.map((a) => (
          <TarjetaAviso key={a.id} aviso={a} onAbrir={onAbrir} />
        ))}
      </div>
    </div>
  )
}

function Favoritos({ avisos, onAbrir, onIr, onSimilares }) {
  const { favoritos } = useContext(FavoritosContext)

  const avisosFavoritos = favoritos.map((id) => avisos.find((a) => a.id === id)).filter(Boolean)
  const vendidos = avisosFavoritos.filter((a) => a.vendido).length

  return (
    <div>
      <h1 className="p3-titulo">Favoritos</h1>
      <p className="p3-gris">{avisosFavoritos.length} avisos guardados{vendidos > 0 && ' · ' + vendidos + ' ya se vendió'}</p>

      {vendidos > 0 && (
        <div className="p3-alerta">
          <strong>Atención.</strong> {vendidos} de tus favoritos ya se vendió. Sigue en tu lista, pero ya no acepta ofertas.
        </div>
      )}

      {avisosFavoritos.length === 0 ? (
        <div className="p3-vacio">
          <h2>Aún no tienes favoritos</h2>
          <p>Toca el corazón en cualquier aviso para guardarlo y volver a él cuando quieras ofertar.</p>
          <button className="p3-boton" onClick={() => onIr('catalogo')}>Explorar catálogo</button>
        </div>
      ) : (
        <div className="p3-grilla">
          {avisosFavoritos.map((a) => (
            <TarjetaAviso key={a.id} aviso={a} modo="favoritos" onAbrir={onAbrir} onSimilares={onSimilares} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function Parte3() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [params, setParams] = useSearchParams()
  const [avisos, setAvisos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [errorApi, setErrorApi] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [filtros, setFiltros] = useState(FILTROS_INICIALES)

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error('No se pudo conectar con el servidor')
        return res.json()
      })
      .then((respuesta) => {
        const lista = Array.isArray(respuesta) ? respuesta : respuesta.data || []
        const normalizados = lista.map((item) => {
          const listaImagenes = Array.isArray(item.imagenes)
            ? item.imagenes
            : item.imagenes
              ? [item.imagenes]
              : []

          const infoVendedor = item.vendedor || item.Vendedor || {}

          return {
            ...item,
            precio: Number(item.precio) || 0,
            curso: item.curso || '',
            fecha: item.fecha || (item.createdAt ? item.createdAt.slice(0, 10) : '2026-08-01'),
            estado: item.condicion || 'Buen estado',
            vendido: item.estado === 'Vendido',
            imagen: listaImagenes[0] || item.imagen || '',
            imagenes: listaImagenes,
            vendedor: infoVendedor.nombre || 'Vendedor Ulima',
            calificacion: Number(infoVendedor.calificacion) || null,
            datosVendedor: {
              carrera: infoVendedor.carrera || 'Estudiante',
              ciclo: infoVendedor.ciclo || '',
              desde: infoVendedor.desde || '03/2026',
              acuerdos: infoVendedor.acuerdos || 0,
            },
          }
        })
        setAvisos(normalizados)
        setCargando(false)
      })
      .catch((err) => {
        console.error('Error al cargar avisos:', err)
        setErrorApi(err.message)
        setCargando(false)
      })
  }, [])

  const partes = pathname.split('/')
  let vista = 'catalogo'
  if (partes[1] === 'aviso') vista = 'detalle'
  if (partes[1] === 'vendedor') vista = 'perfil'
  if (partes[1] === 'favoritos') vista = 'favoritos'

  const avisoAbierto = avisos.find((a) => a.id === Number(partes[2]))
  const vendedor = decodeURIComponent(partes[2] || '')
  const existeVendedor = avisos.some((a) => a.vendedor === vendedor)

  useEffect(() => {
    if (vista === 'catalogo') setBusqueda(params.get('q') || '')
  }, [params, vista])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  function cambiar(campo, valor) {
    if (campo === 'pagina') {
      setFiltros({ ...filtros, pagina: valor })
    } else {
      setFiltros({ ...filtros, [campo]: valor, pagina: 1 })
    }
  }

  function limpiar() {
    setFiltros(FILTROS_INICIALES)
    setBusqueda('')
    setParams({})
  }

  function irCatalogo() {
    navigate('/verCatalogo' + (busqueda !== '' ? '?q=' + encodeURIComponent(busqueda) : ''))
  }

  function abrirAviso(id) {
    navigate('/aviso/' + id)
  }

  function abrirPerfil(nombre) {
    navigate('/vendedor/' + encodeURIComponent(nombre))
  }

  function verSimilares(curso) {
    setBusqueda('')
    setFiltros({ ...FILTROS_INICIALES, curso: curso })
    navigate('/verCatalogo')
  }

  if (vista === 'favoritos' && !leerSesion()) {
    return <Navigate to="/op5" replace />
  }

  return (
    <FavoritosProvider>
      <div className="p3">
        <div className="p3-contenido">
          {cargando ? (
            <div className="p3-vacio">
              <h2>Cargando catálogo...</h2>
            </div>
          ) : errorApi ? (
            <div className="p3-vacio">
              <h2>Error de conexión con el servidor</h2>
              <p>{errorApi}</p>
            </div>
          ) : (
            <>
              {vista === 'catalogo' && (
                <Catalogo avisos={avisos} busqueda={busqueda} filtros={filtros} cambiar={cambiar} limpiar={limpiar} onAbrir={abrirAviso} />
              )}
              {vista === 'detalle' && avisoAbierto && (
                <Detalle key={avisoAbierto.id} aviso={avisoAbierto} avisos={avisos} onVolver={irCatalogo} onPerfil={abrirPerfil} onSimilares={verSimilares} />
              )}
              {vista === 'perfil' && existeVendedor && (
                <Perfil vendedor={vendedor} avisos={avisos} onAbrir={abrirAviso} onVolver={irCatalogo} />
              )}
              {((vista === 'detalle' && !avisoAbierto) || (vista === 'perfil' && !existeVendedor)) && (
                <div className="p3-vacio">
                  <h2>No encontramos lo que buscas</h2>
                  <button className="p3-boton" onClick={irCatalogo}>Volver al catálogo</button>
                </div>
              )}
              {vista === 'favoritos' && <Favoritos avisos={avisos} onAbrir={abrirAviso} onIr={irCatalogo} onSimilares={verSimilares} />}
            </>
          )}
        </div>
      </div>
    </FavoritosProvider>
  )
}