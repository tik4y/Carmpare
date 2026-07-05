import { useSearchParams } from 'react-router-dom'
import { useEffect } from 'react'
import { useCarData } from '../hooks/useCarData'
import { useSearch } from '../hooks/useSearch'
import SearchInput from '../components/Search/SearchInput'
import SearchResults from '../components/Search/SearchResults'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const { cars, loading } = useCarData()
  const { query, setQuery, results } = useSearch(cars)

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) setQuery(q)
  }, [searchParams, setQuery])

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="flex justify-center mb-8">
        <SearchInput query={query} setQuery={setQuery} results={results} />
      </div>
      {loading ? (
        <div className="text-center py-16 text-text-muted">Loading...</div>
      ) : query.length >= 2 ? (
        <SearchResults results={results} query={query} />
      ) : (
        <div className="text-center py-16 text-text-muted">
          Start typing to search for cars
        </div>
      )}
    </div>
  )
}
