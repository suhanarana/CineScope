import { Routes, Route } from "react-router"
import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"
import FavoritesPage from "./pages/FavoritesPage"
import MovieDetailPage from "./pages/MovieDetailPage"
import NotFoundPage from "./pages/NotFoundPage"
import { useLocalStorage } from "./hooks/UseLocalStorage"
import type { MovieSummary } from "./lib/omdb"

function App() {
  const [favorites, setFavorites] = useLocalStorage<MovieSummary[]>("cinescope:favorites", [])

  function isFavorite(imdbID: string): boolean {
    return favorites.some((f) => f.imdbID === imdbID)
  }

  function toggleFavorite(movie: MovieSummary): void {
    setFavorites(
      isFavorite(movie.imdbID)
        ? favorites.filter((f) => f.imdbID !== movie.imdbID)
        : [...favorites, movie],
    )
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar favoritesCount={favorites.length} />
      <Routes>
        <Route
          path="/"
          element={<HomePage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
        />
        <Route
          path="/movie/:imdbID"
          element={<MovieDetailPage isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />}
        />
        <Route
          path="/favorites"
          element={<FavoritesPage favorites={favorites} onRemove={toggleFavorite} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  )
}

export default App