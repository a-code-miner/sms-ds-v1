// components/auth/LoginForm.jsx
'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { loginSchema } from '@/utils/validators'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import Link from 'next/link'

const LoginForm = () => {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const { login } = useAuth()
    const router = useRouter()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
    })

    // const onSubmit = async () => {
    //     setIsLoading(true)
    // }

    const onSubmit = async (data) => {
        setIsLoading(true)
        setError('')

        try {
            const result = await login(data)

            if (result.success) {
                router.push('/dashboard')
            } else {
                setError(result.message)
            }
        } catch (err) {
            setError('خطایی در سیستم رخ داده است')
        } finally {
            setIsLoading(true)
        }
    }

    return (
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

            <div className="space-y-4">
                <Input
                    label="ایمیل"
                    type="email"
                    width='w-[300px]'
                    autoComplete="email"
                    error={errors.email?.message}
                    {...register('email')}
                />

                <Input
                    label="رمز عبور"
                    type="password"
                    autoComplete="current-password"
                    error={errors.password?.message}
                    {...register('password')}
                />
            </div>

            <div>
                <Button
                    type="submit"
                    className="w-full flex justify-center items-center"
                    loading={isLoading}
                    disabled={isLoading}
                >
                    {isLoading ? <LoadingSpinner size="sm" className='inline-flex -mt-2 -mr-1' /> : null}
                    ورود
                </Button>
            </div>
            <div>
                <p className='text-center'>
                    حساب کاربری ندارید؟
                    <Link className='text-blue-500' href={'/register'}> اینجا </Link>
                    کلیک کنید.
                </p>
            </div>
        </form>
    )
}

export default LoginForm