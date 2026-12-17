import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../finui/finui.css';
import '../finmotion/finmotion.css';
import { Motion } from '@/components/motion/motion';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Motion><App /></Motion>
  </StrictMode>,
);
