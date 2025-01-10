import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import TopNavbar from './components/TopNavbar';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <div className="w-full">
        <div className="fixed top-0 w-full z-50 bg-[#323130]">
          <TopNavbar />
        </div>
        <main className="pt-16"> {/* Add padding to avoid content being hidden behind the navbar */}
          <App />
        </main>
      </div>
    </BrowserRouter>
  </StrictMode>
);
