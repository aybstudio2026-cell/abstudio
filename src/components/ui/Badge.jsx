export default function Badge({ children, className = '' }) {
    return (
        <span
            className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emeraldAccent-500/10 text-emeraldAccent-400 border border-emeraldAccent-500/20 ${className}`}
        >
            {children}
        </span>
    )
}