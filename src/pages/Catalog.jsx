import { useState } from 'react';
import { DesignCarousel, CategoryPills, Icon } from '../components';
import { DESIGNS } from '../data';

export default function CatalogPage({ onSelectDesign }) {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [favs, setFavs] = useState(new Set());

  const filtered = DESIGNS.filter(d => {
    if (cat !== 'all' && d.category !== cat) return false;
    if (query && !d.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  const toggleFav = id => setFavs(prev => {
    const s = new Set(prev);
    s.has(id) ? s.delete(id) : s.add(id);
    return s;
  });

  return (
    <main className="page-fade-enter">
      <div className="page-header">
        <div className="container">
          <h1>Catálogo</h1>
          <p>{DESIGNS.length} diseños disponibles · Nuevos cada semana</p>
        </div>
      </div>
      <section className="section--tight">
        <div className="container">
          <div style={{ position: 'relative', marginBottom: 12 }}>
            <Icon
              name="search"
              size={16}
              style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--neutral-400)', pointerEvents: 'none' }}
            />
            <input
              className="input"
              placeholder="Buscar diseño…"
              value={query}
              onChange={e => setQuery(e.target.value)}
              style={{ paddingLeft: 38 }}
            />
          </div>
          <CategoryPills active={cat} onSelect={setCat} />
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--neutral-500)' }}>
              <Icon name="search-x" size={40} style={{ margin: '0 auto 16px', display: 'block', opacity: 0.4 }} />
              <p>No encontramos diseños con ese filtro.</p>
            </div>
          ) : (
            <DesignCarousel
              designs={filtered}
              onCardClick={onSelectDesign}
              favs={favs}
              onFav={toggleFav}
            />
          )}
        </div>
      </section>
    </main>
  );
}
