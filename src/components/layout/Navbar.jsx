import { useState } from 'react'
import { Menu, X, ChevronRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import { NAV_LINKS } from '@/config/navigation'
import { useCompany } from '@/context/CompanyContext'
import { buildWhatsAppUrl } from '@/config/constants'

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const { company } = useCompany()

    const whatsappUrl = buildWhatsAppUrl(
        company?.whatsapp_number || undefined,
        'Hola A&B Studio, quiero conocer sus soluciones'
    )

    return (
        <header className="sticky top-0 z-50 bg-linearDark-950/70 backdrop-blur-md border-b border-white/[0.06]">
            <Container className="h-16 flex items-center justify-between">
                <a href="#" className="flex items-center gap-3 group">
                    <img
                        src="/assets/brand/isotipo.jpg"
                        alt="A&B Studio"
                        className="w-7 h-7 rounded-lg object-cover border border-white/10 group-hover:border-emeraldAccent-500/50 transition-colors"
                    />
                    <span className="font-semibold text-sm tracking-tight text-white group-hover:text-emeraldAccent-400 transition-colors">
                        A&B Studio
                    </span>
                    <span className="text-xs text-white/30 hidden sm:inline">/</span>
                    <span className="text-xs text-white/50 hidden sm:inline">Pymes & Software · Trujillo</span>
                </a>

                <nav className="hidden lg:flex items-center gap-6 text-xs font-medium text-slate-400">
                    {NAV_LINKS.map((link) => (
                        <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <Button href={whatsappUrl}>
                        Hablemos <ChevronRight size={12} className="opacity-70" />
                    </Button>
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        className="lg:hidden p-2 text-slate-300 hover:text-white"
                        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
                        aria-expanded={open}
                    >
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </Container>

            {open && (
                <nav className="lg:hidden border-t border-white/[0.06] bg-linearDark-950/95">
                    <Container className="py-3 flex flex-col">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="py-2.5 text-sm text-slate-300 hover:text-white"
                            >
                                {link.label}
                            </a>
                        ))}
                    </Container>
                </nav>
            )}
        </header>
    )
}