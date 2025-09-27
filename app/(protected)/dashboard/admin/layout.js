// app/(protected)/dashboard/admin/layout.js
'use client'

import TabInterface from '@/components/layout/TabInterface'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { useMemo } from 'react'

// Define admin tabs and ribbons
const adminTabs = [
    { id: 'dashboard', name: 'داشبورد', route: '/dashboard/admin' },
    { id: 'users', name: 'کارمندان', route: '/dashboard/admin/users' },
    { id: 'students', name: 'دانش‌آموزان', route: '/dashboard/admin/students' },
    { id: 'finance', name: 'مالی', route: '/dashboard/admin/finance' },
    { id: 'reports', name: 'گزارشات', route: '/dashboard/admin/reports' },
]

const adminRibbons = [
    [
        { label: 'افزودن اطلاعیه', route: '/dashboard/admin/announcements/new' },
        { label: 'تنظیمات داشبورد', route: '/dashboard/admin/settings' }, // 📌 آزمایشی
    ],
    [
        { label: 'افزودن کارمند', route: '/dashboard/admin/users/new' },
        { label: 'خروجی اکسل', route: '/dashboard/admin/users/export' },
    ],
    [
        { label: 'افزودن دانش‌آموز', route: '/dashboard/admin/students/new' },
        { label: 'خروجی اکسل', route: '/dashboard/admin/students/export' },
    ],
    [
        { label: 'ثبت تراکنش', route: '/dashboard/admin/finance/new' },
        { label: 'گزارش مالی', route: '/dashboard/admin/finance/report' },
    ],
    [
        { label: 'گزارش جدید', route: '/dashboard/admin/reports/new' },
    ],
]

export default function AdminLayout({ children }) {
    return (
        <ProtectedRoute requiredRole="admin">
            <TabInterface tabs={adminTabs} ribbons={adminRibbons}>
                {children}
            </TabInterface>
        </ProtectedRoute>
    )
}
