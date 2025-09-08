import { BrowserRouter, Routes, Navigate, Route } from 'react-router';
import Autenticacion from './pages/Auth/Autenticacion.jsx';
import Panel from './pages/Dashboard/Panel.jsx';
import Tareas from './pages/Task/Tareas.jsx';
import Layout from './layouts/Layout.jsx'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Autenticacion />} />
        <Route element={<Layout />}>
          <Route path="/Panel" element={<Panel />} />
          <Route path="/Task" element={<Tareas />} />
        </Route>
        <Route path="/home" element={<Navigate to="/Panel" />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
