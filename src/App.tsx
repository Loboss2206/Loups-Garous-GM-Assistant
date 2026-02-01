import ConfigPage from './pages/ConfigPage';
import GamePage from './pages/GamePage';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Suspense } from 'react';

function App() {

  return (
    <Suspense fallback='...loading'>
      <Router>
        <div>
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