// app/(errors)/unauthorized/page.jsx
import Link from 'next/link'

export default function Unauthorized() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
            <div className="text-center">
                <h1 className="text-9xl font-bold text-red-600">403</h1>
                <p className="text-2xl font-medium text-gray-900 dark:text-white mt-4">
                    شما مجوز دسترسی به این صفحه را ندارید.
                </p>
                <Link href="/dashboard" className="mt-8 inline-block px-6 py-3 bg-blue-600 text-white rounded-md">
                    بازگشت به داشبورد
                </Link>
            </div>
        </div>
    )
}
