import { createContext, useContext, useState } from 'react'
import './Diseño3.css'



const CATEGORIAS = ['Libros de texto', 'Calculadoras', 'Instrumentos de dibujo', 'Apuntes y guías', 'Laptops y accesorios', 'Uniformes y mandiles', 'Material de laboratorio']
const ESTADOS = ['Como nuevo', 'Muy buen estado', 'Buen estado', 'Con marcas de uso']
const CURSOS = ['Cálculo I', 'Física II', 'Dibujo Técnico', 'Contabilidad General', 'Química General', 'Estadística Aplicada']
const POR_PAGINA = 12
const FOTOS = ['portada', 'lomo', 'hojas interiores']

const AVISOS = [
  { id: 1, titulo: 'Cálculo de una variable — Stewart, 8.ª ed.', descripcion: '...', categoria: 'Libros de texto', curso: 'Cálculo I', estado: 'Muy buen estado', precio: 95, fecha: '2026-08-18', vendedor: 'Rosa María Quispe Ríos', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOEOWkuy84T0GoGdFSLQLoio_uhR8YAf4GvZThMmeIxg&s=10', imagenes: ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOEOWkuy84T0GoGdFSLQLoio_uhR8YAf4GvZThMmeIxg&s=10', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBzHNjoNuMgrIdIjM5f5Hhl-sIvKQpRbJwFZ9a0E8k0Q&s=10', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbRTLEukjfeNa-_CqNGRWL3vJ1ZZQOUgHerRHnv-NabQ&s'] },
  { id: 2, titulo: 'Calculadora científica ClassWiz fx-991', descripcion: '...', categoria: 'Calculadoras', curso: 'Física II', estado: 'Como nuevo', precio: 120, fecha: '2026-08-22', vendedor: 'Rosa María Quispe Ríos', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg03dykjKEavU_WSkSikHAcfbL-lghAN0ysjC4JURWNQ&s=10' },
  { id: 3, titulo: 'Juego de escuadras y escalímetro Faber', descripcion: '...', categoria: 'Instrumentos de dibujo', curso: 'Dibujo Técnico', estado: 'Buen estado', precio: 38, fecha: '2026-08-10', vendedor: 'Rosa María Quispe Ríos', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHEnu7D1EGI69ch6Cb-8rW11uVANYGgCucWJSeC1xaIA&s=10' },
  { id: 4, titulo: 'Apuntes de Contabilidad General — 2 ciclos', descripcion: 'Apuntes a mano de dos ciclos, ordenados por unidad, con ejercicios resueltos.', categoria: 'Apuntes y guías', curso: 'Contabilidad General', estado: 'Con marcas de uso', precio: 25, fecha: '2026-08-29', vendedor: 'Rosa María Quispe Ríos', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUqXFAuy3RGeCXqWv60jZpN4M_cyBkU0i9juo79hKxSw&s=10' },
  { id: 5, titulo: 'Mandil de laboratorio talla M', descripcion: 'Mandil blanco talla M, lavado y planchado. Usado un ciclo en Química General.', categoria: 'Uniformes y mandiles', curso: 'Química General', estado: 'Buen estado', precio: 45, fecha: '2026-09-01', vendedor: 'Rosa María Quispe Ríos', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhjRwgYqJ3ewxzr1B-KYuClyH79kf9f95edhgKTAdUqA&s=10' },
  { id: 6, titulo: 'Cálculo — Larson, tomo I', descripcion: 'Cálculo de una variable con pocas marcas a lápiz. Trae las respuestas de los ejercicios impares.', categoria: 'Libros de texto', curso: 'Cálculo I', estado: 'Muy buen estado', precio: 78, fecha: '2026-08-15', vendedor: 'Iván Palomino Rojas', calificacion: 4.5, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvPSWiFpAUrtBeDaqbXAKySwz8mdGB_X4gmtDZ4ow9pA&s=10' },
  { id: 7, titulo: 'Solucionario de Cálculo I anillado', descripcion: 'Solucionario con los problemas de las prácticas de Cálculo I resueltos paso a paso.', categoria: 'Apuntes y guías', curso: 'Cálculo I', estado: 'Muy buen estado', precio: 45, fecha: '2026-08-20', vendedor: 'Paola Zegarra Ibáñez', calificacion: 4.4, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7VqXmUTWS8JDUq2nZ7FvEtQDZqcVzkRcX043aH-Bbgw&s=10' },
  { id: 8, titulo: 'Cálculo diferencial e integral — Purcell', descripcion: 'Edición completa, sin hojas sueltas. Solo tiene el nombre escrito en la primera página.', categoria: 'Libros de texto', curso: 'Cálculo I', estado: 'Muy buen estado', precio: 62, fecha: '2026-08-12', vendedor: 'Iván Palomino Rojas', calificacion: 4.5, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCl2kO3G4-oMdNZr3__4NHY75vd2kyAsfHGr75m6y0Lw&s=10' },
  { id: 9, titulo: 'Estuche de dibujo técnico Staedtler', descripcion: 'Estuche con compás, escuadras y portaminas. Se usó una sola vez en Dibujo Técnico.', categoria: 'Instrumentos de dibujo', curso: 'Dibujo Técnico', estado: 'Como nuevo', vendido: true, precio: 52, fecha: '2026-08-19', vendedor: 'Paola Zegarra Ibáñez', calificacion: 4.4, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiSrlsLJ2Oj4NaS2g8mxXFLoK-mvMFaHkfqwOU9rk31w&s=10' },
  { id: 10, titulo: 'Apuntes de Estadística Aplicada', descripcion: 'Apuntes del ciclo completo con formulario y ejercicios de práctica.', categoria: 'Apuntes y guías', curso: 'Estadística Aplicada', estado: 'Buen estado', precio: 30, fecha: '2026-08-23', vendedor: 'Renzo Cárdenas Vílchez', calificacion: 3.9, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmyk9y-_f8voBzIpt8VOGZv0WrbEBeWng59yoQkKgY5w&s=10' },
  { id: 12, titulo: 'Set de portaobjetos y cubreobjetos', descripcion: 'Caja con 50 portaobjetos y 100 cubreobjetos sin usar.', categoria: 'Material de laboratorio', curso: 'Química General', estado: 'Como nuevo', precio: 22, fecha: '2026-08-26', vendedor: 'Marco Antonio Loayza Pinto', calificacion: 4.3, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoeViGl0oJeSvmY_wH67KPxJ4seQ0ESP0StPxP6wI9Cg&s=10' },
  { id: 13, titulo: 'Serway Física, tomo II', descripcion: 'Tomo II de Física para ciencias e ingeniería. Algunos subrayados en los capítulos de electricidad.', categoria: 'Libros de texto', curso: 'Física II', estado: 'Buen estado', precio: 98, fecha: '2026-08-13', vendedor: 'Iván Palomino Rojas', calificacion: 4.5, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIFGkccvriWku_Zyuu6eEgjt7B2sZsiQhlrDwQZNSHNg&s=10' },
  { id: 14, titulo: 'Separatas de Física II — ciclo completo', descripcion: 'Todas las separatas del ciclo en una carpeta, ordenadas por semana.', categoria: 'Apuntes y guías', curso: 'Física II', estado: 'Buen estado', precio: 30, fecha: '2026-08-28', vendedor: 'Carla Huamaní Bravo', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFj4DwScLxdkeIBKu0ooejD4RGol5my9NhqqEZwH3NAQ&s=10' },
  { id: 15, titulo: 'Laptop Lenovo ThinkPad T14 reacondicionada', descripcion: 'Laptop con 16 GB de RAM y SSD de 256 GB. Incluye el cargador original.', categoria: 'Laptops y accesorios', curso: '', estado: 'Buen estado', precio: 450, fecha: '2026-08-30', vendedor: 'Renzo Cárdenas Vílchez', calificacion: 3.9, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROsNeC7HVa6q8RHRAzUsRaW6b3Fg_CtBdPZR56vxG63A&s=10' },
]


const FILTROS_INICIALES = {
  categorias: [],
  curso: '',
  min: '',
  max: '',
  estados: [],
  orden: 'recientes',
  pagina: 1,
}


function soles(precio) {
  return 'S/ ' + precio.toFixed(2)
}


function norm(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function formatoFecha(fechaISO) {

  return fechaISO.split('-').reverse().join('/')
}



const FavoritosContext = createContext()

function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useState([1, 9, 10])
  const [rol, setRol] = useState('usuario')
  const [mensaje, setMensaje] = useState('')

  function avisar(texto) {
    setMensaje(texto)
    setTimeout(() => setMensaje(''), 3000)
  }

  function alternarFavorito(aviso) {
    if (rol === 'visitante') {
      avisar('Inicia sesión con tu correo institucional para guardar favoritos.')
    } else if (favoritos.includes(aviso.id)) {
      setFavoritos(favoritos.filter((f) => f !== aviso.id))
      avisar('Quitaste «' + aviso.titulo + '» de tus favoritos.')
    } else {
      setFavoritos([aviso.id, ...favoritos])
      avisar('Guardaste «' + aviso.titulo + '» en tus favoritos.')
    }
  }

  return (
    <FavoritosContext.Provider value={{ favoritos, alternarFavorito, rol, setRol, avisar }}>
      {children}
      {mensaje !== '' && <div className="p3-toast" role="status">{mensaje}</div>}
    </FavoritosContext.Provider>
  )
}



function Cabecera({ vista, busqueda, onBuscar, onIr }) {
  const { rol, setRol } = useContext(FavoritosContext)
  const esUsuario = rol === 'usuario'

  function cambiarRol() {
    setRol(esUsuario ? 'visitante' : 'usuario')
    onIr('catalogo')
  }

  return (
    <header className="p3-cabecera">
      <div className="p3-cabecera-fila">
        <h2 className="p3-logo" onClick={() => onIr('catalogo')}>Tablón ULima</h2>
        <input
          className="p3-buscador"
          type="text"
          placeholder="Buscar libros, calculadoras, apuntes…"
          value={busqueda}
          onChange={(e) => onBuscar(e.target.value)}
        />
        <span className={esUsuario ? 'p3-rol' : 'p3-rol p3-rol-visitante'}>{esUsuario ? 'Usuario' : 'Visitante'}</span>
        {esUsuario && <span className="p3-nombre">Diego Vargas</span>}
        <button className="p3-enlace" onClick={cambiarRol}>Ver como {esUsuario ? 'visitante' : 'usuario'}</button>
      </div>
      <nav className="p3-nav">
        <button className={vista === 'favoritos' ? 'p3-tab' : 'p3-tab p3-tab-activa'} onClick={() => onIr('catalogo')}>
          Catálogo
        </button>
        {esUsuario && (
          <button className={vista === 'favoritos' ? 'p3-tab p3-tab-activa' : 'p3-tab'} onClick={() => onIr('favoritos')}>
            Favoritos
          </button>
        )}
      </nav>
    </header>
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
      <div className="p3-precios">
        <input type="number" placeholder="S/ mín" value={filtros.min} onChange={(e) => cambiar('min', e.target.value)} />
        <input type="number" placeholder="S/ máx" value={filtros.max} onChange={(e) => cambiar('max', e.target.value)} />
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

function Catalogo({ busqueda, filtros, cambiar, limpiar, onAbrir }) {

  const texto = norm(busqueda)
  const resultados = AVISOS.filter((a) => {
    const coincideTexto = norm(a.titulo).includes(texto) || norm(a.descripcion).includes(texto)
    const coincideCategoria = filtros.categorias.length === 0 || filtros.categorias.includes(a.categoria)
    const coincideCurso = filtros.curso === '' || a.curso === filtros.curso
    const coincideEstado = filtros.estados.length === 0 || filtros.estados.includes(a.estado)
    const coincideMin = filtros.min === '' || a.precio >= Number(filtros.min)
    const coincideMax = filtros.max === '' || a.precio <= Number(filtros.max)
    return !a.vendido && coincideTexto && coincideCategoria && coincideCurso && coincideEstado && coincideMin && coincideMax
  })

  // 2. Ordenar
  if (filtros.orden === 'precio-asc') {
    resultados.sort((a, b) => a.precio - b.precio)
  } else if (filtros.orden === 'precio-desc') {
    resultados.sort((a, b) => b.precio - a.precio)
  } else {
    resultados.sort((a, b) => b.fecha.localeCompare(a.fecha))
  }

  // 3. Paginar
  const totalPaginas = Math.ceil(resultados.length / POR_PAGINA)
  const inicio = (filtros.pagina - 1) * POR_PAGINA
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
              {AVISOS.filter((a) => !a.vendido).slice(0, 4).map((a) => (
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
                  className={n === filtros.pagina ? 'p3-pagina p3-pagina-activa' : 'p3-pagina'}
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

function Detalle({ aviso, onVolver, onPerfil, onSimilares }) {
  const { favoritos, alternarFavorito, rol, avisar } = useContext(FavoritosContext)
  const [foto, setFoto] = useState(0) // miniatura seleccionada de la galería
  const esFavorito = favoritos.includes(aviso.id)

  function ofertar() {
    avisar(rol === 'visitante' ? 'Inicia sesión con tu correo institucional para ofertar.' : 'El envío de ofertas es de la HU-4.')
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
            <p><strong>{aviso.vendedor}</strong></p>
            <p className="p3-gris">★ {aviso.calificacion} de reputación</p>
            <button className="p3-enlace" onClick={() => onPerfil(aviso.vendedor)}>Ver perfil y sus otros avisos →</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Perfil({ vendedor, onAbrir, onVolver }) {
  const suyos = AVISOS.filter((a) => a.vendedor === vendedor)
  const activos = suyos.filter((a) => !a.vendido).length
  const iniciales = vendedor.split(' ').slice(0, 2).map((p) => p[0]).join('')

  return (
    <div>
      <p className="p3-migas">
        <button className="p3-enlace" onClick={onVolver}>Catálogo</button>
        {' › Perfil de ' + vendedor}
      </p>

      <div className="p3-panel p3-perfil">
        <span className="p3-avatar">{iniciales}</span>
        <div>
          <h1 className="p3-titulo">{vendedor}</h1>
          <p className="p3-gris">★ {suyos[0].calificacion} · {activos} avisos activos · {suyos.length - activos} vendidos</p>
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

function Favoritos({ onAbrir, onIr, onSimilares }) {
  const { favoritos } = useContext(FavoritosContext)

  const avisosFavoritos = favoritos.map((id) => AVISOS.find((a) => a.id === id))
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

function Pie() {
  return (
    <footer className="p3-pie">
      Universidad de Lima · Campus Monterrico · Av. Javier Prado Este 4600 · tablon@ulima.edu.pe
    </footer>
  )
}



export default function Parte3() {
  const [vista, setVista] = useState('catalogo')
  const [avisoId, setAvisoId] = useState(null)
  const [vendedor, setVendedor] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [filtros, setFiltros] = useState(FILTROS_INICIALES)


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
  }

  function buscar(texto) {
    setBusqueda(texto)
    setFiltros({ ...filtros, pagina: 1 })
    setVista('catalogo')
  }

  function abrirAviso(id) {
    setAvisoId(id)
    setVista('detalle')
    window.scrollTo(0, 0)
  }

  function abrirPerfil(nombre) {
    setVendedor(nombre)
    setVista('perfil')
    window.scrollTo(0, 0)
  }

  function verSimilares(curso) {
    setBusqueda('')
    setFiltros({ ...FILTROS_INICIALES, curso: curso })
    setVista('catalogo')
  }

  const avisoAbierto = AVISOS.find((a) => a.id === avisoId)

  return (
    <FavoritosProvider>
      <div className="p3">
        <Cabecera vista={vista} busqueda={busqueda} onBuscar={buscar} onIr={setVista} />
        <main className="p3-contenido">
          {vista === 'catalogo' && (
            <Catalogo busqueda={busqueda} filtros={filtros} cambiar={cambiar} limpiar={limpiar} onAbrir={abrirAviso} />
          )}
          {vista === 'detalle' && (
            <Detalle key={avisoId} aviso={avisoAbierto} onVolver={() => setVista('catalogo')} onPerfil={abrirPerfil} onSimilares={verSimilares} />
          )}
          {vista === 'perfil' && <Perfil vendedor={vendedor} onAbrir={abrirAviso} onVolver={() => setVista('catalogo')} />}
          {vista === 'favoritos' && <Favoritos onAbrir={abrirAviso} onIr={setVista} onSimilares={verSimilares} />}
        </main>
        <Pie />
      </div>
    </FavoritosProvider>
  )
}
