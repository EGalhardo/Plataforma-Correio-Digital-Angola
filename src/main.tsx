import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {SessionProvider} from './services/sessionStore.ts';
import {InstitutionProvider} from './services/institutionStore.ts';
import {LanguageProvider} from './context/language/LanguageContext.tsx';

// Intercept and suppress benign WebSocket / Vite HMR / sandbox fetching errors in the preview environment
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    const msg = String(event?.reason?.message || event?.reason || '').toLowerCase();
    if (
      msg.includes('websocket') || 
      msg.includes('failed to connect') ||
      msg.includes('vite') ||
      msg.includes('failed to fetch')
    ) {
      event.preventDefault();
      console.warn('Intercetado unhandledrejection benigno do ambiente:', event.reason);
    }
  });

  window.addEventListener('error', (event) => {
    const msg = String(event?.message || '').toLowerCase();
    if (
      msg.includes('websocket') || 
      msg.includes('failed to connect') ||
      msg.includes('vite') ||
      msg.includes('failed to fetch')
    ) {
      event.preventDefault();
      console.warn('Intercetado erro global benigno do ambiente:', event.message);
    }
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SessionProvider>
      <InstitutionProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </InstitutionProvider>
    </SessionProvider>
  </StrictMode>,
);

