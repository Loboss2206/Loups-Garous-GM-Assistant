import './index.css';
import App from './App';
import ReactDOM from 'react-dom/client';
import { TextProvider } from './TextContext';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

ReactDOM.createRoot(rootElement as HTMLElement).render(
  <TextProvider>
    <App />
  </TextProvider>
);