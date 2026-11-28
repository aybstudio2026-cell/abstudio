export default function PageHeader({ title, description, action }) {
    return (
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">{title}</h1>
                {description && <p className="text-sm text-slate-400 mt-1">{description}</p>}
            </div>
            {action}
        </div>
    )
}