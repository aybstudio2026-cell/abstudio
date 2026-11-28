import { Mail } from 'lucide-react'
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import Container from '@/components/ui/Container'
import { NAV_LINKS } from '@/config/navigation'
import { useCompany } from '@/context/CompanyContext'

export default function Footer() {
    const { company } = useCompany()
    const year = new Date().getFullYear()

    const socials = [
        { label: 'Instagram', href: company?.instagram_url, icon: FaInstagram },
        { label: 'LinkedIn', href: company?.linkedin_url, icon: FaLinkedinIn },
        {
            label: 'Email',
            href: company?.email_contact && `mailto:${company.email_contact}`,
            icon: Mail,
        },
    ].filter((s) => s.href)

    return (
        <footer className="border-t border-white/[0.06] mt-8">
            <Container className="py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex items-center gap-3">
                    <img
                        src="/assets/brand/isotipo.jpg"
                        alt=""
                        className="w-6 h-6 rounded-md object-cover border border-white/10"
                    />
                    <div>
                        <p className="text-sm font-semibold text-white">A&B Studio</p>
                        <p className="text-xs text-slate-500">
                            {company?.tagline || 'Software simple para negocios peruanos'}
                        </p>
                    </div>
                </div>

                <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
                    {NAV_LINKS.map((link) => (
                        <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    {socials.map(({ label, href, icon: Icon }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.04] transition-all"
                        >
                            <Icon size={16} />
                        </a>
                    ))}
                </div>
            </Container>

            <div className="border-t border-white/[0.06] py-4 text-center text-[11px] text-slate-600">
                © {year} A&B Studio · Hecho en Trujillo, Perú
            </div>
        </footer>
    )
}