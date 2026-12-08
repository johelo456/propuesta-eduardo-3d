import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/bricolage-grotesque/600.css';
import '@fontsource/bricolage-grotesque/700.css';
import '@fontsource/bricolage-grotesque/800.css';
import '@fontsource/onest/400.css';
import '@fontsource/onest/500.css';
import '@fontsource/onest/600.css';
import '@fontsource/onest/700.css';
import './index.css';
import { BriefApp } from './brief/BriefApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BriefApp />
  </StrictMode>
);
