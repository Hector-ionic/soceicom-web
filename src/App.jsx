import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import Cursos from './pages/Cursos';
import Noticias from './pages/Noticias';
import Revista from './pages/Revista';
import Podcasts from './pages/Podcasts';
import Conocenos from './pages/Conocenos';
import Material from './pages/Material';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/noticias" element={<Noticias />} />
          <Route path="/revista" element={<Revista />} />
          <Route path="/podcasts" element={<Podcasts />} />
          <Route path="/conocenos" element={<Conocenos />} />
          <Route path="/material" element={<Material />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
