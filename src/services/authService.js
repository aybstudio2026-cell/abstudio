import { supabase } from '@/lib/supabase'

export async function signInWithEmail(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
        const message =
            error.message === 'Invalid login credentials'
                ? 'Correo o contraseña incorrectos'
                : error.message
        throw new Error(message)
    }
    return data
}

export async function signOutUser() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
}