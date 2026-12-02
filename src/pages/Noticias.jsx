import { useState, useEffect, useRef } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

export default function Noticias() {
  const [tab, setTab] = useState('Noticias');
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    }, { threshold: 0.1 });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ paddingTop: '100px' }}>
      <div className="container">
        <div className="section-header">
          <h1 className="section-title"><span className="gradient-text">Noticias</span> & Eventos</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Mantente informado sobre las actividades de nuestra sociedad</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem' }}>
          <button className={`btn ${tab === 'Noticias' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setTab('Noticias')}>Noticias</button>
          <button className={`btn ${tab === 'Eventos' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setTab('Eventos')}>Eventos</button>
        </div>

        <div className="grid-3 animate-on-scroll" ref={ref}>
          {[1, 2, 3, 4, 5, 6].map(item => (
            <div key={item} className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ height: '200px', background: item % 2 === 0 ? 'var(--gradient)' : 'var(--surface)', borderBottom: '1px solid var(--border)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>
                  {tab}
                </div>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-light)', marginBottom: '1rem', fontSize: '0.9rem', fontWeight: 500 }}>
                  <Calendar size={16} /> <span>{item + 10} de Octubre, 2024</span>
                </div>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>
                  {tab === 'Noticias' 
                    ? `Publicación de nueva investigación sobre mercado local parte ${item}`
                    : `Taller presencial: Análisis de datos con R y Python edición ${item}`}
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                  Leer más <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
