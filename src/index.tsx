import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/App.css';

// Remove no-js class and add js-enabled class if JavaScript is enabled (for CSS fallbacks)
document.documentElement.classList.remove('no-js');
document.documentElement.classList.add('js-enabled');
if (document.body) {
  document.body.classList.add('js-enabled');
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

