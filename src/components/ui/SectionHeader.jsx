export default function SectionHeader({ eyebrow, title, description, align = 'center' }) {
    const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

    return (
        <div className={`max-w-2xl mb-12 ${alignment}`}>
            {eyebrow && (
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-emeraldAccent-400 mb-3">
                    {eyebrow}
                </p>
            )}
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">{title}</h2>
            {description && <p className="text-slate-400 leading-relaxed">{description}</p>}
        </div>
    )
}