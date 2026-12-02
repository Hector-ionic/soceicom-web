import { useState, useEffect, useRef } from 'react';
import { BookOpen, BarChart3, TrendingUp, Code, Brain, Users, Clock } from 'lucide-react';

const COURSES = [
  { id: 1, title: 'Estadística Aplicada', desc: 'Domina las herramientas estadísticas esenciales con SPSS y R.', duration: '4 semanas', level: 'Básico', icon: BarChart3, category: 'Estadística' },
  { id: 2, title: 'Investigación de Operaciones', desc: 'Modelos de optimización y decisión empresarial.', duration: '6 semanas', level: 'Avanzado', icon: TrendingUp, category: 'Investigación' },
  { id: 3, title: 'Econometría Básica', desc: 'Análisis econométrico para la toma de decisiones financieras.', duration: '5 semanas', level: 'Intermedio', icon: BookOpen, category: 'Economía' },
  { id: 4, title: 'Python para Economistas', desc: 'Programación y análisis de datos enfocados en economía.', duration: '8 semanas', level: 'Básico', icon: Code, category: 'Tecnología' },
  { id: 5, title: 'Cadenas de Markov', desc: 'Modelos estocásticos aplicados a los negocios.', duration: '3 semanas', level: 'Avanzado', icon: Brain, category: 'Estadística' },
  { id: 6, title: 'Liderazgo y Gestión', desc: 'Habilidades directivas blandas para ingenieros comerciales.', duration: '4 semanas', level: 'Todos', icon: Users, category: 'Economía' },
];

export default function Cursos() {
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

  const filteredCourses = filter === 'Todos' ? COURSES : COURSES.filter(c => c.category === filter);

  return (
    <div style={{ paddingTop: '100px' }}>
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">Nuestros <span className="gradient-text">Cursos</span></h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Programas de formación diseñados para potenciar tus habilidades</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
          {['Todos', 'Estadística', 'Economía', 'Investigación', 'Tecnología'].map(cat => (
            <button 
              key={cat}
              className={`btn ${filter === cat ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid-3 animate-on-scroll" ref={ref}>
          {filteredCourses.map(course => {
            const Icon = course.icon;
            return (
              <div key={course.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ width: '50px', height: '50px', background: 'rgba(196,40,108,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <Icon className="gradient-text" size={28} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '0.8rem', background: 'var(--surface)', padding: '4px 12px', borderRadius: '20px', border: '1px solid var(--border)' }}>{course.category}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--primary-light)' }}>Nivel {course.level}</span>
                </div>
                <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>{course.title}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', flexGrow: 1 }}>{course.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                  <Clock size={16} /> <span>Duración: {course.duration}</span>
                </div>
                <button className="btn btn-secondary" style={{ width: '100%' }}>Ver detalles</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
