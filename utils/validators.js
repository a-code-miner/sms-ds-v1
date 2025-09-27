// utils/validators.js
import { z } from 'zod'

export const emailValidator = z
    .string()
    .min(1, 'ایمیل الزامی است')
    .email('فرمت ایمیل صحیح نیست')

export const passwordValidator = z
    .string()
    .min(1, 'رمز عبور الزامی است')
    .min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد')

export const nameValidator = z
    .string()
    .min(1, 'نام الزامی است')
    .min(2, 'نام باید حداقل ۲ کاراکتر باشد')

export const phoneValidator = z
    .string()
    .min(1, 'شماره تلفن الزامی است')
    .regex(/^09[0-9]{9}$/, 'فرمت شماره تلفن صحیح نیست')

export const numberValidator = z
    .number()
    .min(1, 'عدد باید بزرگتر از صفر باشد')

// Form schemas
export const loginSchema = z.object({
    email: emailValidator,
    password: passwordValidator,
})

export const staffSchema = z.object({
    name: nameValidator,
    email: emailValidator,
    phone: phoneValidator,
    position: z.string().min(1, 'سمت الزامی است'),
    salary: numberValidator,
})

export const studentSchema = z.object({
    name: nameValidator,
    parentName: nameValidator,
    phone: phoneValidator,
    level: z.string().min(1, 'سطح تحصیلی الزامی است'),
})

export const incomeSchema = z.object({
    quantity: numberValidator,
    reason: z.string().min(1, 'دلیل درآمد الزامی است'),
})

export const expenseSchema = z.object({
    quantity: numberValidator,
    reason: z.string().min(1, 'دلیل هزینه الزامی است'),
})