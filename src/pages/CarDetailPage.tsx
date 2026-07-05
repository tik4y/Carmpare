import { useParams, Link } from 'react-router-dom'
import { useCarData } from '../hooks/useCarData'
import { getCarBySlug } from '../data/cars'
import CarHero from '../components/Car/CarHero'
import SpecsList from '../components/Car/SpecsList'

export default function CarDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { cars, loading } = useCarData()
  const car = slug ? getCarBySlug(slug, cars) : undefined

  if (loading) {
    return <div className="max-w-5xl mx-auto px-6 py-20 text-center text-text-muted">Loading...</div>
  }

  if (!car) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-bold text-text-muted">Car Not Found</h1>
        <p className="mt-4 text-text-secondary">The car you're looking for doesn't exist in our database.</p>
        <Link to="/search" className="mt-6 inline-block px-6 py-3 bg-primary text-white rounded-xl">
          Search Cars
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <CarHero car={car} />
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Specifications</h2>
        <SpecsList car={car} />
      </div>
    </div>
  )
}
