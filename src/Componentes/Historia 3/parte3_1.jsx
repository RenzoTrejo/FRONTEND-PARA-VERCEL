
import { useState } from 'react'
import './Diseño3.css'



const POR_PAGINA = 12

const AVISOS = [
  { id: 1, titulo: 'Cálculo de una variable — Stewart, 8.ª ed.', descripcion: '...', categoria: 'Libros de texto', curso: 'Cálculo I', estado: 'Muy buen estado', precio: 95, fecha: '2026-08-18', vendedor: 'Rosa María Quispe Ríos', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOEOWkuy84T0GoGdFSLQLoio_uhR8YAf4GvZThMmeIxg&s=10' },
  { id: 2, titulo: 'Calculadora científica ClassWiz fx-991', descripcion: '...', categoria: 'Calculadoras', curso: 'Física II', estado: 'Como nuevo', precio: 120, fecha: '2026-08-22', vendedor: 'Rosa María Quispe Ríos', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg03dykjKEavU_WSkSikHAcfbL-lghAN0ysjC4JURWNQ&s=10' },
  { id: 3, titulo: 'Juego de escuadras y escalímetro Faber', descripcion: '...', categoria: 'Instrumentos de dibujo', curso: 'Dibujo Técnico', estado: 'Buen estado', precio: 38, fecha: '2026-08-10', vendedor: 'Rosa María Quispe Ríos', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHEnu7D1EGI69ch6Cb-8rW11uVANYGgCucWJSeC1xaIA&s=10' },
  { id: 4, titulo: 'Apuntes de Contabilidad General — 2 ciclos', descripcion: 'Apuntes a mano de dos ciclos, ordenados por unidad, con ejercicios resueltos.', categoria: 'Apuntes y guías', curso: 'Contabilidad General', estado: 'Con marcas de uso', precio: 25, fecha: '2026-08-29', vendedor: 'Rosa María Quispe Ríos', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUqXFAuy3RGeCXqWv60jZpN4M_cyBkU0i9juo79hKxSw&s=10'},
  { id: 5, titulo: 'Mandil de laboratorio talla M', descripcion: 'Mandil blanco talla M, lavado y planchado. Usado un ciclo en Química General.', categoria: 'Uniformes y mandiles', curso: 'Química General', estado: 'Buen estado', precio: 45, fecha: '2026-09-01', vendedor: 'Rosa María Quispe Ríos', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhjRwgYqJ3ewxzr1B-KYuClyH79kf9f95edhgKTAdUqA&s=10' },
  { id: 6, titulo: 'Cálculo — Larson, tomo I', descripcion: 'Cálculo de una variable con pocas marcas a lápiz. Trae las respuestas de los ejercicios impares.', categoria: 'Libros de texto', curso: 'Cálculo I', estado: 'Muy buen estado', precio: 78, fecha: '2026-08-15', vendedor: 'Iván Palomino Rojas', calificacion: 4.5, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvPSWiFpAUrtBeDaqbXAKySwz8mdGB_X4gmtDZ4ow9pA&s=10' },
  { id: 7, titulo: 'Solucionario de Cálculo I anillado', descripcion: 'Solucionario con los problemas de las prácticas de Cálculo I resueltos paso a paso.', categoria: 'Apuntes y guías', curso: 'Cálculo I', estado: 'Muy buen estado', precio: 45, fecha: '2026-08-20', vendedor: 'Paola Zegarra Ibáñez', calificacion: 4.4, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7VqXmUTWS8JDUq2nZ7FvEtQDZqcVzkRcX043aH-Bbgw&s=10' },
  { id: 8, titulo: 'Cálculo diferencial e integral — Purcell', descripcion: 'Edición completa, sin hojas sueltas. Solo tiene el nombre escrito en la primera página.', categoria: 'Libros de texto', curso: 'Cálculo I', estado: 'Muy buen estado', precio: 62, fecha: '2026-08-12', vendedor: 'Iván Palomino Rojas', calificacion: 4.5, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCl2kO3G4-oMdNZr3__4NHY75vd2kyAsfHGr75m6y0Lw&s=10' },
  { id: 9, titulo: 'Estuche de dibujo técnico Staedtler', descripcion: 'Estuche con compás, escuadras y portaminas. Se usó una sola vez en Dibujo Técnico.', categoria: 'Instrumentos de dibujo', curso: 'Dibujo Técnico', estado: 'Como nuevo', vendido: true, precio: 52, fecha: '2026-08-19', vendedor: 'Paola Zegarra Ibáñez', calificacion: 4.4, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiSrlsLJ2Oj4NaS2g8mxXFLoK-mvMFaHkfqwOU9rk31w&s=10' },
  { id: 10, titulo: 'Apuntes de Estadística Aplicada', descripcion: 'Apuntes del ciclo completo con formulario y ejercicios de práctica.', categoria: 'Apuntes y guías', curso: 'Estadística Aplicada', estado: 'Buen estado', precio: 30, fecha: '2026-08-23', vendedor: 'Renzo Cárdenas Vílchez', calificacion: 3.9, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmyk9y-_f8voBzIpt8VOGZv0WrbEBeWng59yoQkKgY5w&s=10' },
  { id: 12, titulo: 'Set de portaobjetos y cubreobjetos', descripcion: 'Caja con 50 portaobjetos y 100 cubreobjetos sin usar.', categoria: 'Material de laboratorio', curso: 'Química General', estado: 'Como nuevo', precio: 22, fecha: '2026-08-26', vendedor: 'Marco Antonio Loayza Pinto', calificacion: 4.3, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoeViGl0oJeSvmY_wH67KPxJ4seQ0ESP0StPxP6wI9Cg&s=10' },
  { id: 13, titulo: 'Serway Física, tomo II', descripcion: 'Tomo II de Física para ciencias e ingeniería. Algunos subrayados en los capítulos de electricidad.', categoria: 'Libros de texto', curso: 'Física II', estado: 'Buen estado', precio: 98, fecha: '2026-08-13', vendedor: 'Iván Palomino Rojas', calificacion: 4.5, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIFGkccvriWku_Zyuu6eEgjt7B2sZsiQhlrDwQZNSHNg&s=10' },
  { id: 14, titulo: 'Separatas de Física II — ciclo completo', descripcion: 'Todas las separatas del ciclo en una carpeta, ordenadas por semana.', categoria: 'Apuntes y guías', curso: 'Física II', estado: 'Buen estado', precio: 30, fecha: '2026-08-28', vendedor: 'Carla Huamaní Bravo', calificacion: 4.8, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFj4DwScLxdkeIBKu0ooejD4RGol5my9NhqqEZwH3NAQ&s=10' },
  { id: 15, titulo: 'Laptop Lenovo ThinkPad T14 reacondicionada', descripcion: 'Laptop con 16 GB de RAM y SSD de 256 GB. Incluye el cargador original.', categoria: 'Laptops y accesorios', curso: '', estado: 'Buen estado', precio: 450, fecha: '2026-08-30', vendedor: 'Renzo Cárdenas Vílchez', calificacion:3.9, imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROsNeC7HVa6q8RHRAzUsRaW6b3Fg_CtBdPZR56vxG63A&s=10'},
]


function soles(precio) {
  return 'S/ ' + precio.toFixed(2)
}


function Cabecera() {
  return (
    <header className="p3-cabecera">
      <div className="p3-cabecera-fila">
        <h2 className="p3-logo">Tablón ULima</h2>
        <span className="p3-rol">Usuario</span>
        <span className="p3-nombre">Sergio Romana</span>
      </div>
      <nav className="p3-nav">
        <button className="p3-tab p3-tab-activa">Catálogo</button>
      </nav>
    </header>
  )
}

function TarjetaAviso({ aviso }) {
  return (
    <article className="p3-tarjeta">
      <div className="p3-foto">
        <img 
          src={aviso.imagen || 'https://via.placeholder.com/400x300?text=Sin+Imagen'} 
          alt={aviso.titulo} 
          className="p3-img-aviso"
        />
      </div>
      <div className="p3-tarjeta-info">
        <h3>{aviso.titulo}</h3>
        <p className="p3-precio">{soles(aviso.precio)}</p>
        <p className="p3-gris">
          {aviso.estado}{aviso.curso !== '' && ' · ' + aviso.curso}
        </p>
      </div>
    </article>
  )
}

function Catalogo({ pagina, onPagina }) {

  const resultados = AVISOS.filter((a) => !a.vendido)

  resultados.sort((a, b) => b.fecha.localeCompare(a.fecha))


  const totalPaginas = Math.ceil(resultados.length / POR_PAGINA)
  const inicio = (pagina - 1) * POR_PAGINA
  const visibles = resultados.slice(inicio, inicio + POR_PAGINA)
  const paginas = []
  for (let i = 1; i <= totalPaginas; i++) {
    paginas.push(i)
  }

  return (
    <section>
      <div className="p3-barra">
        <p>
          <strong>{resultados.length}</strong> avisos encontrados
        </p>
      </div>

      <div className="p3-grilla">
        {visibles.map((a) => (
          <TarjetaAviso key={a.id} aviso={a} />
        ))}
      </div>

      <div className="p3-paginacion">
        {paginas.map((n) => (
          <button
            key={n}
            className={n === pagina ? 'p3-pagina p3-pagina-activa' : 'p3-pagina'}
            onClick={() => onPagina(n)}
          >
            {n}
          </button>
        ))}
      </div>
    </section>
  )
}

function Pie() {
  return (
    <footer className="p3-pie">
      Universidad de Lima · Campus Monterrico · Av. Javier Prado Este 4600 · tablon@ulima.edu.pe
    </footer>
  )
}

export default function Parte3_1() {
  const [pagina, setPagina] = useState(1)

  return (
    <div className="p3">
      <Cabecera />
      <main className="p3-contenido">
        <Catalogo pagina={pagina} onPagina={setPagina} />
      </main>
      <Pie />
    </div>
  )
}
