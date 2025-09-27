// hooks/useApi.js
import { useState, useEffect } from 'react'

export const useApi = (apiCall, params = []) => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const response = await apiCall(...params)
                setData(response.data)
                setError(null)
            } catch (err) {
                setError(err.response?.data?.message || 'خطایی رخ داده است')
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [apiCall, ...params])

    return { data, loading, error, refetch: fetchData }
}