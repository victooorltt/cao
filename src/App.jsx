import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './Layout'; // Tu archivo Layout.jsx
import Home from './pages/Home'; // Tu archivo Home.jsx
import Contacto from './pages/Contacto'; // Tu archivo Contacto.jsx
import Padel from './pages/Padel'; // Tu archivo Padel.jsx
import Tenis from './pages/Tenis'; // Tu archivo Tenis.jsx
import CalendarioSemanal from './pages/CalendarioSemanal'; // Tu archivo CalendarioSemanal.jsx

import ScrollToTop from './components/ui/ScrollToTop'; // Componente para scroll al top

// Importa aquí el resto de páginas (Tenis, Padel...)

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* La página principal */}
          <Route index element={<Home />} />
          
          {/* Las otras páginas */}
          <Route path="contacto" element={<Contacto />} />
          { <Route path="tenis" element={<Tenis />} /> }
          { <Route path="padel" element={<Padel />} /> }
          { <Route path="plazas" element={<CalendarioSemanal />} /> }
        </Route>
      </Routes>
    </Router>
  );
}

export default App;