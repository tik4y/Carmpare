import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import type { Car } from '../../types/car'

interface SearchInputProps {
  query: string
  setQuery: (q: string) => void
  results: Car[]
}

export default function SearchInput({ query, setQuery, results }: SearchInputProps) {
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <div className="relative w-full max-w-xl">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cars by make or model..."
            className="w-full pl-12 pr-10 py-4 bg-surface border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary text-lg"
            autoFocus
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </form>

      {results.length > 0 && query.length >= 2 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl overflow-hidden z-50 shadow-lg">
          {results.map((car) => (
            <button
              key={car.id}
              onClick={() => navigate(`/car/${car.slug}`)}
              className="w-full px-4 py-3 text-left hover:bg-surface-elevated transition-colors flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-surface-elevated flex items-center justify-center overflow-hidden flex-shrink-0">
                {car.image ? (
                  <img src={car.image} alt="" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-text-muted text-lg">🚗</span>
                )}
              </div>
              <div>
                <div className="font-medium text-text-primary">
                  {car.make} {car.model}
                </div>
                <div className="text-sm text-text-muted">
                  {car.year} · {car.trim} · {car.performance.horsepower} hp
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
