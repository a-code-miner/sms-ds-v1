// components/finance/StudentLevelForm.jsx
'use client'
import { useState } from 'react'
import Button from '@/components/ui/Button'

export default function StudentLevelForm({ initialData = {}, onSubmit, onCancel }) {
    const [name, setName] = useState(initialData.name || '')
    const [fee_amount, setFeeAmount] = useState(initialData.fee_amount || '')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!name || !fee_amount) return alert('تمام فیلدها الزامی است')
        onSubmit({ name, fee_amount: parseInt(fee_amount) })
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm mb-1">نام صنف</label>
                <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div>
                <label className="block text-sm mb-1">مبلغ فیس</label>
                <input
                    type="number"
                    value={fee_amount}
                    onChange={e => setFeeAmount(e.target.value)}
                    className="w-full border rounded px-3 py-2"
                />
            </div>
            <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={onCancel}>انصراف</Button>
                <Button type="submit">{initialData.id ? 'ویرایش' : 'ثبت'} صنف</Button>
            </div>
        </form>
    )
}
