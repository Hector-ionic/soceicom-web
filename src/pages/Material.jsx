import { useState, useEffect, useRef } from 'react';
import { Book, FileText, Layout, Wrench, Download } from 'lucide-react';

const RESOURCES = [
  { id: 1, title: 'Guía de Metodología de Investigación', desc: 'Manual completo para estructurar tesis y proyectos de grado.', type: 'PDF', size: '2.4 MB', category: 'Libros', icon: Book, downloads: 342 },
  { id: 2, title: 'Plantilla APA 7ma Edición', desc: 'Plantilla oficial de Word configurada con normas APA.', type: 'DOCX', size: '1.1 MB', category: 'Plantillas', icon: FileText, downloads: 890 },
  { id: 3, title: 'Calculadora de VAN y TIR', desc: 'Herramienta en Excel para evaluación financiera de proyectos.', type: 'XLSX', size: '3.5 MB', category: 'Herramientas', icon: Wrench, downloads: 512 },
  { id: 4, title: 'Presentación: Introducción a la Econometría', desc: 'Diapositivas del primer módulo del curso de econometría.', type: 'PPTX', size: '5.2 MB', category: 'Presentaciones', icon: Layout, downloads: 215 },
  { id: 5, title: 'Base de Datos Macro (2010-2023)', desc: 'Dataset limpio con indicadores macroeconómicos de Bolivia.', type: 'CSV', size: '0.8 MB', category: 'Herramientas', icon: Wrench, downloads: 184 },
  { id: 6, title: 'Formato Artículo Científico', desc: 'Estructura requerida para envíos a la Revista Bitácora.', type: 'DOCX', size: '0.5 MB', category: 'Plantillas', icon: FileText, downloads: 420 },
  { id: 7, title: 'Resumen Fórmulas Estadísticas', desc: 'Formulario rápido para estadística descriptiva e inferencial.', type: 'PDF', size: '1.2 MB', category: 'Libros', icon: Book, downloads: 675 },
  { id: 8, title: 'Plantilla Pitch Deck', desc: 'Presentación para proyectos de emprendimiento.', type: 'PPTX', size: '4.1 MB', category: 'Presentaciones', icon: Layout, downloads: 330 },
];

export default function Material() {
  const [filter, setFilter] = useState('Todos');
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

  const filteredResources = filter === 'Todos' ? RESOURCES : RESOURCES.filter(r => r.category === filter);

  return (
    <div style={{ paddingTop: '100px', paddingBottom: '100px' }}>
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">Material <span className="gradient-text">Digital</span></h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Recursos académicos descargables para tu formación profesional</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {['Todos', 'Libros', 'Presentaciones', 'Plantillas', 'Herramientas'].map(cat => (
            <button 
              key={cat}
              className={`btn ${filter === cat ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-4 animate-on-scroll" ref={ref}>
          {filteredResources.map(resource => {
            const Icon = resource.icon;
            return (
              <div key={resource.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ width: '48px', height: '48px', background: 'var(--surface)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)' }}>
                    <Icon className="gradient-text" size={24} />
                  </div>
                  <span style={{ fontSize: '0.75rem', background: 'var(--surface)', padding: '2px 8px', borderRadius: '4px', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                    {resource.type} • {resource.size}
                  </span>
                </div>
                
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', lineHeight: 1.4 }}>{resource.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.5rem', flexGrow: 1 }}>{resource.desc}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: 'auto' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{resource.downloads} descargas</span>
                  <button className="btn btn-primary" style={{ padding: '0.4rem', borderRadius: '50%', width: '36px', height: '36px' }}>
                    <Download size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
