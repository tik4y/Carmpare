import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Car } from '../../types/car'

export default function CarHero({ car }: { car: Car }) {
  return (
    <div className="flex flex-col md:flex-row gap-8 items-center">
      <div className="w-64 h-48 rounded-2xl bg-surface border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
        {car.image ? (
          <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
        ) : (
          <div className="text-center text-text-muted">
            <span className="text-6xl">🚗</span>
            <p className="mt-2 text-sm">Image not available</p>
          </div>
        )}
      </div>
      <div className="text-center md:text-left">
        <p className="text-text-muted text-sm uppercase tracking-wider">{car.make}</p>
        <h1 className="text-3xl md:text-4xl font-bold mt-1">{car.model}</h1>
        <p className="text-text-secondary mt-2">
          {car.year} · {car.trim} · {car.vehicle_class}
        </p>
        <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
          {car.performance.horsepower && (
            <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary">
              {car.performance.horsepower} hp
            </span>
          )}
          {car.efficiency.combined_mpg && (
            <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary">
              {car.efficiency.combined_mpg} mpg
            </span>
          )}
          {car.drivetrain.drive_type && (
            <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary">
              {car.drivetrain.drive_type}
            </span>
          )}
          <span className="px-3 py-1 rounded-full bg-surface border border-border text-sm text-text-secondary capitalize">
            {car.category}
          </span>
        </div>
        <Link
          to={`/search?q=${encodeURIComponent(car.model)}`}
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
        >
          Compare this car
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  )
}
