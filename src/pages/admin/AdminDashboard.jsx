import { useEffect, useState } from 'react'
import { FolderKanban, CreditCard, Users, Inbox, Target } from 'lucide-react'
import PageHeader from '@/components/admin/PageHeader'
import StatCard from '@/components/admin/StatCard'
import { getDashboardStats } from '@/services/statsService'

const CARDS = [
    { key: 'projects', label: 'Proyectos', icon: FolderKanban },
    { key: 'plans', label: 'Planes', icon: CreditCard },
    { key: 'team_members', label: 'Miembros del equipo', icon: Users },
    { key: 'leads', label: 'Leads', icon: Inbox },
    { key: 'pipeline_accounts', label: 'Cuentas en pipeline', icon: Target },
]

export default function AdminDashboard() {
    const [stats, setStats] = useState(null)
    const [error, setError] = useState('')

    useEffect(() => {
        getDashboardStats().then(setStats).catch((err) => setError(err.message))
    }, [])

    return (
        <>
            <PageHeader title="Dashboard" description="Resumen general de A&B Studio" />

            {error && (
                <p className="mb-6 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                    {error}
                </p>
            )}

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {CARDS.map(({ key, label, icon }) => (
                    <StatCard key={key} label={label} icon={icon} value={stats?.[key]} />
                ))}
            </div>
        </>
    )
}