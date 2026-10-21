import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Exposes the deployment origin to the inline head script that builds the
// canonical and og:url tags. Unset in local dev, which correctly means no
// canonical is emitted rather than a wrong one.
const siteUrl = import.meta.env.VITE_SITE_URL;
if (typeof siteUrl === 'string' && siteUrl.startsWith('http')) {
  const meta = document.createElement('meta');
  meta.name = 'site-url';
  meta.content = siteUrl;
  document.head.appendChild(meta);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
