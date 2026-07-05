import { useParams, Link } from 'react-router-dom'
import { useCarData } from '../hooks/useCarData'
import { useComparison } from '../hooks/useComparison'
import CompareHero from '../components/Compare/CompareHero'
import TldrSection from '../components/Compare/TldrSection'
import SpecSection from '../components/Compare/SpecSection'
import RadarChart from '../components/Compare/RadarChart'
import Skeleton from '../components/ui/Skeleton'
import { SPEC_GROUPS } from '../data/comparison'

export default function ComparePage() {
  const { slugs } = useParams<{ slugs: string }>()
  const { cars, loading } = useCarData()

  const [slugA, slugB] = (slugs || '').split('-vs-')
  const { carA, carB, tldr } = useComparison(slugA || '', slugB || '', cars)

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

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8 md:py-12 animate-fade-in">
      <CompareHero carA={carA} carB={carB} tldr={tldr} />

      <div className="mt-8 space-y-6">
        <TldrSection tldr={tldr} carAName={`${carA.make} ${carA.model}`} carBName={`${carB.make} ${carB.model}`} />

        {SPEC_GROUPS.map((group) => (
          <SpecSection key={group.title} group={group} carA={carA} carB={carB} />
        ))}

        <div className="mt-6">
          <RadarChart carA={carA} carB={carB} />
        </div>
      </div>
    </div>
  )
}
