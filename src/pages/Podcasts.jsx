import { useEffect, useRef, useState } from 'react';
import { Play, Headphones, Clock, Calendar } from 'lucide-react';

export default function Podcasts() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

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
    <div style={{ paddingTop: '100px', paddingBottom: '100px' }}>
      <div className="container">
        <div className="section-header">
          <h1 className="section-title"><span className="gradient-text">Podcasts</span> SOCEICOM</h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Conversaciones sobre ciencia, economía e innovación</p>
        </div>

        {/* Featured Episode */}
        <div className="glass-card animate-on-scroll" ref={ref} style={{ padding: 0, overflow: 'hidden', marginBottom: '4rem' }}>
          <div className="grid-2" style={{ gap: 0 }}>
            <div style={{ background: 'var(--gradient)', padding: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>
                NUEVO EPISODIO
              </div>
              <button 
                onClick={() => setPlaying(!playing)}
                style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'white', color: 'var(--primary)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginBottom: '2rem', animation: playing ? 'none' : 'pulseGlow 2s infinite' }}
              >
                <Play size={40} fill="currentColor" style={{ marginLeft: '6px' }} />
              </button>
              <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '1rem' }}>Ep. 12: Innovación y Emprendimiento en Bolivia</h2>
              <div style={{ display: 'flex', gap: '1.5rem', opacity: 0.9 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16} /> 45:30 min</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={16} /> Hoy</span>
              </div>
            </div>
            
            <div style={{ padding: '3rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Sobre este episodio</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.8 }}>
                En este episodio conversamos con el Ing. Roberto Siles sobre los desafíos y oportunidades para los nuevos emprendedores en el contexto económico actual de Bolivia. Analizamos casos de éxito y el rol de la universidad en la formación de líderes.
              </p>
              <div>
                <strong>Invitado:</strong> Ing. Roberto Siles (CEO TechBol)
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <strong>Host:</strong> Andrea Vargas (Vicepresidenta SOCEICOM)
              </div>
            </div>
          </div>
        </div>

        {/* Episode List */}
        <div className="grid-3" style={{ gridTemplateColumns: '2fr 1fr' }}>
          <div>
            <h3 style={{ marginBottom: '2rem', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Headphones className="gradient-text" /> Episodios Anteriores
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[11, 10, 9, 8, 7].map(ep => (
                <div key={ep} className="glass-card" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center', transition: 'all 0.2s', cursor: 'pointer' }}>
                  <button style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--surface)', color: 'var(--primary)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                    <Play size={24} fill="currentColor" style={{ marginLeft: '4px' }} />
                  </button>
                  <div style={{ flexGrow: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--primary-light)', fontWeight: 600, fontSize: '0.9rem' }}>Episodio {ep}</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Hace {12-ep} semanas</span>
                    </div>
                    <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                      {ep % 2 === 0 ? 'Econometría aplicada a mercados financieros' : 'El futuro del marketing digital con IA'}
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '400px' }}>
                      Un análisis profundo sobre las nuevas tendencias y cómo los ingenieros comerciales pueden adaptarse.
                    </p>
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.25rem', flexShrink: 0 }}>
                    <Clock size={14} /> 3{ep}:00
                  </div>
                </div>
              ))}
            </div>
            
            <button className="btn btn-secondary" style={{ width: '100%', marginTop: '2rem' }}>Cargar más episodios</button>
          </div>
          
          <div>
            <div className="glass-card" style={{ position: 'sticky', top: '100px' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Escúchanos en</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <a href="#" className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>Spotify</a>
                <a href="#" className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>Apple Podcasts</a>
                <a href="#" className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>YouTube</a>
                <a href="#" className="btn btn-secondary" style={{ justifyContent: 'flex-start' }}>Google Podcasts</a>
              </div>
              
              <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '2rem 0' }} />
              
              <h4 style={{ marginBottom: '1rem' }}>Suscríbete</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>Recibe una notificación cuando publiquemos un nuevo episodio.</p>
              <input type="email" placeholder="Tu correo electrónico" style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text-primary)', marginBottom: '1rem', outline: 'none' }} />
              <button className="btn btn-primary" style={{ width: '100%' }}>Suscribirse</button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Player (mock) */}
      {playing && (
        <div className="podcast-player">
          <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button className="play-btn" onClick={() => setPlaying(false)} style={{ width: '40px', height: '40px', animation: 'none' }}>
              <div style={{ width: '12px', height: '12px', background: 'white', borderRadius: '2px' }}></div>
            </button>
            <div style={{ flexGrow: 1 }}>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '4px' }}>Ep. 12: Innovación y Emprendimiento en Bolivia</div>
              <div style={{ width: '100%', height: '4px', background: 'var(--bg)', borderRadius: '2px', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, height: '100%', width: '30%', background: 'var(--gradient)', borderRadius: '2px' }}></div>
              </div>
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontVariantNumeric: 'tabular-nums' }}>
              15:20 / 45:30
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
