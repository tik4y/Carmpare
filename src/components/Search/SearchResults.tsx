import { Link } from 'react-router-dom'
import type { Car } from '../../types/car'

interface SearchResultsProps {
  results: Car[]
  query: string
}

export default function SearchResults({ results, query }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-text-muted text-lg">No cars found for "{query}"</p>
        <p className="text-text-muted mt-2">Try a different make or model name.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {results.map((car) => (
        <Link
          key={car.id}
          to={`/car/${car.slug}`}
          className="p-4 rounded-xl bg-surface border border-border hover:border-primary transition-colors flex gap-4 items-start"
        >
          <div className="w-16 h-16 rounded-lg bg-surface-elevated flex items-center justify-center flex-shrink-0 overflow-hidden">
            {car.image ? (
              <img src={car.image} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl">🚗</span>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">
              {car.make} {car.model}
            </h3>
            <p className="text-sm text-text-muted">
              {car.year} · {car.trim}
            </p>
            <div className="flex gap-3 mt-2 text-xs text-text-secondary">
              {car.performance.horsepower && <span>{car.performance.horsepower} hp</span>}
              {car.efficiency.combined_mpg && <span>{car.efficiency.combined_mpg} mpg</span>}
              <span className="capitalize">{car.category}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
