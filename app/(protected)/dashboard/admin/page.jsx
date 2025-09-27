// app/(protected)/dashboard/admin/page.js
'use client'
import { useAuth } from '@/contexts/AuthContext'
// Removed TabInterface to prevent duplicate tab bars

export default function AdminDashboard() {
    const { user } = useAuth()

    return (
        <div>
            {/* <h1 className="text-2xl font-bold mb-4">داشبورد مدیریت</h1>
            <p>سلام {user?.name}، به پنل مدیریت خوش آمدید.</p> */}
            <div className="mt-8">
                {/* محتوای داشبورد */}
                <div>محتوای داشبورد</div>
            </div>
        </div>
    )
}