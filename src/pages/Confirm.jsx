import { Icon } from '../components';
import { fmtMoney } from '../data';
import { BRAND } from '../config';

export default function ConfirmPage({ order, onBack, onReset }) {
  const { design, product, color, size, placement, qty, notes, pricing } = order;

  const waNumber = BRAND.whatsapp.replace(/\D/g, '');
  const msg = [
    `Hola! Quiero hacer un pedido 🙌`,
    ``,
    `*Diseño:* ${design.title}`,
    `*Prenda:* ${product.name} (${product.sub})`,
    `*Color:* ${color.name}`,
    `*Talle:* ${size}`,
    `*Ubicación:* ${placement.label} (${placement.sub})`,
    `*Cantidad:* ${qty}`,
    `*Total estimado:* ${fmtMoney(pricing.total)}`,
    notes ? `*Notas:* ${notes}` : null,
    ``,
    `_Generado desde ${BRAND.name}_`,
  ].filter(l => l !== null).join('\n');

  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;

  return (
    <main className="page-fade-enter">
      <section>
        <div className="container" style={{ maxWidth: 600 }}>
          <div style={{ paddingTop: 32 }}>
            <div className="step-bar">
              <span className="step done">
                <span className="step-dot"><Icon name="check" size={10} /></span>
                Diseño
              </span>
              <span className="step-line" />
              <span className="step done">
                <span className="step-dot"><Icon name="check" size={10} /></span>
                Prenda
              </span>
              <span className="step-line" />
              <span className="step active">
                <span className="step-dot">3</span>
                Confirmar
              </span>
            </div>
          </div>

          <div className="confirm-hero">
            <div className="confirm-check">
              <Icon name="check" size={36} />
            </div>
            <h1>¡Tu pedido está listo!</h1>
            <p>
              Revisá el resumen y hacé click en el botón de WhatsApp.
              Te contactamos para coordinar el pago y la entrega.
            </p>
          </div>

          <div className="summary" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div
                style={{ width: 64, height: 64, borderRadius: 12, overflow: 'hidden', flexShrink: 0, background: design.bg, display: 'grid', placeItems: 'center' }}
                dangerouslySetInnerHTML={{ __html: design.svg.replace('<svg ', '<svg width="100%" height="100%" ') }}
              />
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, letterSpacing: '-0.01em' }}>{design.title}</div>
                <div style={{ fontSize: 13, color: 'var(--neutral-500)', marginTop: 2 }}>
                  {product.name} · {color.name} · Talle {size}
                </div>
                <div style={{ fontSize: 13, color: 'var(--neutral-500)' }}>{placement.label}</div>
              </div>
            </div>
            <hr />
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
                <span className="lbl">Descuento ({Math.round(pricing.discount * 100)}%)</span>
                <span className="val" style={{ color: 'var(--color-success)' }}>−{fmtMoney(pricing.off)}</span>
              </div>
            )}
            <hr />
            <div className="summary-row summary-total">
              <span className="lbl">Total estimado</span>
              <span className="val">{fmtMoney(pricing.total)}</span>
            </div>
            {notes && (
              <div style={{ background: 'var(--neutral-50)', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: 'var(--neutral-600)' }}>
                <strong style={{ fontSize: 11, display: 'block', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Notas
                </strong>
                {notes}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 48 }}>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--lg btn--block">
              <Icon name="message-circle" size={20} />
              Enviar pedido por WhatsApp
            </a>
            <button className="btn btn--outline btn--block" onClick={onBack}>
              <Icon name="pencil" size={16} />
              Editar pedido
            </button>
            <button className="btn btn--ghost btn--block" onClick={onReset} style={{ color: 'var(--neutral-500)' }}>
              Empezar de nuevo
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
