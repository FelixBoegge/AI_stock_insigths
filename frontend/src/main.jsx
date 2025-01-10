import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import TopNavbar from './components/TopNavbar';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <div className="min-h-screen flex-1 w-full bg-gray-700">
        <TopNavbar />
        <main>
          <App />
        </main>
      </div>
    </BrowserRouter>
  </StrictMode>
);
