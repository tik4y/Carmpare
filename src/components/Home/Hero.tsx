import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'

const POPULAR_CATEGORIES = ['Sedan', 'SUV', 'Truck', 'Electric', 'Hybrid', 'Sports']

export default function Hero() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`)
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24 text-center">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
        Compare Cars.
        <br />
        <span className="text-primary">Find Your Match.</span>
      </h1>
      <p className="mt-4 text-text-secondary text-lg">
        Side-by-side specs, charts, and comparisons for thousands of cars.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 relative max-w-xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a car..."
            className="w-full pl-12 pr-4 py-4 bg-surface border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors text-lg"
          />
        </div>
      </form>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {POPULAR_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => navigate(`/category/${cat.toLowerCase()}`)}
            className="px-4 py-2 rounded-full bg-surface border border-border text-sm text-text-secondary hover:text-text-primary hover:border-primary transition-colors"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}
