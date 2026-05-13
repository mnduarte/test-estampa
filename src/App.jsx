import { useState } from 'react';
import { Topbar, Footer } from './components';
import { BRAND } from './config';
import HomePage from './pages/Home';
import CatalogPage from './pages/Catalog';
import CustomizerPage from './pages/Customizer';
import ConfirmPage from './pages/Confirm';

export default function App() {
  const [page, setPage] = useState('home');
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [order, setOrder] = useState(null);

  function goCustomizer(design) {
    setSelectedDesign(design);
    setPage('customizer');
  }

  function goConfirm(orderData) {
    setOrder(orderData);
    setPage('confirm');
  }

  function reset() {
    setSelectedDesign(null);
    setOrder(null);
    setPage('home');
  }

  return (
    <div className="app-shell">
      <Topbar page={page} onNavigate={p => { setPage(p); window.scrollTo(0, 0); }} brand={BRAND} />

      {page === 'home' && <HomePage onGoCustomizer={goCustomizer} onGoCatalog={() => { setPage('catalog'); window.scrollTo(0, 0); }} />}

      {page === 'catalog' && <CatalogPage onSelectDesign={goCustomizer} />}

      {page === 'customizer' && selectedDesign && (
        <CustomizerPage
          design={selectedDesign}
          onConfirm={goConfirm}
          onBack={() => setPage('catalog')}
        />
      )}

      {page === 'confirm' && order && (
        <ConfirmPage
          order={order}
          onBack={() => setPage('customizer')}
          onReset={reset}
        />
      )}

      <Footer brand={BRAND} />
    </div>
  );
}
