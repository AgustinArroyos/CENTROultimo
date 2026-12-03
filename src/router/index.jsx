// src/router/index.js
import { createBrowserRouter } from 'react-router-dom';
import App from '../App';
import Nosotros from '../pages/Nosotros';
import FormularioAlumno2 from '../pages/FromularioAlumno2';
import Navbar from '../components/Navbar';
import Cursos from '../pages/Cursos';
import CursosDetail from '../pages/CursosDetail';
import { Navigate } from 'react-router-dom';


export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navbar />, // Layout principal con Navbar y Outlet
    children: [
      {
        index: true,
        element: <App />, // Tu página de inicio
      },
      {
        path: 'posts',
        element: <p className="m-24">Sección no disponible.</p>,
      },
      {
        path: 'posts/:id',
        element: <p className="m-24">Sección no disponible.</p>,
      },
      {
        path: 'inscripcion',
        element: <FormularioAlumno2 />,
      },
      {
        path: 'nosotros',
        element: <Nosotros />,
      },
      {
        path: 'cursos',
        element: <Cursos />,
      },
      {
        path: 'cursos/:id',
        element: <CursosDetail />,
      },
      {
        path: 'curso/:id',
        element: <Navigate to="/cursos" replace />
      },
      {
        path: 'prueba',
        element: <p className="m-24">Sección no disponible.</p>,
      },
      {
        path: '*',
        element: <Navigate to="/" replace />, // Redirige al inicio
      }
    ],
  },

  

]);
