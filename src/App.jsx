import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Accueil from './pages/Accueil.jsx'
import AjouterFilm from './pages/AjouterFilm.jsx'
import Favoris from './pages/Favoris.jsx'
import Films from './pages/Films.jsx'
import initialFilms from './data/films.js'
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
  const [films, setFilms] = useState(initialFilms)

  function ajouterFilm(nouveauFilm) {
    setFilms((filmsActuels) => [
      ...filmsActuels,
      {
        ...nouveauFilm,
        id: Math.max(0, ...filmsActuels.map((film) => film.id)) + 1,
      },
    ])
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="container app-main py-4">
        <Routes>
          <Route path="/" element={<Accueil nombreFilms={films.length} />} />
          <Route path="/films" element={<Films films={films} />} />
          <Route
            path="/ajouter"
            element={<AjouterFilm onAjouter={ajouterFilm} />}
          />
          <Route path="/favoris" element={<Favoris />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
