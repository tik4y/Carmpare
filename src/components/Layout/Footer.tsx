import { Link } from 'react-router-dom'

const CATEGORIES = ['sedan', 'suv', 'truck', 'electric', 'hybrid', 'sports']

export default function Footer() {
  return (
    <footer className="border-t border-border mt-20 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-3">Categories</h4>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/category/${cat}`}
                    className="text-sm text-text-muted hover:text-text-secondary capitalize transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-text-primary mb-3">About</h4>
            <ul className="space-y-2">
              <li><span className="text-sm text-text-muted">Carmpare</span></li>
              <li><span className="text-sm text-text-muted">Car comparison tool</span></li>
            </ul>
          </div>
          <div className="col-span-2">
            <h4 className="text-sm font-semibold text-text-primary mb-3">Data Sources</h4>
            <p className="text-sm text-text-muted">
              Vehicle data from fueleconomy.gov (EPA) and NHTSA VPIC API.
              Images from Wikimedia Commons.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-text-muted">
          © {new Date().getFullYear()} Carmpare. Not affiliated with any car manufacturer.
        </div>
      </div>
    </footer>
  )
}
