import {
    LayoutDashboard,
    FolderKanban,
    CreditCard,
    Building2,
    Users,
    Inbox,
    Target,
    Settings,
} from 'lucide-react'

export const ADMIN_NAV = [
    { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
    { label: 'Proyectos', to: '/admin/projects', icon: FolderKanban },
    { label: 'Planes', to: '/admin/plans', icon: CreditCard },
    { label: 'Empresa', to: '/admin/company', icon: Building2 },
    { label: 'Equipo', to: '/admin/team', icon: Users },
    { label: 'Leads', to: '/admin/leads', icon: Inbox },
    { label: 'Pipeline SDR', to: '/admin/pipeline', icon: Target },
    { label: 'Configuración', to: '/admin/settings', icon: Settings },
]