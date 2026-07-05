import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'

function HomePage() {
  return <div className="max-w-7xl mx-auto px-6 py-12"><h1 className="text-5xl font-bold">Carmpare</h1><p className="text-text-secondary mt-4 text-lg">Compare cars. Find your match.</p></div>
}

function NotFoundPage() {
  return <div className="max-w-7xl mx-auto px-6 py-20 text-center"><h1 className="text-6xl font-bold text-text-muted">404</h1><p className="text-text-secondary mt-4 text-lg">Page not found</p></div>
}

export default function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
