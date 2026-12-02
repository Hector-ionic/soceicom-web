import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import { FaFacebook, FaYoutube, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top"></div>
      <div className="container">
        <div className="footer-grid">
          
          <div className="footer-section">
            <div className="footer-logo gradient-text">SOCEICOM</div>
            <p className="footer-desc">
              Promoviendo la excelencia académica y la investigación en Ingeniería Comercial desde las aulas universitarias.
            </p>
            <div className="footer-social">
              <a href="#" className="social-icon"><FaFacebook size={20} /></a>
              <a href="#" className="social-icon"><FaYoutube size={20} /></a>
              <a href="#" className="social-icon"><FaInstagram size={20} /></a>
              <a href="#" className="social-icon"><Mail size={20} /></a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Enlaces Rápidos</h4>
            <ul className="footer-links">
              <li><Link to="/">Inicio</Link></li>
              <li><Link to="/cursos">Cursos</Link></li>
              <li><Link to="/noticias">Noticias & Eventos</Link></li>
              <li><Link to="/conocenos">Conócenos</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Recursos</h4>
            <ul className="footer-links">
              <li><Link to="/revista">Revista Bitácora</Link></li>
              <li><Link to="/podcasts">Podcasts</Link></li>
              <li><Link to="/material">Material Digital</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contacto</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                <Mail size={16} className="gradient-text" style={{flexShrink: 0}} />
                <span>soceicom.umss@gmail.com</span>
              </li>
              <li style={{ display: 'flex', gap: '8px' }}>
                <MapPin size={16} className="gradient-text" style={{flexShrink: 0}} />
                <span>Cochabamba, Bolivia<br/>UMSS - Facultad de Ciencias Económicas</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} SOCEICOM-UMSS. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
