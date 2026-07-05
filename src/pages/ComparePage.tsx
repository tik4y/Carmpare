import { useParams, Link } from 'react-router-dom'
import { useCarData } from '../hooks/useCarData'
import { useComparison } from '../hooks/useComparison'
import CompareHero from '../components/Compare/CompareHero'
import TldrSection from '../components/Compare/TldrSection'
import SpecSection from '../components/Compare/SpecSection'
import RadarChart from '../components/Compare/RadarChart'
import { SPEC_GROUPS } from '../data/comparison'

export default function ComparePage() {
  const { slugs } = useParams<{ slugs: string }>()
  const { cars, loading } = useCarData()

  const [slugA, slugB] = (slugs || '').split('-vs-')
  const { carA, carB, tldr } = useComparison(slugA || '', slugB || '', cars)

  if (loading) {
    return <div className="max-w-5xl mx-auto px-6 py-20 text-center text-text-muted">Loading...</div>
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
    <div className="max-w-5xl mx-auto px-6 py-12">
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
