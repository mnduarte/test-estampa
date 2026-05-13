import { useState } from 'react';
import { Icon } from '../components';
import { GarmentSVG, PRODUCTS, PLACEMENTS, calcPrice, fmtMoney } from '../data';

function Block({ title, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div className="field-label" style={{ textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 11 }}>
        {title}
      </div>
      {children}
    </div>
  );
}

export default function CustomizerPage({ design, onConfirm, onBack }) {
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

  return (
    <main className="page-fade-enter">
      <div className="page-header">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="btn btn--ghost btn--sm btn--icon" onClick={onBack} aria-label="Volver">
              <Icon name="arrow-left" size={18} />
            </button>
            <div>
              <h1>Personalizá tu prenda</h1>
              <p>{design.title}</p>
            </div>
          </div>
        </div>
      </div>

      <section className="section--tight">
        <div className="container">
          <div className="split">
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
                  dangerouslySetInnerHTML={{ __html: design.svg.replace('<svg ', '<svg width="100%" height="100%" ') }}
                />
                <div className="mockup-toggle">
                  <button className={view === 'front' ? 'active' : ''} onClick={() => setView('front')}>Frente</button>
                  <button className={view === 'back' ? 'active' : ''} onClick={() => setView('back')}>Espalda</button>
                </div>
                <div className="mockup-zoom-hint">
                  <Icon name="move" size={12} />
                  Vista previa
                </div>
              </div>
            </div>

            {/* Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Step bar */}
              <div className="step-bar">
                <span className="step done">
                  <span className="step-dot"><Icon name="check" size={10} /></span>
                  Diseño
                </span>
                <span className="step-line" />
                <span className="step active">
                  <span className="step-dot">2</span>
                  Prenda
                </span>
                <span className="step-line" />
                <span className="step">
                  <span className="step-dot">3</span>
                  Confirmar
                </span>
              </div>

              <Block title="Tipo de prenda">
                <div className="options">
                  {PRODUCTS.map(p => (
                    <button
                      key={p.id}
                      className={`option-chip${product.id === p.id ? ' active' : ''}`}
                      onClick={() => handleProductChange(p)}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
                <p className="field-hint">{product.sub}</p>
              </Block>

              <Block title={`Color — ${color.name}`}>
                <div className="options">
                  {product.colors.map(c => (
                    <button
                      key={c.id}
                      className={`color-chip${color.id === c.id ? ' active' : ''}`}
                      style={{ background: c.hex }}
                      title={c.name}
                      onClick={() => setColor(c)}
                    />
                  ))}
                </div>
              </Block>

              <Block title="Talle">
                <div className="options">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      className={`option-chip${size === s ? ' active' : ''}`}
                      onClick={() => setSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </Block>

              <Block title="Ubicación del estampado">
                <div className="options">
                  {PLACEMENTS.map((pl, i) => (
                    <button
                      key={pl.id}
                      className={`option-chip${placementIdx === i ? ' active' : ''}`}
                      onClick={() => handlePlacement(i)}
                      style={{ flexDirection: 'column', height: 'auto', padding: '10px 14px', gap: 2 }}
                    >
                      <span style={{ fontSize: 13 }}>{pl.label}</span>
                      <span style={{ fontSize: 11, opacity: 0.6, fontWeight: 400 }}>{pl.sub}</span>
                    </button>
                  ))}
                </div>
              </Block>

              <Block title="Cantidad">
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div className="qty">
                    <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Restar">
                      <Icon name="minus" size={16} />
                    </button>
                    <input
                      type="number"
                      value={qty}
                      min={1}
                      max={99}
                      onChange={e => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                    />
                    <button onClick={() => setQty(q => Math.min(99, q + 1))} aria-label="Sumar">
                      <Icon name="plus" size={16} />
                    </button>
                  </div>
                  {pricing.discount > 0 && (
                    <span className="discount-pill">
                      <Icon name="tag" size={11} />
                      {Math.round(pricing.discount * 100)}% OFF
                    </span>
                  )}
                </div>
                <p className="field-hint">
                  {qty >= 10 ? '20% de descuento aplicado 🎉' :
                   qty >= 5  ? '12% de descuento aplicado 🎉' :
                   qty >= 3  ? '7% de descuento aplicado 🎉' :
                   'Pedí 3+ y sumá un descuento automático'}
                </p>
              </Block>

              <Block title="Notas adicionales (opcional)">
                <textarea
                  className="textarea"
                  placeholder="Ej: ¿algún cambio de color en el diseño? ¿talle especial?"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={3}
                />
              </Block>

              {/* Summary */}
              <div className="summary">
                <div className="summary-row">
                  <span className="lbl">Precio unitario</span>
                  <span className="val">{fmtMoney(product.price)}</span>
                </div>
                <div className="summary-row">
                  <span className="lbl">Cantidad</span>
                  <span className="val">{qty}</span>
                </div>
                {pricing.discount > 0 && (
                  <div className="summary-row">
                    <span className="lbl">Descuento</span>
                    <span className="val" style={{ color: 'var(--color-success)' }}>−{fmtMoney(pricing.off)}</span>
                  </div>
                )}
                <hr />
                <div className="summary-row summary-total">
                  <span className="lbl">Total estimado</span>
                  <span className="val">{fmtMoney(pricing.total)}</span>
                </div>
                <p style={{ fontSize: 11, color: 'var(--neutral-400)', lineHeight: 1.5 }}>
                  * Precio incluye estampado. Envío se calcula al confirmar el pedido.
                </p>
              </div>

              <button
                className="btn btn--primary btn--lg btn--block"
                onClick={() => onConfirm({ design, product, color, size, placement, qty, notes, pricing })}
              >
                <Icon name="message-circle" size={18} />
                Continuar con el pedido
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
