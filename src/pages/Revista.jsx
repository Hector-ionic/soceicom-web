import { useEffect, useRef } from 'react';
import { BookOpen, Download, ExternalLink, Calendar, FileText, Link as LinkIcon } from 'lucide-react';

export default function Revista() {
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
          <h1 className="section-title">Revista <span className="gradient-text">Bitácora</span></h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Publicación académica de la Sociedad Científica de Estudiantes de Ingeniería Comercial</p>
        </div>

        <div className="glass-card" style={{ marginBottom: '4rem', background: 'rgba(196, 40, 108, 0.05)', borderLeft: '4px solid var(--primary)' }}>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '300px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <BookOpen className="gradient-text" /> 
                Información Editorial
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}><strong>ISSN:</strong> 2311-384X (Mock)</p>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}><strong>Periodicidad:</strong> Semestral</p>
              <p style={{ color: 'var(--text-secondary)' }}><strong>Indexación:</strong> En proceso</p>
            </div>
            <div style={{ flex: 1, minWidth: '300px', background: 'var(--bg)', padding: '1.5rem', borderRadius: '12px', border: '1px dashed var(--border)' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)', marginBottom: '0.5rem' }}>
                <LinkIcon size={18} /> Enlaces Permanentes
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Todas las ediciones de la Revista Bitácora cuentan con URLs fijas y permanentes diseñadas específicamente para asegurar su validez en procesos de acreditación académica y citación científica.
              </p>
            </div>
          </div>
        </div>

        <div className="grid-3 animate-on-scroll" ref={ref}>
          {[1, 2, 3, 4, 5, 6].map(item => (
            <div key={item} className="glass-card revista-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '280px', background: 'var(--gradient)', borderRadius: '12px', marginBottom: '1.5rem', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.3)' }}></div>
                <BookOpen size={64} color="rgba(255,255,255,0.8)" style={{ zIndex: 1 }} />
                <div style={{ position: 'absolute', bottom: '1rem', left: '1rem', right: '1rem', zIndex: 1, textAlign: 'center' }}>
                  <span style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', color: 'white', padding: '6px 16px', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 600 }}>
                    Vol. {Math.ceil((7-item)/2)} - Edición {7-item}
                  </span>
                </div>
              </div>
              
              <h3 style={{ marginBottom: '1rem', fontSize: '1.3rem' }}>Edición {7-item} - Vol. {Math.ceil((7-item)/2)}</h3>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <Calendar size={16} /> <span>{2024 - Math.floor(item/2)}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <FileText size={16} /> <span>{8 + item} artículos</span>
                </div>
              </div>
              
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1, fontSize: '0.95rem' }}>
                Investigaciones sobre economía conductual, impacto de la tecnología en mercados emergentes y optimización de procesos.
              </p>
              
              <div style={{ background: 'var(--bg)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid var(--border)' }}>
                <span style={{ color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  soceicom.com/revista/vol{Math.ceil((7-item)/2)}-ed{7-item}
                </span>
                <LinkIcon size={14} color="var(--primary-light)" />
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-primary" style={{ flex: 1, padding: '0.5rem' }}>
                  <ExternalLink size={18} /> Leer
                </button>
                <button className="btn btn-secondary" style={{ flex: 1, padding: '0.5rem' }}>
                  <Download size={18} /> PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
