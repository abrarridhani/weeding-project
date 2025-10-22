import { Routes, Route } from 'react-router-dom'
import AdminPanel from './pages/AdminPanel'
import WeddingWebsite from './pages/WeddingWebsite';

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="/" element={<WeddingWebsite />} />
    </Routes>
  )
}

export default App
