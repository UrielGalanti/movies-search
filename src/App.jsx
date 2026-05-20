import { useState } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import DescPeli from "./components/DescPeli";
import "./App.css";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (searchTerm) => {
    setLoading(true);
    setError(null);
    setSearched(true);
    try {
      const response = await axios.get(`https://www.omdbapi.com/?apikey=929b088c&s=${searchTerm}`);
      if (response.data.Response === "True") {
        setMovies(response.data.Search);
      } else {
        setMovies([]);
        if (response.data.Error === "Movie not found!") {
          setError("No se encontraron coincidencias para tu búsqueda.");
        } else {
          setError(response.data.Error);
        }
      }
    } catch (err) {
      setError("Ocurrió un error al realizar la consulta.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-app">
      <header className="app-header">
        <h1>Buscador de Películas</h1>
        <SearchBar onSearch={handleSearch} />
      </header>

      <main className="app-content">
        {loading && <Loader />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && searched && movies.length === 0 && (
          <ErrorMessage message="No hubo coincidencias. Intenta con otro término." />
        )}

        {!loading && !error && movies.length > 0 && (
          <MovieList items={movies} onItemSelect={(id) => {
            console.log("¡Click detectado en App.jsx! ID de la peli:", id);
            setSelectedId(id);
          }} />)}
      </main>

      {selectedId && (
        <DescPeli id={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
}