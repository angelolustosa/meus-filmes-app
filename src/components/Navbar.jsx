export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
      <div className="container">
        <a className="navbar-brand" href="/">Favoritos</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div id="navbarNav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link active" href="#carouselSection">Destaques</a></li>
            <li className="nav-item"><a className="nav-link" href="/series">Séries Populares</a></li>
            <li className="nav-item"><a className="nav-link" href="/filmes">Filmes Populares</a></li>
            <li className="nav-item"><a className="nav-link" href="/pesquisa">Pesquisa</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
