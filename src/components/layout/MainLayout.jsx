import { Outlet } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function MainLayout() {
    return (
        <div className="relative min-h-screen flex flex-col">
            <div className="hero-glow-orb" />
            <div className="fixed inset-0 linear-grid pointer-events-none -z-10" />
            <Navbar />
            <main className="flex-1 relative z-10">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}