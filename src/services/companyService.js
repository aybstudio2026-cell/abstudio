import { supabase } from '@/lib/supabase'

export async function getCompanyInfo() {
    const { data, error } = await supabase
        .from('company_info')
        .select('*')
        .limit(1)
        .single()

    if (error) throw error
    return data
}