// components/finance/FeeForm.jsx
'use client'
import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function FeeForm({ initialData = {}, onSubmit, onCancel }) {
    const [student_name, setStudentName] = useState(initialData.student_name || '')
    const [quantity, setQuantity] = useState(initialData.quantity || '')
    const [month, setMonth] = useState(initialData.month || '')
    const [paid_at, setPaidAt] = useState(initialData.paid_at || '')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!student_name || !quantity || !month || !paid_at) return alert('تمام فیلدها الزامی است')
        onSubmit({ student_name, quantity: parseInt(quantity), month, paid_at })
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm mb-1">نام شاگرد</label>
                <input
                    type="text"
                    value={student_name}
                    onChange={e => setStudentName(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div>
                <label className="block text-sm mb-1">مبلغ</label>
                <input
                    type="number"
                    value={quantity}
                    onChange={e => setQuantity(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div>
                <label className="block text-sm mb-1">ماه</label>
                <input
                    type="text"
                    value={month}
                    onChange={e => setMonth(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div>
                <label className="block text-sm mb-1">تاریخ پرداخت</label>
                <input
                    type="text"
                    value={paid_at}
                    onChange={e => setPaidAt(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={onCancel}>انصراف</Button>
                <Button type="submit">{initialData.id ? 'ویرایش' : 'ثبت'} فیس</Button>
            </div>
        </form>
    )
}
