import { supabase } from '@/lib/supabase'

const TABLES = ['projects', 'plans', 'team_members', 'leads', 'pipeline_accounts']

export async function getDashboardStats() {
    const results = await Promise.all(
        TABLES.map((table) => supabase.from(table).select('*', { count: 'exact', head: true }))
    )

    const failed = results.find((r) => r.error)
    if (failed) throw failed.error

    return Object.fromEntries(TABLES.map((table, i) => [table, results[i].count ?? 0]))
}