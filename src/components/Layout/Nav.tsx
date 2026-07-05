import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-bg/80 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-primary tracking-tight">
          Carmpare
        </Link>
        <div className="flex items-center gap-6">
          <Link
            to="/search"
            className="text-text-secondary hover:text-text-primary transition-colors flex items-center gap-2 text-sm"
          >
            <Search size={16} />
            <span className="hidden sm:inline">Search</span>
          </Link>
        </div>
      </div>
    </nav>
  )
}
