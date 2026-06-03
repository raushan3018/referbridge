import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import MissionPage from './pages/MissionPage.jsx'
import FaqPage from './pages/FaqPage.jsx'

// Assignment scope: only the Mission page and the FAQ page.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<MissionPage />} />
        <Route path="mission" element={<MissionPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
