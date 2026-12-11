import { Routes, Route } from "react-router"
import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"

function MovieDetailPlaceholder() {
  return <p className="p-8 text-slate-300">Movie Detail Page</p>
}

function FavoritesPlaceholder() {
  return <p className="p-8 text-slate-300">Favorites Page</p>
}

function NotFoundPlaceholder() {
  return <p className="p-8 text-slate-300">404 - Page Not Found</p>
}

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie/:imdbID" element={<MovieDetailPlaceholder />} />
        <Route path="/favorites" element={<FavoritesPlaceholder />} />
        <Route path="*" element={<NotFoundPlaceholder />} />
      </Routes>
    </div>
  )
}

export default App