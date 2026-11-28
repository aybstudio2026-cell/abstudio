export default function Container({ as: Tag = 'div', className = '', children, ...props }) {
    return (
        <Tag className={`max-w-6xl mx-auto px-4 sm:px-6 ${className}`} {...props}>
            {children}
        </Tag>
    )
}