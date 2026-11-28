import { createContext, useContext, useEffect, useState } from 'react'
import { getCompanyInfo } from '@/services/companyService'

const CompanyContext = createContext({
    company: null,
    loading: true,
    error: null,
})

export function CompanyProvider({ children }) {
    const [state, setState] = useState({ company: null, loading: true, error: null })

    useEffect(() => {
        let active = true
        getCompanyInfo()
            .then((company) => active && setState({ company, loading: false, error: null }))
            .catch((error) => active && setState({ company: null, loading: false, error }))
        return () => {
            active = false
        }
    }, [])

    return <CompanyContext.Provider value={state}>{children}</CompanyContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCompany = () => useContext(CompanyContext)