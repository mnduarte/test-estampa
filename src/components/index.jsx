import { useState, useRef, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { CATEGORIES, FAQ } from '../data';

export function Icon({ name, size = 18, ...props }) {
  const key = name.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('');
  const C = Icons[key];
  return C ? <C size={size} {...props} /> : null;
}

export function Topbar({ page, onNavigate, brand }) {
  function goSection(id) {
    if (page !== 'home') {
      onNavigate('home');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <header className="topbar">
      <button
        className="topbar-logo"
        onClick={() => onNavigate('home')}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      >
        <span className="topbar-logo-mark">
          <img src="/assets/logo-mark.svg" alt={brand.name} />
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span>{brand.name}</span>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-primary)', textTransform: 'uppercase', marginTop: 2 }}>
            DTF · ARG
          </span>
        </div>
      </button>
      <nav className="topbar-nav">
        <a href="#" onClick={e => { e.preventDefault(); goSection('como-funciona'); }}>Cómo funciona</a>
        <a href="#" className={page === 'catalog' ? 'active' : ''} onClick={e => { e.preventDefault(); onNavigate('catalog'); window.scrollTo(0,0); }}>Diseños</a>
        <a href="#" onClick={e => { e.preventDefault(); goSection('resenas-home'); }}>Reseñas</a>
        <a href="#" onClick={e => { e.preventDefault(); goSection('faq-home'); }}>FAQ</a>
      </nav>
      <div className="topbar-right">
        <button className="btn btn--primary" onClick={() => { onNavigate('catalog'); window.scrollTo(0,0); }}>
          Empezar pedido →
        </button>
      </div>
    </header>
  );
}

export function Footer({ brand }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <img src="/assets/logo-mark.svg" alt="" style={{ width: 36, height: 36 }} />
            <span style={{ color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, letterSpacing: '-0.02em' }}>
              {brand.name}
            </span>
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.55, marginBottom: 14 }}>
            Estampado DTF de alta calidad.<br />Diseños únicos para vos o para regalar.
          </p>
          <a href={`mailto:${brand.email}`} style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)' }}>
            {brand.email}
          </a>
        </div>
        <div>
          <h4>Catálogo</h4>
          <ul>
            <li><a href="#">Remeras</a></li>
            <li><a href="#">Buzos</a></li>
            <li><a href="#">Diseños nuevos</a></li>
          </ul>
        </div>
        <div>
          <h4>Ayuda</h4>
          <ul>
            <li><a href="#">Preguntas frecuentes</a></li>
            <li><a href="#">Seguí tu pedido</a></li>
            <li><a href="#">Devoluciones</a></li>
          </ul>
        </div>
        <div>
          <h4>Nosotros</h4>
          <ul>
            <li><a href="#">¿Qué es DTF?</a></li>
            <li><a href="#">Calidad garantizada</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name}. Todos los derechos reservados.</span>
        <span>Hecho con ♥ en Argentina</span>
      </div>
    </footer>
  );
}

function svgHtml(s) {
  return s.replace('<svg ', '<svg width="100%" height="100%" ');
}

export function DesignCard({ design, onClick, isFav, onFav }) {
  return (
    <article
      className="design-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick?.()}
    >
      <div className="design-card-thumb" style={{ background: design.bg }}>
        <div
          style={{ width: '78%', height: '78%' }}
          dangerouslySetInnerHTML={{ __html: svgHtml(design.svg) }}
        />
        {design.hot && (
          <span style={{ position: 'absolute', top: 10, left: 10 }}>
            <span className="badge badge--brand">Más vendido</span>
          </span>
        )}
        <button
          className={`design-card-fav${isFav ? ' is-fav' : ''}`}
          onClick={e => { e.stopPropagation(); onFav?.(); }}
          aria-label="Guardar diseño"
        >
          <Icon name="heart" size={14} />
        </button>
      </div>
      <div className="design-card-meta">
        <span className="design-card-title">{design.title}</span>
        <span className="design-card-cat">{design.category}</span>
      </div>
    </article>
  );
}

export function CategoryPills({ active, onSelect }) {
  return (
    <div className="filter-row">
      {CATEGORIES.map(cat => (
        <button
          key={cat.id}
          className={`pill${active === cat.id ? ' active' : ''}`}
          onClick={() => onSelect(cat.id)}
        >
          <Icon name={cat.icon} size={13} />
          {cat.label}
        </button>
      ))}
    </div>
  );
}

function CarouselRow({ designs, onCardClick, selectedId, favs, onFav }) {
  const trackRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0 });
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  function checkBounds() {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 4);
  }

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    const t = setTimeout(checkBounds, 50);
    return () => clearTimeout(t);
  }, [designs]);

  function onMouseDown(e) {
    drag.current = { active: true, startX: e.pageX - trackRef.current.offsetLeft, scrollLeft: trackRef.current.scrollLeft };
    trackRef.current.classList.add('is-dragging');
  }
  function onMouseMove(e) {
    if (!drag.current.active) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    trackRef.current.scrollLeft = drag.current.scrollLeft - (x - drag.current.startX) * 1.4;
  }
  function onMouseUp() {
    drag.current.active = false;
    trackRef.current?.classList.remove('is-dragging');
  }
  function scrollBy(dir) {
    trackRef.current?.scrollBy({ left: dir * 270, behavior: 'smooth' });
  }

  return (
    <div style={{ position: 'relative' }}>
      {!atStart && (
        <button className="carousel-arrow carousel-arrow--left" onClick={() => scrollBy(-1)} aria-label="Anterior">
          <Icon name="chevron-left" size={16} />
        </button>
      )}
      <div
        ref={trackRef}
        className="carousel-track"
        onScroll={checkBounds}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        {designs.map(d => (
          <article
            key={d.id}
            className="design-card"
            onClick={() => onCardClick(d)}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onCardClick(d)}
            style={{ outline: selectedId === d.id ? '2px solid var(--app-brand)' : 'none', outlineOffset: 2 }}
          >
            <div className="design-card-thumb" style={{ background: d.bg }}>
              <div style={{ width: '78%', height: '78%' }} dangerouslySetInnerHTML={{ __html: svgHtml(d.svg) }} />
              {d.hot && (
                <span style={{ position: 'absolute', top: 10, left: 10 }}>
                  <span className="badge badge--brand">Más vendido</span>
                </span>
              )}
              {onFav && (
                <button
                  className={`design-card-fav${favs?.has(d.id) ? ' is-fav' : ''}`}
                  onClick={e => { e.stopPropagation(); onFav(d.id); }}
                  aria-label="Guardar diseño"
                >
                  <Icon name="heart" size={14} />
                </button>
              )}
            </div>
            <div className="design-card-meta">
              <span className="design-card-title">{d.title}</span>
              <span className="design-card-cat">{d.category}</span>
            </div>
          </article>
        ))}
      </div>
      {!atEnd && (
        <button className="carousel-arrow carousel-arrow--right" onClick={() => scrollBy(1)} aria-label="Siguiente">
          <Icon name="chevron-right" size={16} />
        </button>
      )}
    </div>
  );
}

export function DesignCarousel({ designs, onCardClick, selectedId, favs, onFav }) {
  const row1 = designs.filter((_, i) => i % 2 === 0);
  const row2 = designs.filter((_, i) => i % 2 === 1);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <CarouselRow designs={row1} onCardClick={onCardClick} selectedId={selectedId} favs={favs} onFav={onFav} />
      {row2.length > 0 && (
        <CarouselRow designs={row2} onCardClick={onCardClick} selectedId={selectedId} favs={favs} onFav={onFav} />
      )}
    </div>
  );
}

export function FAQList() {
  const [open, setOpen] = useState(null);
  return (
    <div className="faq">
      {FAQ.map((item, i) => (
        <div key={i} className={`faq-item${open === i ? ' open' : ''}`}>
          <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
            {item.q}
            <Icon name="chevron-down" size={18} className="chev" />
          </button>
          <div className="faq-a">
            <div className="faq-a-inner">{item.a}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
