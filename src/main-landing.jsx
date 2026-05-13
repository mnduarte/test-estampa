import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/app.css';
import './styles/onepager.css';
import OnePagerApp from './AppOnePager';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <OnePagerApp />
  </StrictMode>
);
