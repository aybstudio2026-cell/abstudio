export default function StatCard({ label, value, icon: Icon }) {
    return (
        <div className="linear-panel rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">{label}</span>
                {Icon && <Icon size={16} className="text-emeraldAccent-400" />}
            </div>
            <p className="text-3xl font-bold text-white">{value ?? '—'}</p>
        </div>
    )
}