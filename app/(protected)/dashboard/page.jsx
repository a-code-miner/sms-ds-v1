// app/(protected)/dashboard/page.jsx
'use client'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function Dashboard() {
    const { user, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!loading && user) {
            switch (user.role) {
                case 'admin':
                    router.push('/dashboard/admin')
                    break
                case 'finance_manager':
                    router.push('/dashboard/finance')
                    break
                case 'teacher':
                    router.push('/dashboard/teacher')
                    break
                case 'student':
                    router.push('/dashboard/student')
                    break
                default:
                    router.push('/errors/unauthorized')
            }
        }
    }, [loading, user, router])

    if (loading) {
        return <LoadingSpinner />
    }

    return null
}