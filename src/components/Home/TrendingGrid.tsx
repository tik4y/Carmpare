import { Link } from 'react-router-dom'
import { useCarData } from '../../hooks/useCarData'
import { getCarBySlug } from '../../data/cars'

const POPULAR_PAIRS = [
  { slugA: 'toyota-camry-xse', slugB: 'honda-accord-touring' },
  { slugA: 'toyota-rav4-limited', slugB: 'honda-crv-touring' },
]

export default function TrendingGrid() {
  const { cars } = useCarData()

  const validPairs = POPULAR_PAIRS.filter(({ slugA, slugB }) => {
    const a = getCarBySlug(slugA, cars)
    const b = getCarBySlug(slugB, cars)
    return a && b
  })

  if (validPairs.length === 0) return null

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">Trending Comparisons</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {validPairs.map(({ slugA, slugB }) => {
          const carA = getCarBySlug(slugA, cars)!
          const carB = getCarBySlug(slugB, cars)!
          return (
            <Link
              key={`${slugA}-vs-${slugB}`}
              to={`/compare/${slugA}-vs-${slugB}`}
              className="p-6 rounded-xl bg-surface border border-border hover:border-primary transition-colors group"
            >
              <div className="flex items-center justify-center gap-4">
                <div className="text-center">
                  <div className="w-20 h-14 rounded-lg bg-surface-elevated flex items-center justify-center overflow-hidden mx-auto">
                    {carA.image ? (
                      <img src={carA.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl">🚗</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm font-medium group-hover:text-primary transition-colors">
                    {carA.make} {carA.model}
                  </p>
                  <p className="text-xs text-text-muted">{carA.year}</p>
                </div>
                <span className="text-text-muted font-bold text-lg">VS</span>
                <div className="text-center">
                  <div className="w-20 h-14 rounded-lg bg-surface-elevated flex items-center justify-center overflow-hidden mx-auto">
                    {carB.image ? (
                      <img src={carB.image} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl">🚗</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm font-medium group-hover:text-primary transition-colors">
                    {carB.make} {carB.model}
                  </p>
                  <p className="text-xs text-text-muted">{carB.year}</p>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
