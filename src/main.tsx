import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import { SpotifyWrapper } from './SpotifyWrapper';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SpotifyWrapper>
      <App />
    </SpotifyWrapper>
  </StrictMode>,
);
