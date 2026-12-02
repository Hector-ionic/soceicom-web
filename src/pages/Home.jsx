import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, BookOpen, Play, Calendar } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Hero from '../components/Hero';

// Helper component for animated sections
function AnimatedSection({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
      transition={{ duration: 0.8, delay: delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const [stats, setStats] = useState({ members: 0, courses: 0, pubs: 0, years: 0 });
  
  useEffect(() => {
    if (isStatsInView) {
      let count = 0;
      const interval = setInterval(() => {
        count += 1;
        setStats({
          members: Math.min(count * 5, 150),
          courses: Math.min(count, 25),
          pubs: Math.min(Math.floor(count/2), 12),
          years: Math.min(Math.floor(count/3), 8)
        });
        if (count >= 30) clearInterval(interval);
      }, 50);
    }
  }, [isStatsInView]);

  return (
    <>
      <Hero />

      {/* Acerca de Nosotros */}
      <section className="section about-section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <AnimatedSection>
              <h2 className="section-title">Acerca de <span className="gradient-text">Nosotros</span></h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                Somos un grupo de estudiantes apasionados por la investigación y el aprendizaje continuo en el ámbito de la Ingeniería Comercial. Nuestra sociedad científica se enfoca en generar espacios de colaboración donde los estudiantes puedan aplicar los conocimientos adquiridos en las aulas, desarrollar nuevas habilidades y contribuir con investigaciones de relevancia para el entorno económico y empresarial.
              </p>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <motion.div 
                className="glow-card" 
                style={{ height: '300px', background: 'var(--gradient)', opacity: 0.9, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div style={{ position: 'absolute', inset: 0, background: 'url(https://soceicom.com/wp-content/uploads/2024/09/FotoI.jpg) center/cover', opacity: 0.4, mixBlendMode: 'overlay' }}></div>
                <h3 style={{ color: 'white', zIndex: 2, fontSize: '2rem', textShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>El Equipo SOCEICOM</h3>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Misión y Visión */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <div className="grid-2">
            <AnimatedSection delay={0.1}>
              <div className="glow-card">
                <div style={{ background: 'rgba(196, 40, 108, 0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: '0 0 20px rgba(196, 40, 108, 0.2)' }}>
                  <Target size={32} className="gradient-text" />
                </div>
                <h3>Nuestra Misión</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Fomentar el interés por la ciencia y la investigación entre los estudiantes de Ingeniería Comercial, brindando un espacio de aprendizaje y colaboración donde puedan desarrollar sus habilidades científicas y académicas.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.3}>
              <div className="glow-card">
                <div style={{ background: 'rgba(108, 59, 244, 0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: '0 0 20px rgba(108, 59, 244, 0.2)' }}>
                  <Eye size={32} color="var(--accent)" />
                </div>
                <h3>Nuestra Visión</h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Ser una sociedad científica de referencia en el ámbito de la Ingeniería Comercial, reconocida por su excelencia académica, por su aporte al conocimiento y por su impacto en la comunidad empresarial.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container">
          <div className="grid-4" style={{ textAlign: 'center' }} ref={statsRef}>
            {[
              { label: 'Miembros Activos', count: stats.members },
              { label: 'Cursos Realizados', count: stats.courses },
              { label: 'Publicaciones', count: stats.pubs },
              { label: 'Años de Trayectoria', count: stats.years },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="stat-item glass-card">
                  <div className="stats-number gradient-text" style={{ fontSize: '3rem', fontWeight: 'bold' }}>{stat.count}+</div>
                  <div>{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Última Edición Revista */}
      <section className="section" style={{ background: 'var(--surface)' }}>
        <div className="container">
          <AnimatedSection className="section-header">
            <h2 className="section-title">Revista <span className="gradient-text">Bitácora</span></h2>
            <p>Descubre nuestras últimas publicaciones académicas</p>
          </AnimatedSection>
          
          <div className="grid-3">
            {[1, 2, 3].map((item, index) => (
              <AnimatedSection key={item} delay={index * 0.2}>
                <motion.div 
                  className="glow-card"
                  whileHover={{ y: -10, scale: 1.02 }}
                >
                  <div style={{ height: '200px', background: 'var(--gradient)', borderRadius: '12px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.9, position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)' }}></div>
                    <BookOpen size={48} color="white" style={{ zIndex: 2, filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.5))' }} />
                  </div>
                  <h3>Vol. {4-item} - Edición {item}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                    <Calendar size={16} /> <span>Octubre 2023</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Análisis económico, marketing estratégico y finanzas corporativas.</p>
                  <Link to="/revista" className="btn btn-secondary" style={{ width: '100%' }}>Leer más</Link>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
          
          <AnimatedSection delay={0.6} style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/revista" className="btn btn-primary">Ver todas las ediciones</Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Podcast Preview */}
      <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
        <motion.div 
          style={{ position: 'absolute', right: '-10%', top: '20%', width: '500px', height: '500px', background: 'var(--primary)', filter: 'blur(150px)', opacity: 0.1, zIndex: -1, borderRadius: '50%' }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <AnimatedSection>
              <motion.div 
                className="glow-card" 
                style={{ background: 'var(--gradient)', color: 'white', padding: '3rem', textAlign: 'center', border: 'none' }}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <motion.div 
                  className="play-btn" 
                  style={{ margin: '0 auto 2rem', background: 'white', color: 'var(--primary)', width: '80px', height: '80px', boxShadow: '0 0 30px rgba(255,255,255,0.3)', cursor: 'pointer' }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Play size={40} fill="currentColor" style={{ marginLeft: '5px' }} />
                </motion.div>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Ep. 12: Innovación y Emprendimiento</h3>
                <p style={{ opacity: 0.9 }}>45:30 min • Con Ing. Roberto Siles</p>
              </motion.div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2} style={{ padding: '2rem' }}>
              <h2 className="section-title">Podcasts <span className="gradient-text">SOCEICOM</span></h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Escucha nuestras conversaciones con expertos, docentes y estudiantes sobre temas relevantes en economía, negocios, tecnología e investigación. Un espacio para aprender y debatir.
              </p>
              <Link to="/podcasts" className="btn btn-primary">Ver todos los episodios</Link>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
