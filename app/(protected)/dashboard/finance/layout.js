// app/(protected)/dashboard/finance/layout.js
'use client'

import TabInterface from '@/components/layout/TabInterface'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import { useMemo } from 'react'

// Define finance tabs and ribbons
const financeTabs = [
    { id: 'dashboard', name: 'داشبورد مالی', route: '/dashboard/finance' },
    { id: 'incomes', name: 'درآمدها', route: '/dashboard/finance/incomes' },
    { id: 'expenses', name: 'هزینه‌ها', route: '/dashboard/finance/expenses' },
    { id: 'student-levels', name: 'سطوح شاگردان', route: '/dashboard/finance/student-levels' },
    { id: 'fees', name: 'فیس', route: '/dashboard/finance/fees' },
    { id: 'salaries', name: 'معاش‌ها', route: '/dashboard/finance/salaries' },
    { id: 'salaries', name: 'گزارش‌ها', route: '/dashboard/finance/reports' },
]

const financeRibbons = [
    [
        { label: 'گزارش مالی', route: '/dashboard/finance/report' },
        { label: 'تنظیمات', route: '/dashboard/finance/settings' }, // 📌 آزمایشی
    ],
    [
        { label: 'افزودن درآمد', route: '/dashboard/finance/incomes/new' },
        { label: 'خروجی اکسل', route: '/dashboard/finance/incomes/export' },
    ],
    [
        { label: 'افزودن هزینه', route: '/dashboard/finance/expenses/new' },
        { label: 'خروجی اکسل', route: '/dashboard/finance/expenses/export' },
    ],
]

export default function FinanceLayout({ children }) {
    const tabChildren = useMemo(
        () => Array.isArray(children) ? children : [children, null, null],
        [children]
    )

    return (
        <ProtectedRoute requiredRole="finance_manager">
            <TabInterface tabs={financeTabs} ribbons={financeRibbons}>
                {tabChildren}
            </TabInterface>
        </ProtectedRoute>
    )
}
