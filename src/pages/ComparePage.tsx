import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCarData } from '../hooks/useCarData'
import { useComparison } from '../hooks/useComparison'
import { useSearch } from '../hooks/useSearch'
import CompareHero from '../components/Compare/CompareHero'
import TldrSection from '../components/Compare/TldrSection'
import SpecSection from '../components/Compare/SpecSection'
import RadarChart from '../components/Compare/RadarChart'
import Skeleton from '../components/ui/Skeleton'
import { Search, X } from 'lucide-react'
import { SPEC_GROUPS } from '../data/comparison'
import { getSpecValue, getBooleanValue } from '../utils/comparison'
import type { Car } from '../types/car'

type Tab = 'overview' | 'prices' | 'comments'

function countFacts(carA: Car, carB: Car): number {
  let count = 0
  for (const group of SPEC_GROUPS) {
    for (const field of group.fields) {
      const isBoolean =
        field.key.startsWith('safety.') ||
        field.key === 'performance.turbo' ||
        field.key === 'performance.supercharger' ||
        field.key === 'drivetrain.start_stop'
      const isString =
        field.key.includes('fuel_type') ||
        field.key.includes('drive_type') ||
        field.key.includes('transmission')

      if (isBoolean) {
        const a = getBooleanValue(carA, field.key)
        const b = getBooleanValue(carB, field.key)
        if (a !== null || b !== null) count++
      } else if (isString) {
        const parts = field.key.split('.')
        let va: unknown = carA
        let vb: unknown = carB
        for (const p of parts) {
          va = (va as Record<string, unknown>)?.[p]
          vb = (vb as Record<string, unknown>)?.[p]
        }
        if (typeof va === 'string' || typeof vb === 'string') count++
      } else {
        const a = getSpecValue(carA, field.key)
        const b = getSpecValue(carB, field.key)
        if (a !== null || b !== null) count++
      }
    }
  }
  return count
}

export default function ComparePage() {
  const { slugs } = useParams<{ slugs: string }>()
  const { cars, loading } = useCarData()

  const navigate = useNavigate()
  const [slugA, slugB] = (slugs || '').split('-vs-')
  const { carA, carB, tldr } = useComparison(slugA || '', slugB || '', cars)
  const { query, setQuery, results } = useSearch(cars)
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Hero skeleton */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 md:gap-12">
            <div className="flex-1 max-w-xs">
              <Skeleton className="w-32 h-24 md:w-48 md:h-36 mx-auto" />
              <Skeleton className="h-5 w-28 mx-auto mt-3" />
              <Skeleton className="h-4 w-20 mx-auto mt-2" />
              <Skeleton className="h-10 w-32 mx-auto mt-3" />
            </div>
            <Skeleton className="w-12 h-12 rounded-full flex-shrink-0" />
            <div className="flex-1 max-w-xs">
              <Skeleton className="w-32 h-24 md:w-48 md:h-36 mx-auto" />
              <Skeleton className="h-5 w-28 mx-auto mt-3" />
              <Skeleton className="h-4 w-20 mx-auto mt-2" />
              <Skeleton className="h-10 w-32 mx-auto mt-3" />
            </div>
          </div>
        </div>

        {/* TLDR skeleton */}
        <div className="mt-8">
          <Skeleton className="h-48 w-full" />
        </div>

        {/* Spec section skeletons */}
        <div className="mt-6 space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>

        {/* Radar chart skeleton */}
        <div className="mt-6 flex justify-center">
          <Skeleton className="h-72 w-full max-w-md" />
        </div>
      </div>
    )
  }

  // Single-car mode: first car found, second slug is empty — show picker
  const isSingleCarMode = carA && !slugB

  if (isSingleCarMode) {
    return (
      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12 animate-fade-in">
        {/* First car summary */}
        <div className="text-center mb-10">
          <p className="text-text-muted text-sm uppercase tracking-wider">Compare</p>
          <h1 className="text-2xl md:text-3xl font-bold mt-1">
            {carA.make} {carA.model}
          </h1>
          <p className="text-text-secondary mt-2">
            {carA.year} · {carA.trim}
          </p>
          <div className="flex flex-wrap gap-2 justify-center mt-3">
            {carA.performance.horsepower && (
              <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary">
                {carA.performance.horsepower} hp
              </span>
            )}
            {carA.efficiency.combined_mpg && (
              <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary">
                {carA.efficiency.combined_mpg} mpg
              </span>
            )}
            {carA.drivetrain.drive_type && (
              <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary">
                {carA.drivetrain.drive_type}
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary capitalize">
              {carA.category}
            </span>
          </div>
        </div>

        {/* Pick second car section */}
        <div className="max-w-xl mx-auto">
          <h2 className="text-lg font-semibold text-text-primary text-center mb-4">
            Pick a car to compare
          </h2>
          <div className="relative">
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

            {results.length > 0 && query.length >= 2 && (
              <div className="mt-2 bg-surface border border-border rounded-xl overflow-hidden shadow-lg">
                {results.map((car) => (
                  <button
                    key={car.id}
                    onClick={() => navigate(`/compare/${carA.slug}-vs-${car.slug}`)}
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
                        {car.year} · {car.trim}
                        {car.performance.horsepower && ` · ${car.performance.horsepower} hp`}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {query.length >= 2 && results.length === 0 && (
            <p className="text-center text-text-muted mt-4">
              No cars found for "{query}"
            </p>
          )}
        </div>
      </div>
    )
  }

  if (!carA || !carB || !tldr) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-bold text-text-muted">Comparison Not Found</h1>
        <p className="mt-4 text-text-secondary">One or both cars could not be found in our database.</p>
        <Link to="/search" className="mt-6 inline-block px-6 py-3 bg-primary text-white rounded-xl">
          Search Cars
        </Link>
      </div>
    )
  }

  const factCount = countFacts(carA, carB)
  const carAFullName = `${carA.make} ${carA.model}`
  const carBFullName = `${carB.make} ${carB.model}`

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12 animate-fade-in">
      <CompareHero carA={carA} carB={carB} tldr={tldr} />

      {/* Fact count + tab navigation */}
      <div className="mt-8">
        <p className="text-sm text-text-muted text-center mb-4">
          {factCount} facts in comparison {carAFullName} vs {carBFullName}
        </p>
        <div className="flex justify-center border-b border-border">
          {(['overview', 'prices', 'comments'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-semibold uppercase tracking-wider transition-colors border-b-2 -mb-px ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-muted hover:text-text-secondary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      {activeTab === 'overview' && (
        <div className="mt-6 space-y-6">
          <TldrSection tldr={tldr} carAName={carAFullName} carBName={carBFullName} />

          {SPEC_GROUPS.map((group) => (
            <SpecSection key={group.title} group={group} carA={carA} carB={carB} />
          ))}

          <div className="mt-6">
            <RadarChart carA={carA} carB={carB} />
          </div>
        </div>
      )}

      {activeTab === 'prices' && (
        <div className="mt-6 text-center py-20 text-text-muted">
          <p className="text-lg">Pricing information coming soon.</p>
        </div>
      )}

      {activeTab === 'comments' && (
        <div className="mt-6 text-center py-20 text-text-muted">
          <p className="text-lg">Comments coming soon.</p>
        </div>
      )}
    </div>
  )
}
