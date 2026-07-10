import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect, type ReactNode } from 'react'
import { AdminDashboardPage } from './pages/AdminDashboardPage'
import { AdminLoginPage } from './pages/AdminLoginPage'
import { HeritagePage } from './pages/HeritagePage'

function DocumentLang({ children }: { children: ReactNode }) {
  const loc = useLocation()
  useEffect(() => {
    const lang = loc.pathname.startsWith('/cn') ? 'zh-CN' : 'en'
    document.documentElement.lang = lang
    document.title =
      lang === 'zh-CN'
        ? '都江堰 · 分水排沙引水 | 文化遗产展示'
        : 'Dujiangyan · Water Heritage & Hydraulics'
  }, [loc.pathname])
  return children
}

export default function App() {
  return (
    <DocumentLang>
      <Routes>
        <Route path="/" element={<Navigate to="/en" replace />} />
        <Route path="/en" element={<HeritagePage locale="en" />} />
        <Route path="/cn" element={<HeritagePage locale="cn" />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="*" element={<Navigate to="/en" replace />} />
      </Routes>
    </DocumentLang>
  )
}
