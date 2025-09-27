// app/(errors)/not-found.js
import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
            <div className="text-center">
                <h1 className="text-9xl font-bold text-blue-600">404</h1>
                <p className="text-2xl font-medium text-gray-900 dark:text-white mt-4">
                    صفحه مورد نظر یافت نشد.
                </p>
                <Link href="/" className="mt-8 inline-block px-6 py-3 bg-blue-600 text-white rounded-md">
                    بازگشت به صفحه اصلی
                </Link>
            </div>
        </div>
    )
}