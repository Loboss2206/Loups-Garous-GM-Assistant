import ConfigPage from './pages/ConfigPage';
import GamePage from './pages/GamePage';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Suspense } from 'react';
import { useTextes } from './TextContext';


function App() {
  const { lang, switchLang, textes } = useTextes();

  const toggleLanguage = () => {
    const nextLang = lang === 'fr' ? 'en' : 'fr';
    switchLang(nextLang);
  };

  return (
    <Suspense fallback='...loading'>
      <Router>
        <div>
          <div className="absolute top-2 right-2 sm:top-6 sm:right-10 flex gap-2 z-50">
            <div className="relative group">
              <button className="p-2 bg-gray-600 text-white rounded-full shadow-lg hover:bg-gray-700 transition-all flex items-center justify-center w-10 h-10">
                <span className="text-xl">⚙️</span>
              </button>

              <div className="absolute right-0 mt-1 w-56 bg-gray-700 border border-gray-700 rounded-lg shadow-2xl py-2 
                    invisible opacity-0 group-hover:visible group-hover:opacity-100 
                    transition-all duration-300 delay-150 ease-in-out">

                <div className="absolute -top-5 left-0 w-full h-6 bg-transparent"></div>

                <button
                  className="w-full text-left px-4 py-2 text-gray-200 hover:bg-gray-700 flex items-center gap-2 text-sm transition-colors"
                  onClick={() => { console.log("Logic to show how to play"); }}
                >
                  <span>📖</span> {textes.common.menu.howToPlay}
                </button>

                <button
                  className="w-full text-left px-4 py-2 text-gray-200 hover:bg-gray-700 flex items-center gap-2 text-sm transition-colors"
                  onClick={() => { toggleLanguage(); }}
                >
                  <span>🌐</span> {textes.common.menu.changeLanguage}
                </button>

                <div className="border-t border-gray-700 my-1"></div>

                <a
                  href="mailto:b.logan006@gmail.com?subject=Bug or Issue on Loups-Garous-GM-Assistant&body=Hello Logan,
                  I would like to report an issue..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-4 py-2 text-red-400 hover:bg-gray-700 flex items-center gap-2 text-sm transition-colors"
                >
                  <span>⚠️</span> {textes.common.menu.reportIssue}
                </a>
              </div>
            </div>
          </div>
          <Routes>
            <Route path='/' element={<ConfigPage />} />
            <Route path='/config' element={<ConfigPage />} />
            <Route path='/game' element={<GamePage />} />
          </Routes>
        </div>
      </Router>
    </Suspense>
  );
}

export default App;