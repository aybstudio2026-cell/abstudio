import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import LoginForm from '@/components/admin/LoginForm'
import { useAuth } from '@/context/AuthContext'

export default function AdminLogin() {
    const { user, loading, signIn } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const redirectTo = location.state?.from?.pathname || '/admin'

    if (!loading && user) return <Navigate to={redirectTo} replace />

    const handleLogin = async (email, password) => {
        await signIn(email, password)
        navigate(redirectTo, { replace: true })
    }

    return (
        <div className="relative min-h-screen flex items-center justify-center px-4">
            <div className="hero-glow-orb" />
            <div className="fixed inset-0 linear-grid pointer-events-none -z-10" />

            <div className="linear-panel rounded-2xl p-8 w-full max-w-sm relative z-10">
                <div className="flex flex-col items-center mb-6">
                    <img
                        src="/assets/brand/isotipo.jpg"
                        alt="A&B Studio"
                        className="w-10 h-10 rounded-xl object-cover border border-white/10 mb-3"
                    />
                    <h1 className="text-lg font-bold text-white">Panel administrativo</h1>
                    <p className="text-xs text-slate-500">Acceso solo para el equipo de A&B Studio</p>
                </div>

                <LoginForm onSubmit={handleLogin} />
            </div>
        </div>
    )
}