import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Accueil from './pages/Accueil.jsx'
import AjouterFilm from './pages/AjouterFilm.jsx'
import Favoris from './pages/Favoris.jsx'
import Films from './pages/Films.jsx'
import './App.css'

function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="h2">Page introuvable</h1>
      <p className="text-secondary">Cette page n'existe pas.</p>
    </div>
  )
}

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="container app-main py-4">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/films" element={<Films />} />
          <Route path="/ajouter" element={<AjouterFilm />} />
          <Route path="/favoris" element={<Favoris />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
