import { useState } from "react"
import { seedMovies } from "./data/seedMovies"
import type { MovieSummary } from "./data/seedMovies"
import { searchMovies } from "./lib/omdb"

import MovieCard from "./components/Moviecard.tsx"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import SearchBar from "./components/SearchBar"

function App() {
  const [query, setQuery] = useState("")
  const [movies, setMovies] = useState<MovieSummary[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function runSearch(q: string) {
    setLoading(true)
    setError("")
    try {
      const results = await searchMovies(q)
      setMovies(results)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Search failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <Hero />
      <SearchBar value={query} onChange={setQuery} onSubmit={runSearch} />
      <div className="mx-auto max-w-5xl px-4">
        {query.trim() !== "" && (
          <p className="mt-2 text-sm text-slate-400">
            {movies.length} result{movies.length === 1 ? "" : "s"} for{" "}
            <span className="text-amber-400">{query}</span>
          </p>
        )}

        {loading && (
          <p className="mt-6 text-center text-slate-400">Searching...</p>
        )}

        {error && (
          <p className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-center text-red-300">
            {error}
          </p>
        )}

        {!loading && !error && movies.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {movies.map((m) => (
              <MovieCard key={m.imdbID} movie={m} />
            ))}
          </div>
        )}
      </div>

      {!loading && !error && movies.length === 0 && (
        <section className="mx-auto max-w-5xl px-4 py-10">
          <h2 className="text-lg font-semibold text-white">Popular right now</h2>
          {seedMovies.length === 0 && (
            <div className="mt-10 rounded-lg border border-dashed border-slate-700 py-16 text-center">
              <p className="text-4xl" role="img" aria-label="Empty">🍿</p>
              <p className="mt-3 font-semibold text-white">No movies found</p>
              <p className="mt-1 text-sm text-slate-400">
                Nothing in the seed data matches {query}. Try inception, dark or throne.
              </p>
            </div>
          )}

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {seedMovies.map((m) => (
              <MovieCard key={m.imdbID} movie={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export default App