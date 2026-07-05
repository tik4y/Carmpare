import { useNavigate } from 'react-router-dom'

const CATEGORIES = [
  { name: 'Sedan', icon: '🚗', description: 'Compact to full-size sedans' },
  { name: 'SUV', icon: '🚙', description: 'Sport utility vehicles' },
  { name: 'Truck', icon: '🛻', description: 'Pickup trucks' },
  { name: 'Electric', icon: '⚡', description: 'EV and plug-in hybrids' },
  { name: 'Hybrid', icon: '🌿', description: 'Hybrid vehicles' },
  { name: 'Sports', icon: '🏎️', description: 'Sports cars and coupes' },
]

export default function CategoryGrid() {
  const navigate = useNavigate()

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.name}
            onClick={() => navigate(`/category/${cat.name.toLowerCase()}`)}
            className="p-6 rounded-xl bg-surface border border-border hover:border-primary hover:bg-surface-elevated transition-all text-left group"
          >
            <span className="text-3xl">{cat.icon}</span>
            <h3 className="mt-3 font-semibold text-text-primary group-hover:text-primary transition-colors">
              {cat.name}
            </h3>
            <p className="mt-1 text-xs text-text-muted">{cat.description}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
