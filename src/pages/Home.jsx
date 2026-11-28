import Container from '@/components/ui/Container'
import SectionHeader from '@/components/ui/SectionHeader'
import Badge from '@/components/ui/Badge'
import { NAV_LINKS } from '@/config/navigation'

export default function Home() {
    return (
        <>
            {NAV_LINKS.map(({ href, label }) => (
                <section
                    key={href}
                    id={href.slice(1)}
                    className="min-h-[70vh] border-b border-white/[0.06] flex items-center"
                >
                    <Container>
                        <SectionHeader
                            eyebrow={<Badge>PRÓXIMAMENTE</Badge>}
                            title={label}
                            description="Sección en construcción."
                        />
                    </Container>
                </section>
            ))}
        </>
    )
}