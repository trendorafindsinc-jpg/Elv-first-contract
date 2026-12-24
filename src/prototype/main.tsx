import React from 'react';
import ReactDOM from 'react-dom/client';
import PrototypeApp from './PrototypeApp';
import './prototype.css';

ReactDOM.createRoot(document.getElementById('prototype-root')!).render(
  <React.StrictMode><PrototypeApp /></React.StrictMode>,
);