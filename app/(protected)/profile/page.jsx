// app/(protected)/profile/page.js
'use client'
import { useAuth } from '@/context/AuthContext'

export default function ProfilePage() {
    const { user } = useAuth()
    if (!user) return null

    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                پروفایل کاربر
            </h1>

            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                <div className="flex items-center space-x-4 space-x-reverse mb-6">
                    <div className="h-24 w-24 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-2xl dark:bg-blue-900 dark:text-blue-200">
                        {user?.name?.charAt(0)}
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                            {user?.name}
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400">{user?.email}</p>
                        <p className="text-gray-500 dark:text-gray-400">{user?.phone}</p>
                        <p className="text-gray-500 dark:text-gray-400">نقش: {user?.role}</p>
                    </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                        اطلاعات حساب کاربری
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                نام
                            </label>
                            <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                {user?.name}
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                ایمیل
                            </label>
                            <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                {user?.email}
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                شماره تلفن
                            </label>
                            <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                {user?.phone || 'ثبت نشده'}
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                نقش
                            </label>
                            <p className="mt-1 text-sm text-gray-900 dark:text-white">
                                {user?.role}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}