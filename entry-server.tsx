import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { buildStructuredData, buildLlmsTxt, SITE_URL } from './seo';

export const render = (): string =>
  renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
