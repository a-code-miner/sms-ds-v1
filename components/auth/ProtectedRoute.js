// components/auth/ProtectedRoute.jsx
'use client'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function ProtectedRoute({ children, requiredRole }) {
    const { user, isAuthenticated, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (loading) return

        if (!isAuthenticated) {
            router.replace('/login')
        } else if (requiredRole && user.role !== requiredRole) {
            router.replace('/errors/unauthorized')
        }
    }, [loading, isAuthenticated, user, requiredRole, router])

    if (loading) {
        return <LoadingSpinner />
    }


    if (!isAuthenticated) {
        return null
    }

    if (requiredRole && user.role !== requiredRole) {
        return null
    }

    return children
}