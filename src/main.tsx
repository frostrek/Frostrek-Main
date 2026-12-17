import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import App from './App.tsx'

const rootElement = document.getElementById('root')!;


const app = (
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>
);

// Clear prerendered HTML and Helmet head tags before mounting so React owns a clean DOM
rootElement.innerHTML = '';
document.head.querySelectorAll('[data-rh]').forEach((el) => el.remove());
const root = createRoot(rootElement);
root.render(app);

// Dispatch the custom event for prerendering after React has rendered
setTimeout(() => {
  document.dispatchEvent(new Event('custom-render-trigger'));
}, 500);
