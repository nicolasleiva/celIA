// GEO Optimized: alt_text
// GEO Optimized: content_enhancement
// GEO Optimized: h1
// GEO Optimized: add_case_study
// GEO Optimized: add_lists_tables
// GEO Optimized: restructure_intro
// GEO Optimized: add_statistics
// GEO Optimized: add_citations
// GEO Optimized: add_author_metadata
// GEO Optimized: add_faq_section
// GEO Optimized: structure
// GEO Optimized: schema
// GEO Optimized: title
// GEO Optimized: meta_description

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
