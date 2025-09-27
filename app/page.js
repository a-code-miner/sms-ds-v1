// app/page.js

'use client'
import { useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

export default function Home() {
  const { isAuthenticated, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    // Only redirect if on the root page
    if (!loading && window.location.pathname === '/') {
      if (isAuthenticated) {
        router.push('/dashboard')
      } else {
        router.push('/login')
      }
    }
  }, [isAuthenticated, loading, router])

  // Prevent showing spinner if not on root page
  if (window.location.pathname !== '/') {
    return null
  }
  // Prevent showing spinner until loading is false
  if (loading) {
    return null
  }
  return <LoadingSpinner />
}
