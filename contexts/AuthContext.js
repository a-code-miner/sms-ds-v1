// context/AuthContext.js
'use client'
import { createContext, useContext, useState, useEffect } from 'react'
import { mockAuthApi } from '@/lib/mockApi'
import { authApi } from '@/lib/auth'

const AuthContext = createContext({})

export const useAuth = () => {
    return useContext(AuthContext)
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem('token')
            const userData = localStorage.getItem('user')

            if (token && userData) {
                try {
                    const response = await mockAuthApi.getProfile()
                    setUser(response.data)
                    localStorage.setItem('user', JSON.stringify(response.data))
                } catch (error) {
                    localStorage.removeItem('token')
                    localStorage.removeItem('user')
                    setUser(null)
                }
            } else {
                setUser(null)
            }
            setLoading(false)
        }

        initAuth()
    }, [])

    const login = async (credentials) => {
        try {
            const response = await mockAuthApi.login(credentials)
            const { user, token } = response.data

            setUser(user)
            localStorage.setItem('token', token)
            localStorage.setItem('user', JSON.stringify(user))

            return { success: true }
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'خطا در ورود به سیستم'
            }
        }
    }

    const logout = async () => {
        try {
            await mockAuthApi.logout()
        } catch (error) {
            console.error('Logout error:', error)
        } finally {
            setUser(null)
            localStorage.removeItem('token')
            localStorage.removeItem('user')
        }
    }

    const value = {
        user,
        login,
        logout,
        isAuthenticated: !!user && !!user.role,
        loading,   // ✅ اضافه شد
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}