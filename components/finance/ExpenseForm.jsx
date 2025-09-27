// components/finance/ExpenseForm.jsx
'use client'
import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function ExpenseForm({ initialData = {}, onSubmit, onCancel }) {
    const [quantity, setQuantity] = useState(initialData.quantity || '')
    const [reason, setReason] = useState(initialData.reason || '')
    const [created_at, setCreatedAt] = useState(initialData.created_at || '')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!quantity || !reason || !created_at) return alert('تمام فیلدها الزامی است')
        onSubmit({ quantity: parseInt(quantity), reason, created_at })
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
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
                <label className="block text-sm mb-1">دلیل</label>
                <input
                    type="text"
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div>
                <label className="block text-sm mb-1">تاریخ</label>
                <input
                    type="text"
                    value={created_at}
                    onChange={e => setCreatedAt(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={onCancel}>انصراف</Button>
                <Button type="submit">{initialData.id ? 'ویرایش' : 'ثبت'} هزینه</Button>
            </div>
        </form>
    )
}
