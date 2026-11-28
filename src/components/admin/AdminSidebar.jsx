import { NavLink } from 'react-router-dom'
import { ExternalLink, LogOut, X } from 'lucide-react'
import { ADMIN_NAV } from '@/config/adminNavigation'
import { useAuth } from '@/context/AuthContext'

export default function AdminSidebar({ open, onClose }) {
    const { user, signOut } = useAuth()

    return (
        <>
            {/* Overlay móvil */}
            {open && (
                <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={onClose} aria-hidden="true" />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-linearDark-900 border-r border-white/[0.06] transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="h-16 px-4 flex items-center justify-between border-b border-white/[0.06]">
                    <div className="flex items-center gap-2.5">
                        <img
                            src="/assets/brand/isotipo.jpg"
                            alt=""
                            className="w-7 h-7 rounded-lg object-cover border border-white/10"
                        />
                        <span className="text-sm font-semibold text-white">A&B Admin</span>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="lg:hidden p-1.5 text-slate-400 hover:text-white"
                        aria-label="Cerrar menú"
                    >
                        <X size={18} />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                    {ADMIN_NAV.map(({ label, to, icon: Icon, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${isActive
                                    ? 'linear-tab-active'
                                    : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                                }`
                            }
                        >
                            <Icon size={16} />
                            {label}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-3 border-t border-white/[0.06] space-y-1">
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-white hover:bg-white/[0.04] transition-all"
                    >
                        <ExternalLink size={16} />
                        Ver sitio público
                    </a>
                    <button
                        type="button"
                        onClick={signOut}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    >
                        <LogOut size={16} />
                        Cerrar sesión
                    </button>
                    <p className="px-3 pt-2 text-[11px] text-slate-600 truncate">{user?.email}</p>
                </div>
            </aside>
        </>
    )
}