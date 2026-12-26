import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root');
if (!root) throw new Error('Could not find root element to mount to');

// The server has already drawn the page (see server/renderPage.tsx). This makes it interactive.
hydrateRoot(
  root,
  <React.StrictMode>
    <App initialPath={window.location.pathname} />
  </React.StrictMode>,
);
