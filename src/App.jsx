import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigator from './navigator/Navigator'
import Footer from './footer/Footer'
import './App.css'
import AxiosTest from './components/AxiosTest';

// Importy stron z folderu pages
import Home from './pages/Home'
import Kontakt from './pages/Kontakt'
import ONas from './pages/ONas'
import Organizacje from './pages/Organizacje'
import Polska from './pages/Polska'
import Swiat from './pages/Swiat'
import Wywiady from './pages/Wywiady'
import Zawodnicy from './pages/Zawodnicy'
import TFL from './pages/TFL'
import Typowania from './pages/Typowania'
import Rankingi from './pages/Rankingi'
import Redakcja from './pages/Redakcja'


function App() {
  return (
    <Router>
      <div className="App min-h-screen flex flex-col">
        <Navigator />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/polska" element={<Polska />} />
            <Route path="/swiat" element={<Swiat />} />
            <Route path="/wywiady" element={<Wywiady />} />
            <Route path="/tfl" element={<TFL />} />
            <Route path="/zawodnicy" element={<Zawodnicy />} />
            <Route path="/organizacje" element={<Organizacje />} />
            <Route path="/kontakt" element={<Kontakt />} />
            <Route path="/o-nas" element={<ONas />} />
            <Route path="/typowania" element={<Typowania />} />
            <Route path="/rankingi" element={<Rankingi />} />
            <Route path="/redakcja" element={<Redakcja />} />
            <Route path="/test-axios" element={<AxiosTest />} />

          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App;