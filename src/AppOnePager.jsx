import { useState, useRef, useEffect } from 'react';
import * as Icons from 'lucide-react';
import {
  DESIGNS, CATEGORIES, PRODUCTS, PLACEMENTS, GarmentSVG,
  calcPrice, fmtMoney, TESTIMONIALS, FAQ,
} from './data';
import { DesignCarousel } from './components';
import { BRAND } from './config';

function Icon({ name, size = 18, ...props }) {
  const key = name.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('');
  const C = Icons[key];
  return C ? <C size={size} {...props} /> : null;
}

function svgHtml(s) {
  return s.replace('<svg ', '<svg width="100%" height="100%" ');
}

function OnePagerTopbar() {
  return (
    <header className="topbar">
      <div className="topbar-logo">
        <span className="topbar-logo-mark">
          <img src="/assets/logo-mark.svg" alt={BRAND.name} />
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span>{BRAND.name}</span>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-primary)', textTransform: 'uppercase', marginTop: 2 }}>
            DTF · ARG
          </span>
        </div>
      </div>
      <nav className="topbar-nav">
        <a href="#como-funciona-lp">Cómo funciona</a>
        <a href="#catalogo">Diseños</a>
        <a href="#resenas-lp">Reseñas</a>
        <a href="#faq-lp">FAQ</a>
      </nav>
      <div className="topbar-right">
        <a href="#catalogo" className="btn btn--primary">
          Empezar pedido →
        </a>
      </div>
    </header>
  );
}

function InlineCustomizer({ design, onClose }) {
  const [product, setProduct] = useState(PRODUCTS[0]);
  const [color, setColor] = useState(PRODUCTS[0].colors[0]);
  const [size, setSize] = useState('M');
  const [placementIdx, setPlacementIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState('front');
  const [notes, setNotes] = useState('');

  const placement = PLACEMENTS[placementIdx];
  const pricing = calcPrice(product.price, qty);

  function handleProductChange(p) {
    setProduct(p);
    setColor(p.colors[0]);
  }

  function handlePlacement(i) {
    setPlacementIdx(i);
    setView(PLACEMENTS[i].view);
  }

  const waNum = BRAND.whatsapp.replace(/\D/g, '');
  const msg = [
    `Hola! Quiero hacer un pedido 🙌`,
    ``,
    `*Diseño:* ${design.title}`,
    `*Prenda:* ${product.name}`,
    `*Color:* ${color.name}`,
    `*Talle:* ${size}`,
    `*Ubicación:* ${placement.label} (${placement.sub})`,
    `*Cantidad:* ${qty}`,
    `*Total estimado:* ${fmtMoney(pricing.total)}`,
    notes ? `*Notas:* ${notes}` : null,
    ``,
    `_Generado desde ${BRAND.name}_`,
  ].filter(l => l !== null).join('\n');

  const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;

  return (
    <div style={{ background: '#fff', borderRadius: 24, border: '1px solid var(--color-border)', overflow: 'hidden', boxShadow: '0 24px 60px -12px rgba(0,0,0,0.15)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--color-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{ width: 44, height: 44, borderRadius: 10, background: design.bg, display: 'grid', placeItems: 'center', flexShrink: 0 }}
            dangerouslySetInnerHTML={{ __html: svgHtml(design.svg) }}
          />
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em' }}>{design.title}</div>
            <div style={{ fontSize: 12, color: 'var(--neutral-500)' }}>Personalizá tu prenda</div>
          </div>
        </div>
        <button className="btn btn--ghost btn--sm btn--icon" onClick={onClose} aria-label="Cerrar">
          <Icon name="x" size={18} />
        </button>
      </div>

      {/* Body */}
      <div className="split" style={{ padding: 20, gap: 20 }}>
        {/* Mockup */}
        <div>
          <div className="mockup">
            <div className="mockup-garment">
              <GarmentSVG type={product.id} color={color.hex} view={view} />
            </div>
            <div
              className="mockup-design"
              style={{
                left: `${placement.x * 100}%`,
                top: `${placement.y * 100}%`,
                width: `${placement.w * 100}%`,
                height: `${placement.h * 100}%`,
              }}
              dangerouslySetInnerHTML={{ __html: svgHtml(design.svg) }}
            />
            <div className="mockup-toggle">
              <button className={view === 'front' ? 'active' : ''} onClick={() => setView('front')}>Frente</button>
              <button className={view === 'back' ? 'active' : ''} onClick={() => setView('back')}>Espalda</button>
            </div>
          </div>
        </div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="field">
            <div className="field-label" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 11 }}>Prenda</div>
            <div className="options">
              {PRODUCTS.map(p => (
                <button key={p.id} className={`option-chip${product.id === p.id ? ' active' : ''}`} onClick={() => handleProductChange(p)}>
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <div className="field-label" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 11 }}>Color — {color.name}</div>
            <div className="options">
              {product.colors.map(c => (
                <button key={c.id} className={`color-chip${color.id === c.id ? ' active' : ''}`} style={{ background: c.hex }} title={c.name} onClick={() => setColor(c)} />
              ))}
            </div>
          </div>

          <div className="field">
            <div className="field-label" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 11 }}>Talle</div>
            <div className="options">
              {product.sizes.map(s => (
                <button key={s} className={`option-chip${size === s ? ' active' : ''}`} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
          </div>

          <div className="field">
            <div className="field-label" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 11 }}>Ubicación</div>
            <div className="options">
              {PLACEMENTS.map((pl, i) => (
                <button
                  key={pl.id}
                  className={`option-chip${placementIdx === i ? ' active' : ''}`}
                  onClick={() => handlePlacement(i)}
                  style={{ flexDirection: 'column', height: 'auto', padding: '8px 12px', gap: 2 }}
                >
                  <span style={{ fontSize: 12 }}>{pl.label}</span>
                  <span style={{ fontSize: 10, opacity: 0.6, fontWeight: 400 }}>{pl.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <div className="field-label" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 11 }}>Cantidad</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="qty">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}><Icon name="minus" size={14} /></button>
                <input type="number" value={qty} min={1} max={99} onChange={e => setQty(Math.max(1, parseInt(e.target.value) || 1))} />
                <button onClick={() => setQty(q => Math.min(99, q + 1))}><Icon name="plus" size={14} /></button>
              </div>
              {pricing.discount > 0 && (
                <span className="discount-pill">
                  <Icon name="tag" size={11} />
                  {Math.round(pricing.discount * 100)}% OFF
                </span>
              )}
            </div>
          </div>

          <textarea
            className="textarea"
            placeholder="Notas opcionales…"
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={2}
          />

          <div className="summary">
            <div className="summary-row summary-total">
              <span className="lbl">Total estimado</span>
              <span className="val">{fmtMoney(pricing.total)}</span>
            </div>
            {pricing.discount > 0 && (
              <div className="summary-row">
                <span className="lbl">Ahorrás</span>
                <span className="val" style={{ color: 'var(--color-success)' }}>{fmtMoney(pricing.off)}</span>
              </div>
            )}
          </div>

          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--lg btn--block">
            <Icon name="message-circle" size={18} />
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export default function OnePagerApp() {
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [cat, setCat] = useState('all');
  const [faqOpen, setFaqOpen] = useState(null);
  const custRef = useRef(null);
  const waNum = BRAND.whatsapp.replace(/\D/g, '');

  useEffect(() => {
    if (selectedDesign && custRef.current) {
      setTimeout(() => custRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }, [selectedDesign]);

  const filtered = cat === 'all' ? DESIGNS : DESIGNS.filter(d => d.category === cat);

  return (
    <div className="app-shell">
      <OnePagerTopbar />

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
              <a href="#catalogo" className="btn btn--primary btn--lg">
                Ver diseños →
              </a>
              <a href="#como-funciona-lp" className="btn btn--secondary btn--lg">
                Cómo funciona
              </a>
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
                  background: d.bg, display: 'grid', placeItems: 'center',
                  padding: '12%', cursor: 'pointer',
                }}
                onClick={() => setSelectedDesign(d)}
              >
                <div dangerouslySetInnerHTML={{ __html: svgHtml(d.svg) }} />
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
      <section id="como-funciona-lp" className="section" style={{ borderBottom: '1px solid var(--color-border)' }}>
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

      {/* Catalog */}
      <section id="catalogo" className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Elegí tu diseño</h2>
              <p>Hacé click en cualquier diseño para personalizarlo</p>
            </div>
          </div>
          <div className="filter-row">
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                className={`pill${cat === c.id ? ' active' : ''}`}
                onClick={() => setCat(c.id)}
              >
                <Icon name={c.icon} size={13} />
                {c.label}
              </button>
            ))}
          </div>
          <DesignCarousel
            designs={filtered}
            onCardClick={setSelectedDesign}
            selectedId={selectedDesign?.id}
          />
        </div>
      </section>

      {/* Inline customizer — mounts below catalog when a design is selected */}
      {selectedDesign && (
        <section
          ref={custRef}
          className="section--tight"
          style={{ background: 'var(--neutral-50)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}
        >
          <div className="container" style={{ maxWidth: 900 }}>
            <InlineCustomizer
              key={selectedDesign.id}
              design={selectedDesign}
              onClose={() => setSelectedDesign(null)}
            />
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section id="resenas-lp" className="section" style={{ background: 'var(--neutral-100)', borderTop: '1px solid var(--color-border)' }}>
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
      <section id="faq-lp" className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div className="section-header">
            <div><h2>Preguntas frecuentes</h2></div>
          </div>
          <div className="faq">
            {FAQ.map((item, i) => (
              <div key={i} className={`faq-item${faqOpen === i ? ' open' : ''}`}>
                <button className="faq-q" onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                  {item.q}
                  <Icon name="chevron-down" size={18} className="chev" />
                </button>
                <div className="faq-a">
                  <div className="faq-a-inner">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <img src="/assets/logo-mark.svg" alt="" style={{ width: 36, height: 36 }} />
              <span style={{ color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em' }}>
                {BRAND.name}
              </span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.55, marginBottom: 14 }}>
              Estampado DTF de alta calidad.<br />Diseños únicos para vos o para regalar.
            </p>
            <a href={`mailto:${BRAND.email}`} style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>
              {BRAND.email}
            </a>
          </div>
          <div>
            <h4>Catálogo</h4>
            <ul><li><a href="#">Remeras</a></li><li><a href="#">Buzos</a></li></ul>
          </div>
          <div>
            <h4>Ayuda</h4>
            <ul><li><a href="#">Preguntas frecuentes</a></li><li><a href="#">Devoluciones</a></li></ul>
          </div>
          <div>
            <h4>Nosotros</h4>
            <ul><li><a href="#">¿Qué es DTF?</a></li><li><a href="#">Contacto</a></li></ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.</span>
          <span>Hecho con ♥ en Argentina</span>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a
        href={`https://wa.me/${waNum}`}
        target="_blank"
        rel="noopener noreferrer"
        className="float-wa"
        aria-label="Contactar por WhatsApp"
      >
        <Icon name="message-circle" size={26} />
      </a>
    </div>
  );
}
