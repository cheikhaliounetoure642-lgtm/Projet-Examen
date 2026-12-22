function FilmCard({ film }) {
  return (
    <article className="card h-100 shadow-sm">
      <img
        src={film.image}
        className="card-img-top"
        alt={`Affiche du film ${film.titre}`}
        style={{ aspectRatio: '3 / 4', objectFit: 'cover' }}
      />
      <div className="card-body">
        <h3 className="card-title h5">{film.titre}</h3>
        <dl className="row mb-0 small">
          <dt className="col-5">Réalisateur</dt>
          <dd className="col-7">{film.realisateur}</dd>
          <dt className="col-5">Année</dt>
          <dd className="col-7">{film.annee}</dd>
          <dt className="col-5">Genre</dt>
          <dd className="col-7">{film.genre}</dd>
          <dt className="col-5">Note</dt>
          <dd className="col-7">{film.note}/10</dd>
        </dl>
      </div>
    </article>
  )
}

export default FilmCard