import { Routes, Route } from 'react-router-dom'
import MainLayout from '@/components/layout/MainLayout'
import AdminLayout from '@/components/admin/AdminLayout'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import Home from '@/pages/Home'
import AdminLogin from '@/pages/admin/AdminLogin'
import AdminDashboard from '@/pages/admin/AdminDashboard'
import AdminPlaceholder from '@/pages/admin/AdminPlaceholder'

export default function App() {
  return (
    <Routes>
      {/* Sitio público */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
      </Route>

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="projects" element={<AdminPlaceholder title="Proyectos" />} />
          <Route path="plans" element={<AdminPlaceholder title="Planes y precios" />} />
          <Route path="company" element={<AdminPlaceholder title="Empresa" />} />
          <Route path="team" element={<AdminPlaceholder title="Equipo" />} />
          <Route path="leads" element={<AdminPlaceholder title="Leads" />} />
          <Route path="pipeline" element={<AdminPlaceholder title="Pipeline SDR" />} />
          <Route path="settings" element={<AdminPlaceholder title="Configuración" />} />
        </Route>
      </Route>
    </Routes>
  )
}