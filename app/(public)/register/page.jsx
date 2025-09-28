// app/(public)/register/page.js
'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { authApi } from '@/lib/auth'
import { emailValidator, passwordValidator, nameValidator, phoneValidator } from '@/utils/validators'
import { z } from 'zod'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

const registerSchema = z.object({
    name: nameValidator,
    email: emailValidator,
    phone: phoneValidator,
    password: passwordValidator,
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "رمز عبور و تکرار آن مطابقت ندارند",
    path: ["confirmPassword"],
})

export default function RegisterPage() {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registerSchema),
    })

    const onSubmit = async (data) => {
        setIsLoading(true)
        setError('')

        try {
            await authApi.register(data)
            router.push('/login?message=ثبت نام با موفقیت انجام شد')
        } catch (err) {
            setError(err.response?.data?.message || 'خطا در ثبت نام')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
                        ثبت نام در سیستم
                    </h2>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                            <span className="block sm:inline">{error}</span>
                        </div>
                    )}

                    <div className="space-y-4">
                        <Input
                            label="نام کامل"
                            type="text"
                            autoComplete="name"
                            error={errors.name?.message}
                            {...register('name')}
                        />

                        <Input
                            label="ایمیل"
                            type="email"
                            autoComplete="email"
                            error={errors.email?.message}
                            {...register('email')}
                        />

                        <Input
                            label="شماره تلفن"
                            type="tel"
                            autoComplete="tel"
                            error={errors.phone?.message}
                            {...register('phone')}
                        />

                        <Input
                            label="رمز عبور"
                            type="password"
                            autoComplete="new-password"
                            error={errors.password?.message}
                            {...register('password')}
                        />

                        <Input
                            label="تکرار رمز عبور"
                            type="password"
                            autoComplete="new-password"
                            error={errors.confirmPassword?.message}
                            {...register('confirmPassword')}
                        />
                    </div>

                    <div>
                        <Button
                            type="submit"
                            className="w-full flex justify-center"
                            loading={isLoading}
                            disabled={isLoading}
                        >
                            {isLoading ? <LoadingSpinner size="sm" className='inline-flex -mt-2 -mr-1' /> : null}
                            ثبت نام
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}