import PageHeader from '@/components/admin/PageHeader'

export default function AdminPlaceholder({ title }) {
    return (
        <>
            <PageHeader title={title} />
            <div className="linear-panel rounded-xl p-10 text-center text-sm text-slate-500">
                Módulo en construcción.
            </div>
        </>
    )
}