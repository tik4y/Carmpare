import type { Car } from '../../types/car'
import type { TldrResult } from '../../utils/comparison'

interface CompareHeroProps {
  carA: Car
  carB: Car
  tldr: TldrResult
}

export default function CompareHero({ carA, carB, tldr }: CompareHeroProps) {
  const totalSpecs = tldr.scoreA + tldr.scoreB || 1

  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-4 md:gap-12">
        {/* Car A */}
        <div className="flex-1 max-w-xs">
          <div className="w-32 h-24 md:w-48 md:h-36 mx-auto rounded-2xl bg-surface border border-border flex items-center justify-center overflow-hidden">
            {carA.image ? (
              <img src={carA.image} alt={`${carA.make} ${carA.model}`} className="w-full h-full object-cover" />
            ) : (
              <span className="text-5xl">🚗</span>
            )}
          </div>
          <h2 className="mt-3 text-lg font-bold">{carA.make} {carA.model}</h2>
          <p className="text-sm text-text-muted">{carA.year} · {carA.trim} · {carA.performance.displacement_l}L</p>
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border">
            <span className="text-xl">🏆</span>
            <span className="font-semibold">{tldr.scoreA}/{totalSpecs} specs won</span>
          </div>
        </div>

        {/* VS */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-full bg-surface-elevated border border-border flex items-center justify-center">
            <span className="font-bold text-text-secondary text-sm">VS</span>
          </div>
        </div>

        {/* Car B */}
        <div className="flex-1 max-w-xs">
          <div className="w-32 h-24 md:w-48 md:h-36 mx-auto rounded-2xl bg-surface border border-border flex items-center justify-center overflow-hidden">
            {carB.image ? (
              <img src={carB.image} alt={`${carB.make} ${carB.model}`} className="w-full h-full object-cover" />
            ) : (
              <span className="text-5xl">🚗</span>
            )}
          </div>
          <h2 className="mt-3 text-lg font-bold">{carB.make} {carB.model}</h2>
          <p className="text-sm text-text-muted">{carB.year} · {carB.trim} · {carB.performance.displacement_l}L</p>
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface border border-border">
            <span className="text-xl">🏆</span>
            <span className="font-semibold">{tldr.scoreB}/{totalSpecs} specs won</span>
          </div>
        </div>
      </div>
    </div>
  )
}
