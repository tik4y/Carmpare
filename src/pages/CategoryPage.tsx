import { useParams, Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useCarData } from '../hooks/useCarData'
import { getCarsByCategory, getUniqueMakes } from '../data/cars'

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>()
  const { cars, loading } = useCarData()
  const [selectedMake, setSelectedMake] = useState<string>('')

  const categoryCars = useMemo(() => {
    if (!category) return []
    return getCarsByCategory(category, cars)
  }, [category, cars])

  const makes = useMemo(() => getUniqueMakes(categoryCars), [categoryCars])

  const filtered = useMemo(() => {
    if (!selectedMake) return categoryCars
    return categoryCars.filter((c) => c.make === selectedMake)
  }, [categoryCars, selectedMake])

  if (loading) {
    return <div className="max-w-7xl mx-auto px-6 py-20 text-center text-text-muted">Loading...</div>
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold capitalize">{category} Cars</h1>
      <p className="text-text-secondary mt-2">{categoryCars.length} cars found</p>

      {/* Filter bar */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedMake('')}
          className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
            !selectedMake
              ? 'bg-primary text-white'
              : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
          }`}
        >
          All Makes
        </button>
        {makes.map((make) => (
          <button
            key={make}
            onClick={() => setSelectedMake(make)}
            className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
              selectedMake === make
                ? 'bg-primary text-white'
                : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
            }`}
          >
            {make}
          </button>
        ))}
      </div>

      {/* Car grid */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((car) => (
          <Link
            key={car.id}
            to={`/car/${car.slug}`}
            className="p-4 rounded-xl bg-surface border border-border hover:border-primary transition-colors"
          >
            <div className="w-full h-40 rounded-lg bg-surface-elevated flex items-center justify-center overflow-hidden mb-4">
              {car.image ? (
                <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
              ) : (
                <span className="text-5xl">🚗</span>
              )}
            </div>
            <h3 className="font-semibold">{car.make} {car.model}</h3>
            <p className="text-sm text-text-muted">{car.year} · {car.trim}</p>
            <div className="flex gap-3 mt-3 text-xs text-text-secondary">
              {car.performance.horsepower && <span>{car.performance.horsepower} hp</span>}
              {car.efficiency.combined_mpg && <span>{car.efficiency.combined_mpg} mpg</span>}
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-text-muted">
          No cars found for this filter combination.
        </div>
      )}
    </div>
  )
}
