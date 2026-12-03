import { HashRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import Layout from "./components/Layout";
import Inicio from "./pages/Inicio";
import ElLibro from "./pages/ElLibro";
import Personajes from "./pages/Personajes";
import Personaje from "./pages/Personaje";
import TerraOblita from "./pages/TerraOblita";
import Lectura from "./pages/Lectura";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/el-libro" element={<ElLibro />} />
          <Route path="/personajes" element={<Personajes />} />
          <Route path="/personajes/:id" element={<Personaje />} />
          <Route path="/terra-oblita" element={<TerraOblita />} />
          <Route path="/leer" element={<Lectura />} />

          {/* Direcciones de versiones anteriores */}
          <Route path="/primeras-paginas" element={<Navigate to="/leer" replace />} />
          <Route path="/despues-de-leer" element={<Navigate to="/personajes" replace />} />
          <Route path="/mundo" element={<Navigate to="/terra-oblita" replace />} />
          <Route path="/codice" element={<Navigate to="/terra-oblita" replace />} />
          <Route path="/heroes" element={<Navigate to="/personajes" replace />} />
          <Route path="/heroes/:id" element={<HeroeAntiguo />} />
          <Route path="/vigilia" element={<Navigate to="/" replace />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

function HeroeAntiguo() {
  const { id } = useParams();
  return <Navigate to={`/personajes/${id}`} replace />;
}

export default App;
