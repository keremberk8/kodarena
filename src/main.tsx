import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { HataSiniri } from './components/HataSiniri';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HataSiniri tamSayfa>
      <App />
    </HataSiniri>
  </React.StrictMode>
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
