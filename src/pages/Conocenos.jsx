import { useEffect, useRef } from 'react';
import { Mail, Award, Lightbulb, Users, Shield } from 'lucide-react';
import { FaLinkedin, FaTwitter } from 'react-icons/fa';

const TEAM = [
  { id: 1, name: 'Andrea Vargas', role: 'Presidenta', bio: 'Liderar la sociedad hacia nuevos horizontes y fortalecer alianzas institucionales.', init: 'AV' },
  { id: 2, name: 'Carlos Mendoza', role: 'Vicepresidente', bio: 'Coordinar proyectos de investigación y apoyar la gestión directiva general.', init: 'CM' },
  { id: 3, name: 'Lucía Rojas', role: 'Dir. Académico', bio: 'Diseñar programas de formación y organizar talleres especializados.', init: 'LR' },
  { id: 4, name: 'Mateo Quispe', role: 'Dir. Comunicación', bio: 'Gestionar la imagen corporativa, redes sociales y medios de difusión.', init: 'MQ' },
  { id: 5, name: 'Valeria Flores', role: 'Dir. Investigación', bio: 'Promover la producción científica y la publicación en la Revista Bitácora.', init: 'VF' },
  { id: 6, name: 'Diego Aliaga', role: 'Secretario General', bio: 'Administrar recursos, logística de eventos y coordinación interna.', init: 'DA' },
];

export default function Conocenos() {
  const historyRef = useRef(null);
  const teamRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    }, { threshold: 0.1 });
    
    if (historyRef.current) observer.observe(historyRef.current);
    if (teamRef.current) observer.observe(teamRef.current);
    
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ paddingTop: '100px' }}>
      <div className="container">
        <div className="section-header">
          <h1 className="section-title"><span className="gradient-text">Conócenos</span></h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>El equipo y la historia detrás de SOCEICOM-UMSS</p>
        </div>

        {/* Historia */}
        <section className="glass-card animate-on-scroll" ref={historyRef} style={{ marginBottom: '5rem', padding: '3rem' }}>
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Nuestra Historia</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1rem', lineHeight: 1.8 }}>
                Fundada hace más de 8 años en la Universidad Mayor de San Simón (UMSS), la Sociedad Científica de Estudiantes de Ingeniería Comercial (SOCEICOM) nació con el propósito de llenar un vacío en la formación puramente teórica.
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.8 }}>
                Desde entonces, hemos organizado decenas de congresos, publicado múltiples ediciones de nuestra revista y formado a cientos de estudiantes que hoy son profesionales destacados en Bolivia y el mundo.
              </p>
            </div>
            <div className="grid-2" style={{ gap: '1rem' }}>
              <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: 'var(--surface)' }}>
                <Award className="gradient-text" size={32} style={{ margin: '0 auto 1rem' }} />
                <h4 style={{ marginBottom: '0.5rem' }}>Excelencia</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>Rigor académico</p>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: 'var(--surface)' }}>
                <Lightbulb className="gradient-text" size={32} style={{ margin: '0 auto 1rem' }} />
                <h4 style={{ marginBottom: '0.5rem' }}>Innovación</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>Nuevas ideas</p>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: 'var(--surface)' }}>
                <Users className="gradient-text" size={32} style={{ margin: '0 auto 1rem' }} />
                <h4 style={{ marginBottom: '0.5rem' }}>Colaboración</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>Trabajo en equipo</p>
              </div>
              <div className="glass-card" style={{ padding: '1.5rem', textAlign: 'center', background: 'var(--surface)' }}>
                <Shield className="gradient-text" size={32} style={{ margin: '0 auto 1rem' }} />
                <h4 style={{ marginBottom: '0.5rem' }}>Integridad</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>Ética profesional</p>
              </div>
            </div>
          </div>
        </section>

        {/* Equipo */}
        <div className="section-header" style={{ marginBottom: '3rem' }}>
          <h2>Mesa <span className="gradient-text">Directiva</span></h2>
        </div>

        <div className="grid-3 animate-on-scroll" ref={teamRef}>
          {TEAM.map(member => (
            <div key={member.id} className="glass-card team-card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
              <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'var(--gradient)', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 700, color: 'white', border: '4px solid var(--surface)', boxShadow: '0 8px 16px rgba(0,0,0,0.2)', transition: 'all 0.3s' }}>
                {member.init}
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.25rem' }}>{member.name}</h3>
              <p style={{ color: 'var(--primary-light)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1rem' }}>{member.role}</p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', lineHeight: 1.6, height: '65px' }}>
                {member.bio}
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                <a href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}><FaLinkedin size={18} /></a>
                <a href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}><FaTwitter size={18} /></a>
                <a href="#" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}><Mail size={18} /></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
