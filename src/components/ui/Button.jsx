const VARIANTS = {
    primary: 'btn-linear-primary text-white font-semibold',
    secondary: 'btn-linear-secondary text-slate-300 font-medium',
    ghost: 'text-slate-300 hover:text-white hover:bg-white/[0.04] font-medium transition-all',
}

const SIZES = {
    sm: 'px-3.5 py-1.5 text-xs rounded-lg',
    md: 'px-6 py-3 text-sm rounded-xl',
}

/**
 * Si recibe `href` se renderiza como <a>, si no como <button>.
 */
export default function Button({
    variant = 'primary',
    size = 'sm',
    href,
    className = '',
    children,
    ...props
}) {
    const classes = `inline-flex items-center justify-center gap-1.5 ${VARIANTS[variant]} ${SIZES[size]} ${className}`

    if (href) {
        const external = href.startsWith('http')
        return (
            <a
                href={href}
                className={classes}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                {...props}
            >
                {children}
            </a>
        )
    }

    return (
        <button className={classes} {...props}>
            {children}
        </button>
    )
}