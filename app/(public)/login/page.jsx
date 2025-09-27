// app/(public)/login/page.js
'use client'
import { useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import LoginForm from '@/components/auth/LoginForm'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function LoginPage() {
    const { isAuthenticated, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (!loading && isAuthenticated) {
            router.push('/dashboard')
        }
    }, [loading, isAuthenticated, router])

    if (loading || isAuthenticated) {
        return <LoadingSpinner />
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-blue-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-[400px]">
                <div className="card p-8 flex flex-col items-center shadow-xl">
                    <div className="flex flex-col items-center mb-6">
                        <div className="bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center mb-2 shadow-lg">
                            <svg xmlns='http://www.w3.org/2000/svg' className='h-8 w-8' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 14l9-5-9-5-9 5 9 5zm0 7v-7m0 0L3 9m9 5l9-5' /></svg>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center">ورود به سیستم مدیریت مکتب</h2>
                        <p className="text-gray-500 dark:text-gray-400 text-center mt-2 text-sm">لطفاً اطلاعات ورود خود را وارد کنید</p>
                    </div>
                    <LoginForm />
                </div>
            </div>
        </div>
    )
}