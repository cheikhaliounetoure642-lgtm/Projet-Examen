import FilmCard from './Filmcard.jsx'

function FilmList({ films }) {
  if (films.length === 0) {
    return <p className="text-secondary">Aucun film trouvé.</p>
  }

  return (
    <div className="row g-4">
      {films.map((film) => (
        <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={film.id}>
          <FilmCard film={film} />
        </div>
      ))}
    </div>
  )
}

export default FilmList