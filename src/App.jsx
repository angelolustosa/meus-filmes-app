import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import MovieCard from "./components/MovieCard";
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

const API_KEY =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0OGU3MDFkYjNmNTUyZTBhNTFjMDlkNDMxMzdiZDI3MCIsIm5iZiI6MTY4ODczMDA1NC44NzgsInN1YiI6IjY0YTdmOWM2OTY1MjIwMDExZGYwOGU3MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.YhX8YDb0OF8ovacEzdWjUTSWr0xZLaZOItyxsnzgVMI";

export default function App() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/movie/popular?language=pt-BR", {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('data', data.resultsan);
        
        setMovies(data.results || [])
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <Navbar />
      <section className="container mt-5 pt-5" id="carouselSection">
        <h2 className="section-title">Filmes em Destaque</h2>
        <div className="row g-4">
          {movies.slice(0, 12).map((movie) => (
            <div key={movie.id} className="col-6 col-sm-4 col-md-3">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
