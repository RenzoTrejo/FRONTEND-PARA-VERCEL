import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Parte1 from './Componentes/parte1';
import Parte1_1 from './Componentes/parte1_1';
import Parte1_2 from './Componentes/parte1_2';

import MisAcuerdos from './Componentes/Historia5/parte5_3';
import CoordinarEntrega from './Componentes/Historia5/parte5_2';
import DetalleAcuerdo from './Componentes/Historia5/parte5_4';
import Parte1_4 from './Componentes/parte1_4';
import Parte1_3 from './Componentes/parte1_3';
import Parte3_F from './Componentes/Historia 3/parte3_final';
import Parte4 from './Componentes/parte4';
import RutaAdmin from './Componentes/RutaAdmin';
import Parte1_6 from './Componentes/parte1_6';
import Parte2 from './Componentes/parte2';
import Parte6 from './Componentes/parte6';
import AdministradorPunto7 from './Componentes/AdministradorPunto7';


function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Landing Page (Inicio) */}
          <Route path="/" element={<Parte1 />} />

          {/* Rutas */}
          <Route path="/op1" element={<Parte1 />} />
          <Route path="/op2" element={<Parte1 />} />
          <Route path="/op3" element={<Parte1 />} />
          <Route path="/op4" element={<Parte1 />} />
          <Route path="/op5" element={<Parte1_1 />} />
          <Route path="/op6" element={<Parte1_2 />} />
          <Route path="/buscar" element={<Parte1 />} />

          <Route element={<Parte3_F />}>
            <Route path="/verCatalogo" />
            <Route path="/aviso/:id" />
            <Route path="/vendedor/:nombre" />
            <Route path="/favoritos" />
          </Route>

          <Route path="/registro" element={<Parte1_2 />} />
          <Route path="/crear-cuenta2" element={<Parte1_2 />} />
          <Route path="/cancelar1" element={<Parte1 />} />
      

          {/* rutas de historia 5 */}
          <Route path="/acuerdos" element={<MisAcuerdos/>} />
          <Route path="/detalle-acuerdo/:idAcuerdo" element={<DetalleAcuerdo/>}/>
          <Route path="/coordinar-encuentro" element={<CoordinarEntrega/>}/>
          <Route path="/coordinar-encuentro/:idAcuerdo" element={<CoordinarEntrega/>}/>
          <Route path="/detalle-acuerdo" element={<DetalleAcuerdo/>}/>
          <Route path="/mi-cuenta" element={<Parte1_4 />} />
          <Route path="/recuperar-contrasena" element={<Parte1_3 />} />
          <Route path="/ofertas" element={<Parte4 />} />

          {/* Historia 6: reputación */}
          <Route path="/calificaciones" element={<Parte6 />} />
          <Route path="/historia6/*" element={<Parte6 />} />


          <Route path="/mis-publicaciones/*" element={<Parte2 />} />
          
          <Route element={<RutaAdmin />}>
            <Route path="/reportes" element={<AdministradorPunto7 />} />
            <Route path="/reportes/detalle" element={<AdministradorPunto7 />} />
            <Route path="/usuarios" element={<AdministradorPunto7 />} />
            <Route path="/tablero-metricas" element={<AdministradorPunto7 />} />
            <Route path="/categorias-cursos" element={<AdministradorPunto7 />} />
            
          </Route>
          <Route path="*" element={<Parte1_6 />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
