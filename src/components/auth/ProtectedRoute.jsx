import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'

export default function ProtectedRoute() {
    const { user, loading } = useAuth()
    const location = useLocation()

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-6 h-6 rounded-full border-2 border-emeraldAccent-500 border-t-transparent animate-spin" />
            </div>
        )
    }

    if (!user) {
        return <Navigate to="/admin/login" replace state={{ from: location }} />
    }

    return <Outlet />
}