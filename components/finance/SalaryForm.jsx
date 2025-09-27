// components/finance/SalaryForm.jsx
'use client'
import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function SalaryForm({ initialData = {}, onSubmit, onCancel }) {
    const [worker_name, setWorkerName] = useState(initialData.worker_name || '')
    const [worker_position, setWorkerPosition] = useState(initialData.worker_position || '')
    const [quantity, setQuantity] = useState(initialData.quantity || '')
    const [month, setMonth] = useState(initialData.month || '')
    const [paid_at, setPaidAt] = useState(initialData.paid_at || '')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!worker_name || !worker_position || !quantity || !month || !paid_at) return alert('تمام فیلدها الزامی است')
        onSubmit({ worker_name, worker_position, quantity: parseInt(quantity), month, paid_at })
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm mb-1">نام کارمند</label>
                <input
                    type="text"
                    value={worker_name}
                    onChange={e => setWorkerName(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div>
                <label className="block text-sm mb-1">سمت</label>
                <input
                    type="text"
                    value={worker_position}
                    onChange={e => setWorkerPosition(e.target.value)}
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
                <Button type="submit">{initialData.id ? 'ویرایش' : 'ثبت'} معاش</Button>
            </div>
        </form>
    )
}
