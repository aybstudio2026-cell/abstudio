import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import Button from '@/components/ui/Button'

const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl bg-linearDark-950 border border-white/[0.08] text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emeraldAccent-500 transition-colors'

export default function LoginForm({ onSubmit }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setSubmitting(true)
        try {
            await onSubmit(email.trim(), password)
        } catch (err) {
            setError(err.message)
            setSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="email" className="block text-xs font-medium text-slate-400 mb-1.5">
                    Correo
                </label>
                <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tucorreo@abstudio.pe"
                    className={inputClass}
                />
            </div>

            <div>
                <label htmlFor="password" className="block text-xs font-medium text-slate-400 mb-1.5">
                    Contraseña
                </label>
                <input
                    id="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={inputClass}
                />
            </div>

            {error && (
                <p role="alert" className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                    {error}
                </p>
            )}

            <Button type="submit" size="md" className="w-full" disabled={submitting}>
                {submitting ? <Loader2 size={16} className="animate-spin" /> : 'Ingresar'}
            </Button>
        </form>
    )
}