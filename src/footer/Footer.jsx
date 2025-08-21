import React from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-5 gap-8">
          
          {/* Kolumna 1 - Logo portalu */}
          <div className="flex justify-start">
            <img 
              src="/logo.png" 
              alt="Logo portalu MMA" 
              className="h-16 w-auto"
            />
          </div>

          {/* Kolumna 2 - Social Media */}
          <div className="flex flex-col items-start space-y-4">
            <a 
              href="https://www.facebook.com/profile.php?id=100085342655143" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-blue-400 transition-colors duration-200"
            >
              <Facebook size={24} />
            </a>
            <a 
              href="https://www.instagram.com/_mma_top_news_/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-pink-400 transition-colors duration-200"
            >
              <Instagram size={24} />
            </a>
            <a 
              href="https://www.youtube.com/@MMATOPNEWS" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-red-400 transition-colors duration-200"
            >
              <Youtube size={24} />
            </a>
            <a 
              href="https://www.tiktok.com/@mma.top.news" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-pink-500 transition-colors duration-200"
            >
              {/* TikTok SVG icon */}
              <svg 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="currentColor"
                className="w-6 h-6"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </a>
          </div>

          {/* Kolumna 3 - Informacje */}
          <div className="text-left">
            <h3 className="text-lg font-semibold mb-4 text-gray-100">Informacje</h3>
            <ul className="space-y-2">
              <li>
                <button className="text-gray-300 hover:text-white transition-colors duration-200">
                  Redaktorzy
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors duration-200">
                  Patreon
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors duration-200">
                  Statystyki
                </button>
              </li>
            </ul>
          </div>

          {/* Kolumna 4 - Pomoc */}
          <div className="text-left">
            <h3 className="text-lg font-semibold mb-4 text-gray-100">Pomoc</h3>
            <ul className="space-y-2">
              <li>
                <button className="text-gray-300 hover:text-white transition-colors duration-200">
                  Regulamin
                </button>
              </li>
              <li>
                <button className="text-gray-300 hover:text-white transition-colors duration-200">
                  Zgłoś problem
                </button>
              </li>
            </ul>
          </div>

          {/* Kolumna 5 - Inne */}
          <div className="text-center lg:text-left">
            <h3 className="text-lg font-semibold mb-4 text-gray-100">Inne</h3>
            {/* Miejsce na przyszłe linki */}
          </div>

        </div>

        {/* Dolna sekcja z prawami autorskimi */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 MMA-Top-News. Wszystkie prawa zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;