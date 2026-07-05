import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import CarDetailPage from './pages/CarDetailPage'
import ComparePage from './pages/ComparePage'
import CategoryPage from './pages/CategoryPage'

function NotFoundPage() {
  return <div className="max-w-7xl mx-auto px-6 py-20 text-center"><h1 className="text-6xl font-bold text-text-muted">404</h1><p className="text-text-secondary mt-4 text-lg">Page not found</p></div>
}

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/car/:slug" element={<CarDetailPage />} />
          <Route path="/compare/:slugs" element={<ComparePage />} />
          <Route path="/category/:category" element={<CategoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
