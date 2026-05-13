import { useState } from 'react';
import { DesignCarousel, CategoryPills, FAQList, Icon } from '../components';
import { DESIGNS, TESTIMONIALS } from '../data';

export default function HomePage({ onGoCustomizer, onGoCatalog }) {
  const [cat, setCat] = useState('all');
  const [favs, setFavs] = useState(new Set());

  const shown = cat === 'all' ? DESIGNS : DESIGNS.filter(d => d.category === cat);
  const toggleFav = id => setFavs(prev => {
    const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s;
  });

  return (
    <main className="page-fade-enter">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="hero-eyebrow">
              <Icon name="sparkles" size={12} />
              Estampado DTF Premium · Argentina
            </span>
            <h1>Estampá<br /><em>lo que se te canta.</em></h1>
            <p className="lead">
              Elegí un diseño, sumá tu prenda favorita y recibilo en tu casa.
              Pedís por WhatsApp, te respondemos en minutos.
            </p>
            <div className="hero-cta-row">
              <button className="btn btn--primary btn--lg" onClick={onGoCatalog}>
                Ver diseños →
              </button>
              <button
                className="btn btn--secondary btn--lg"
                onClick={() => document.getElementById('como-funciona')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Cómo funciona
              </button>
            </div>
            <div className="hero-meta">
              {[
                { num: '+2.400', lbl: 'pedidos enviados' },
                { num: '3-5 días', lbl: 'producción' },
                { num: '4,9★', lbl: 'promedio reseñas' },
              ].map(m => (
                <div key={m.num} className="hero-meta-item">
                  <div className="num">{m.num}</div>
                  <div className="lbl">{m.lbl}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-collage">
            {[DESIGNS[0], DESIGNS[3], DESIGNS[5], DESIGNS[10]].map((d, i) => (
              <div
                key={d.id}
                className="hero-collage-item"
                style={{
                  width: '50%', aspectRatio: '1',
                  ...[
                    { top: '0%',  left: '2%',  transform: 'rotate(-6deg)' },
                    { top: '6%',  left: '46%', transform: 'rotate(8deg)'  },
                    { top: '50%', left: '0%',  transform: 'rotate(-4deg)' },
                    { top: '44%', left: '44%', transform: 'rotate(6deg)'  },
                  ][i],
                  background: d.bg,
                  display: 'grid', placeItems: 'center',
                  padding: '12%', cursor: 'pointer',
                }}
                onClick={() => onGoCustomizer(d)}
              >
                <div dangerouslySetInnerHTML={{ __html: d.svg.replace('<svg ', '<svg width="100%" height="100%" ') }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="trust-bar">
        {[
          { icon: 'truck', text: 'Envíos a todo el país' },
          { icon: 'shield-check', text: 'Calidad garantizada' },
          { icon: 'message-circle', text: 'Atención por WhatsApp' },
          { icon: 'clock', text: 'Producción 3–5 días' },
        ].map(t => (
          <span key={t.text} className="trust-bar-item">
            <Icon name={t.icon} size={15} />
            {t.text}
          </span>
        ))}
      </div>

      {/* Cómo funciona */}
      <section id="como-funciona" className="section" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Cómo funciona</h2>
              <p>Sin pago online. Confirmás todo por WhatsApp en minutos.</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {[
              { paso: '01', icon: 'palette', title: 'Elegí tu diseño', desc: '+200 estampas curadas. Anime, autos, frases, gaming.', brand: true },
              { paso: '02', icon: 'shirt', title: 'Sumá la prenda', desc: 'Remera o buzo premium en el color y talle que prefieras.', brand: false },
              { paso: '03', icon: 'sliders-horizontal', title: 'Personalizá', desc: 'Ubicá el estampado en frente o espalda. Cantidad y notas.', brand: false },
              { paso: '04', icon: 'message-circle', title: 'Confirmá por WhatsApp', desc: 'Te respondemos al toque, coordinamos pago y envío.', brand: true },
            ].map(s => (
              <div key={s.paso} className="card" style={{ padding: 24 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--color-primary-bg)', display: 'grid', placeItems: 'center', color: 'var(--color-primary)', marginBottom: 16 }}>
                  <Icon name={s.icon} size={20} />
                </div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-primary)', marginBottom: 6 }}>
                  Paso {s.paso}
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.5, color: s.brand ? 'var(--color-primary)' : 'var(--neutral-500)' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured designs */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Diseños destacados</h2>
              <p>Los más pedidos de nuestra colección</p>
            </div>
          </div>
          <CategoryPills active={cat} onSelect={setCat} />
          <DesignCarousel
            designs={shown}
            onCardClick={onGoCustomizer}
            favs={favs}
            onFav={toggleFav}
          />
        </div>
      </section>

      {/* Testimonials */}
      <section id="resenas-home" className="section" style={{ background: 'var(--neutral-100)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <div className="section-header">
            <div><h2>Lo que dicen nuestros clientes</h2></div>
          </div>
          <div className="testimonials">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="testimonial">
                <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
                <p>{t.text}</p>
                <div className="testimonial-author">
                  <div className="av">{t.name[0]}</div>
                  <div>
                    <div className="nm">{t.name}</div>
                    <div className="ct">{t.city}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq-home" className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="section-header">
            <div><h2>Preguntas frecuentes</h2></div>
          </div>
          <FAQList />
        </div>
      </section>
    </main>
  );
}
