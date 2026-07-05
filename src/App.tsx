import { HashRouter, Routes, Route } from 'react-router-dom'

function HomePage() {
  return <div className="p-8"><h1 className="text-4xl font-bold">Carmpare</h1><p className="text-text-secondary mt-4">Compare cars. Find your match.</p></div>
}

function NotFoundPage() {
  return <div className="p-8 text-center"><h1 className="text-3xl font-bold">404</h1><p className="text-text-secondary mt-2">Page not found</p></div>
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </HashRouter>
  )
}
