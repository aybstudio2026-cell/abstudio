import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'
import AdminSidebar from '@/components/admin/AdminSidebar'

export default function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <div className="min-h-screen">
            <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="lg:pl-64">
                <header className="lg:hidden sticky top-0 z-30 h-14 px-4 flex items-center bg-linearDark-950/80 backdrop-blur-md border-b border-white/[0.06]">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(true)}
                        className="p-2 -ml-2 text-slate-300 hover:text-white"
                        aria-label="Abrir menú"
                    >
                        <Menu size={20} />
                    </button>
                    <span className="ml-2 text-sm font-semibold text-white">A&B Admin</span>
                </header>

                <main className="p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}