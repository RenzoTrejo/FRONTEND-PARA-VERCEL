import React from 'react';
import './parte1.css';
import { Link } from 'react-router-dom';
// Importación de imágenes
import estudiantesImg from '../imagenes/Estudiantes_intercambiando_Libros.jpg';
import librosImg from '../imagenes/Libros.jpg';
import calculadoraImg from '../imagenes/calculadora.jpg';
import dibujoImg from '../imagenes/herramientas_dibujo.jpg';
import apuntesImg from '../imagenes/apuntes_guias.png';
import laptopImg from '../imagenes/laptop.jpg';
import uniformesImg from '../imagenes/uniformes.jpg';
import laboratorioImg from '../imagenes/material_laboratorio.jpg';
import stewartImg from '../imagenes/calculo_stewart.jpg';
import calculadoraWizImg from '../imagenes/calculadora_wiz.webp';
import escalimetroImg from '../imagenes/escalimetro.jpg';
import apuntesContabilidadImg from '../imagenes/apuntes.jpg';

function Parte1() {
    return (
        <div className="contenedor">

            <div className="contenedor-superior">
                <div className="contenedor-contenido">
                    <div className="contenedor-texto">
                        <h1>Lo que a un compañero le sobra,<br />a ti te sirve este ciclo</h1>
                        <p className="descripcion">
                            Libros, calculadoras e instrumentos de segunda mano publicados por
                            estudiantes de la Universidad de Lima. Oferta, acuerda y recoge dentro del campus.
                        </p>

                        {/* Barra de búsqueda */}
                        <div className="barra-busqueda">
                            <input type="text" className="texto-busqueda" placeholder="¿Qué estás buscando? Ej. Stewart Cálculo" />
                            <nav className="boton-busqueda">
                                <Link to="/buscar" className="buscar">Buscar</Link>
                            </nav>
                        </div>

                        {/* Números y estadísticas */}
                        <div className="numeros-items">
                            <div className="num-item">
                                <h2><strong>1,248</strong></h2>
                                <span>avisos activos</span>
                            </div>
                            <div className="num-item">
                                <h2><strong>S/ 62</strong></h2>
                                <span>precio mediano</span>
                            </div>
                            <div className="num-item">
                                <h2><strong>4.8</strong></h2>
                                <span>reputación media</span>
                            </div>
                        </div>
                    </div>

                    {/* Imagen a la derecha */}
                    <div className="contenedor-imagen-contenedor">
                        <img className="imagen-estudiantes" src={estudiantesImg} alt="Estudiantes intercambiando libros" />
                    </div>
                </div>
            </div>

            {/* SECCIÓN INFERIOR */}
            <div className="contenedor-inferior">

                {/* Categorías Destacadas */}
                <p className="subtitulo-inferior-pequeño">CATEGORÍAS DESTACADAS</p>

                <div className="contenedor-categorias">
                    <div className="contenedor-1">
                        <div className="contenedor-imagen1">
                            <img className="libros" src={librosImg} alt="Libros" />
                        </div>
                        <p><strong>Libros de texto</strong></p>
                    </div>

                    <div className="contenedor-2">
                        <div className="contenedor-imagen2">
                            <img className="calculadora" src={calculadoraImg} alt="Calculadora" />
                        </div>
                        <p><strong>Calculadoras</strong></p>
                    </div>

                    <div className="contenedor-3">
                        <div className="contenedor-imagen3">
                            <img className="instrumento-dibujo" src={dibujoImg} alt="Instrumento de dibujo" />
                        </div>
                        <p><strong>Instrumentos de dibujo</strong></p>
                    </div>

                    <div className="contenedor-4">
                        <div className="contenedor-imagen4">
                            <img className="Apuntes-guias" src={apuntesImg} alt="Apuntes" />
                        </div>
                        <p><strong>Apuntes y guías</strong></p>
                    </div>

                    <div className="contenedor-5">
                        <div className="contenedor-imagen5">
                            <img className="Laptops" src={laptopImg} alt="Laptops" />
                        </div>
                        <p><strong>Laptops y accesorios</strong></p>
                    </div>

                    <div className="contenedor-6">
                        <div className="contenedor-imagen6">
                            <img className="Uniformes" src={uniformesImg} alt="Uniformes" />
                        </div>
                        <p><strong>Uniformes y mandiles</strong></p>
                    </div>

                    <div className="contenedor-7">
                        <div className="contenedor-imagen7">
                            <img className="materiales" src={laboratorioImg} alt="Material de laboratorio" />
                        </div>
                        <p><strong>Material de laboratorio</strong></p>
                    </div>
                </div>

                {/* Encabezado Avisos */}
                <div className="encabezado-avisos">
                    <h3><strong>Avisos recientes</strong></h3>
                    <Link className="ver-catalogo" to="/verCatalogo">Ver todo el catálogo →</Link>
                </div>

                {/* Avisos */}
                <div className="contenedor-avisos">
                    {/* Aviso 1 */}
                    <div className="contenedor-avisos1">
                        <div className="contenedor-imagen-aviso">
                            <img src={stewartImg} alt="Cálculo Stewart" />
                        </div>
                        <div className="info-aviso">
                            <p><strong>Cálculo de una variable — Stewart</strong></p>
                            <h3><strong>S/ 95.00</strong></h3>
                            <p className="descripcion-avisos1">Muy buen estado · Cálculo I</p>
                        </div>
                    </div>

                    {/* Aviso 2 */}
                    <div className="contenedor-avisos2">
                        <div className="contenedor-imagen-aviso">
                            <img src={calculadoraWizImg} alt="Calculadora ClassWiz" />
                        </div>
                        <div className="info-aviso">
                            <p><strong>Calculadora ClassWiz fx-991</strong></p>
                            <h3><strong>S/ 120.00</strong></h3>
                            <p className="descripcion-avisos2">Como nueva · Física II</p>
                        </div>
                    </div>

                    {/* Aviso 3 */}
                    <div className="contenedor-avisos3">
                        <div className="contenedor-imagen-aviso">
                            <img src={escalimetroImg} alt="Escuadras y escalímetro" />
                        </div>
                        <div className="info-aviso">
                            <p><strong>Escuadras y escalímetro Faber</strong></p>
                            <h3><strong>S/ 38.00</strong></h3>
                            <p className="descripcion-avisos3">Buen estado · Dibujo Técnico</p>
                        </div>
                    </div>

                    {/* Aviso 4 */}
                    <div className="contenedor-avisos4">
                        <div className="contenedor-imagen-aviso">
                            <img src={apuntesContabilidadImg} alt="Apuntes de Contabilidad" />
                        </div>
                        <div className="info-aviso">
                            <p><strong>Apuntes de Contabilidad General</strong></p>
                            <h3><strong>S/ 25.00</strong></h3>
                            <p className="descripcion-avisos4">Con marcas de uso</p>
                        </div>
                    </div>
                </div>




                {/* Pasos de Funcionamiento */}
                <ol className="lista-pasos">
                    <li>
                        <div className="paso-contenido">
                            <strong>Publica tu aviso</strong>
                            <p>Sube fotografías, indica el estado del producto y tu precio pedido.</p>
                        </div>
                    </li>

                    <li>
                        <div className="paso-contenido">
                            <strong>Recibe y negocia ofertas</strong>
                            <p>Acepta, rechaza o contraoferta desde el hilo de negociación.</p>
                        </div>
                    </li>

                    <li>
                        <div className="paso-contenido">
                            <strong>Coordinen la entrega</strong>
                            <p>Elijan punto y horario en el campus y confirmen la entrega.</p>
                        </div>
                    </li>
                </ol>

            </div>
        </div>
    );
}

export default Parte1;